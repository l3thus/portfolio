/* Voxel • Yalnız eşleştirildiğinde çalışır. QR sırrı sinyal kimliğinden ayrıdır. */
"use strict";
const VoxelLink=(()=>{
  const enc=new TextEncoder(),dec=new TextDecoder(),limit=7200000;
  const encode=bytes=>{
    let s="";
    for(let i=0;i<bytes.length;i+=24576)s+=btoa(String.fromCharCode(...bytes.subarray(i,i+24576)));
    return s;
  };
  const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const error=()=>new Error("Bilgisayar bağlantısı kurulamadı. Voxel sekmesini açık tut ve ağı kontrol et.");
  let peer,gen=0,current,opening,secret="",pending=new Map();
  function close(){
    gen++;current=null;opening=null;secret="";
    for(const item of pending.values())item.reject(error());
    pending.clear();
    if(peer){peer.destroy();peer=null}
  }
  async function credentials(pin){
    if(!/^[\w-]{43}$/.test(pin))throw Error("Bilgisayardaki QR kodunu tara veya tam bağlantı kodunu yapıştır.");
    const bytes=decode(pin.replaceAll("-","+").replaceAll("_","/")+"=");
    const digest=await crypto.subtle.digest("SHA-256",enc.encode("voxel-v1/"+pin));
    const name="vx"+Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,"0")).join("");
    return {name,key:await crypto.subtle.importKey("raw",bytes,"AES-GCM",false,["encrypt","decrypt"])};
  }
  function openPeer(id,epoch,accept){
    return new Promise((resolve,reject)=>{
      const client=peer=new Peer(id,{host:"0.peerjs.com",port:443,secure:true,debug:0});
      const timeout=setTimeout(()=>reject(error()),16000);
      client.on("open",()=>{clearTimeout(timeout);resolve(client)});
      client.on("connection",c=>accept?accept(c):c.close());
      client.on("error",()=>{clearTimeout(timeout);reject(error())});
      client.on("disconnected",()=>setTimeout(()=>{
        if(gen===epoch&&client.disconnected&&!client.destroyed){
          try{client.reconnect()}catch{client.destroy()}
        }
      },1800));
    });
  }
  function transport(c,key,host,receive,ready){
    let tag="",buffer="",seq=0,next=0,read=Promise.resolve(),write=Promise.resolve();
    const packet=(iv,fromHost,n)=>({name:"AES-GCM",iv,additionalData:enc.encode(tag+"/"+Number(fromHost)+"/"+n)});
    function send(obj){
      write=write.then(async()=>{
        const iv=crypto.getRandomValues(new Uint8Array(12));
        const cipher=await crypto.subtle.encrypt(packet(iv,host,seq++),key,enc.encode(JSON.stringify(obj)));
        const data=encode(iv)+encode(new Uint8Array(cipher));
        if(data.length>limit)throw error();
        for(let j=0;j<data.length;j+=12000){
          if(!c.open)throw error();
          c.send((j+12000<data.length?"+":".")+data.slice(j,j+12000));
        }
      });
      return write;
    }
    let started=false;
    const start=()=>{
      if(started||!host)return;
      started=true;tag=crypto.randomUUID();c.send("!"+tag)
    };
    c.on("open",start);
    c.on("data",part=>{
      if(typeof part!=="string"||part.length>12001){c.close();return}
      if(!host&&!tag&&/^![a-f0-9-]{36}$/.test(part)){
        tag=part.slice(1);ready(send);return
      }
      if(!tag||!["+", "."].includes(part[0])||buffer.length+part.length>limit+1){c.close();return}
      buffer+=part.slice(1);
      if(part[0]==="+")return;
      const data=buffer;buffer="";
      read=read.then(async()=>{
        const clear=await crypto.subtle.decrypt(packet(decode(data.slice(0,16)),!host,next++),key,decode(data.slice(16)));
        await receive(JSON.parse(dec.decode(clear)),send)
      }).catch(()=>c.close());
    });
    if(c.open)start()
  }
  async function host(pin,dispatch){
    close();const epoch=gen,{name,key}=await credentials(pin);
    if(epoch!==gen)throw error();
    const peers=new Set();
    await openPeer(name,epoch,c=>{
      if(peers.size>=6||epoch!==gen){c.close();return}
      peers.add(c);
      const timeout=setTimeout(()=>c.close(),22000);
      c.on("close",()=>{peers.delete(c);clearTimeout(timeout)});
      transport(c,key,true,async(request,send)=>{
        if(gen!==epoch||typeof request.id!=="string")throw error();
        clearTimeout(timeout);
        let result;
        try{result=await dispatch(request.route,request.payload,request.auth)}
        catch{result={status:503,error:"Voxel’e erişilemiyor."}}
        if(gen===epoch)await send({id:request.id,...result});
      });
    })
  }
  async function connect(pin){
    if(current?.c.open&&secret===pin)return current;
    if(opening&&secret===pin)return opening;
    close();secret=pin;
    const epoch=gen;
    opening=(async()=>{
      const {name,key}=await credentials(pin);
      if(epoch!==gen)throw error();
      const client=await openPeer("vm"+crypto.randomUUID().replaceAll("-",""),epoch);
      if(epoch!==gen)throw error();
      return new Promise((resolve,reject)=>{
        const c=client.connect(name,{reliable:true,serialization:"raw"});
        const timeout=setTimeout(()=>reject(error()),22000);
        client.on("error",()=>reject(error()));
        c.on("close",()=>{
          clearTimeout(timeout);reject(error());
          if(epoch===gen)close()
        });
        transport(c,key,false,async answer=>{
          pending.get(answer.id)?.resolve(answer);
        },send=>{
          clearTimeout(timeout);
          if(epoch===gen){current={c,send};resolve(current)}
        })
      });
    })();
    try{return await opening}catch(err){if(gen===epoch)close();throw err}
  }
  async function request(pin,route,payload,auth){
    const connection=await connect(pin);
    const id=crypto.randomUUID();
    let t;
    try{
      return await new Promise((resolve,reject)=>{
        pending.set(id,{resolve,reject});
        t=setTimeout(()=>{reject(error());close()},22000);
        connection.send({id,route,payload,auth}).catch(err=>{reject(err);if(connection===current)close()});
      });
    }finally{clearTimeout(t);pending.delete(id)}
  }
  return {host,request,close,alive:()=>!!peer&&!peer.destroyed};
})();

