"use strict";
// Her eşleşmenin kendi alanı var. Dosyalar tek tek ve parça parça taşınır.
(()=>{
  const native=window.VoxelAndroid;
  const bytes=data=>Uint8Array.from(atob(data),c=>c.charCodeAt(0));
  const encode=buf=>{
    let result="";
    for(let i=0;i<buf.length;i+=24576)result+=btoa(String.fromCharCode(...buf.subarray(i,i+24576)));
    return result;
  };
  function call(op,data={}){
    const result=JSON.parse(native.call(JSON.stringify({op,...data})));
    if(result.error)throw Error(result.error);
    return result;
  }
  let busy=false,summary="",next=0;
  const status=node("p");
  const label=text=>{summary=text;status.textContent=text};
  async function upload(file,name,base="",fromNative=false){
    const {id,chunk}=await api("uploadStart",{name,size:file.size,base,hash:fromNative?file.hash:null});
    for(let offset=0;offset<file.size;){
      const data=fromNative?call("read",{name:file.name,offset,size:file.size}).data:
        encode(new Uint8Array(await file.slice(offset,offset+chunk).arrayBuffer()));
      if(!data)throw Error("Dosya aktarım sırasında değişti.");
      offset=(await api("uploadPart",{id,offset,data})).offset;
      label(name+" · %"+Math.floor(offset*100/file.size));
    }
    return (await api("uploadEnd",{id})).hash;
  }
  async function download(item,base="",toNative=false){
    const {name,hash,size}=item,chunks=[];
    if(toNative)call("start",{name});
    for(let offset=0;offset<size;){
      const {data}=await api("download",{name,hash,offset});
      if(!data)throw Error("Aktarım yarıda kaldı.");
      if(toNative)call("part",{name,data,offset});
      else chunks.push(bytes(data));
      offset+=data.length*3/4-(data.endsWith("==")?2:data.endsWith("=")?1:0);
      label(name+" · %"+Math.floor(offset*100/size));
    }
    if(toNative)call("finish",{name,hash,base});
    else{
      const a=node("a");a.href=URL.createObjectURL(new Blob(chunks,{type:"application/octet-stream"}));
      a.download=name.split("/").pop();a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),30000);
    }
    label("Aktarıldı · "+name);
  }
  async function run(fn){
    if(busy)return;
    busy=true;
    try{await fn()}catch(err){label(err.message);if(dialog.open)toast(err.message)}
    finally{busy=false}
  }
  async function sync(){
    if(!native||!key||!state||localStorage.getItem("voxelFolderKey")!==pairing||!call("status").ready||busy)return;
    await run(async()=>{
      const {items,device}=await api("manifest");
      const slot="voxelSync-"+device;
      const previous=new Map(JSON.parse(localStorage.getItem(slot)||"[]"));
      const remote=new Map(items.map(i=>[i.name,i]));
      const local=new Map(call("index").items.map(i=>[i.name,i]));
      // Follow an unambiguous same-folder rename on either side.
      for(const [name,hash] of previous){
        const a=local.get(name),b=remote.get(name);
        if(Boolean(a)===Boolean(b)||(a||b).hash!==hash)continue;
        const changed=a?remote:local,other=a?local:remote;
        const parent=p=>p.slice(0,p.lastIndexOf("/")+1);
        const candidates=[...changed.values()].filter(i=>i.hash===hash&&!previous.has(i.name)&&!other.has(i.name)&&parent(i.name)===parent(name));
        if(candidates.length!==1||[...previous.values()].filter(h=>h===hash).length!==1)continue;
        const next=candidates[0].name;
        if(a)call("rename",{name,new:next,hash});
        else await api("renameSync",{name,new:next,hash});
        other.delete(name);other.set(next,candidates[0]);previous.delete(name);previous.set(next,hash);
      }
      let conflicts=0;
      for(const name of new Set([...local.keys(),...remote.keys()])){
        const a=local.get(name),b=remote.get(name),base=previous.get(name);
        if(a&&b&&a.hash===b.hash){previous.set(name,a.hash);continue}
        if(!b||a&&b.hash===base){
          previous.set(name,await upload(a,name,b?.hash||"",true));
        }else{
          if(a&&a.hash!==base){
            const copy=name.replace(/(\.[^/.]+)?$/,match=>" (Telefon "+a.hash.slice(0,8)+")"+match);
            if(remote.get(copy)?.hash!==a.hash)await upload(a,copy,"",true);
            conflicts++;
          }
          await download(b,a?.hash||"",true);
          previous.set(name,b.hash);
        }
        localStorage.setItem(slot,JSON.stringify([...previous]));
      }
      localStorage.setItem(slot,JSON.stringify([...previous]));
      label("Eşitlendi · "+new Date().toLocaleTimeString("tr-TR")+(conflicts?" · "+conflicts+" ayrı kopya":""));
    });
  }
  window.syncNow=()=>{
    if(!key||!state)return;
    localStorage.setItem("voxelFolderKey",pairing);
    return sync();
  };
  if(native)setInterval(()=>{if(Date.now()>next&&!document.hidden){next=Date.now()+12000;sync()}},2000);
  async function show(){
    const parts=[status];
    status.textContent=summary;
    if(native){
      parts.push(btn("Eşitleme klasörü seç",()=>call("choose"),"primary"),btn("Şimdi eşitle",sync),
        node("p","Bu klasördeki dosyalar iki yönde kopyalanır. Silinenler diğer cihazdan geri gelir. Yalnızca Voxel’e ayırdığın klasörü seç."));
    }else{
      const picker=node("input");picker.type="file";picker.multiple=true;picker.hidden=true;
      picker.onchange=()=>run(async()=>{
        for(const file of picker.files){
          await upload(file,file.name);
          label("PC’ye gönderildi · "+file.name);
        }
        picker.value="";
      });
      parts.push(picker,btn("Bilgisayara gönder",()=>picker.click(),"primary"));
    }
    parts.push(btn("Listeyi yenile",show));
    modal("Kablosuz aktarım",...parts);
    const {items}=await api("manifest");
    if(!status.isConnected)return;
    for(const item of items){
      body.append(btn(item.name+" · "+Math.ceil(item.size/1024)+" KB",
        ()=>native?sync():run(()=>download(item)),"entry"));
    }
  }
  on("wire",show);
})();
