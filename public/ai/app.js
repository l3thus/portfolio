"use strict";
const $=id=>document.getElementById(id);
const paths={
  cloud:"M7 18a5 5 0 1 1 0-10 6 6 0 0 1 11 2 4 4 0 0 1 0 8z",
  terminal:"M3 4h18v16H3z M7 9l3 3-3 3m6 0h4",
  monitor:"M2 4h20v13H2z M12 17v4m-4 0h8",
  mini:"M3 5h18v14H3z M12 11h6v5h-6z",
  grid:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  bubble:"M3 4h18v13H9l-6 4Z M7 9h10m-10 4h6",
  image:"M3 4h18v16H3z M3 16l5-5 4 4 3-3 6 6 M16 8h.1",
  folder:"M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z M3 10h18",
  files:"M8 3h8l4 4v11H8z M15 3v5h5 M4 6v15h12 M11 12h6 M11 15h4",
  undo:"m9 5-6 6 6 6 M3 11h11q7 0 7 8",
  phone:"M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2 M11 18h2",
  book:"M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5Q16 3 12 6v14",
  settings:"M3 7h5m5 0h8M3 17h9m5 0h4M8 7a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0M12 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0",
  power:"M12 2v10 M6 5a9 9 0 1 0 12 0",help:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M9 9a3 3 0 1 1 4 3q-1 .4-1 2 M12 17h.01",
  code:"m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16",edit:"M13 5H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-8M9 15l1-4 9-9 3 3-9 9z",
  sun:"M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2",
  plus:"M12 4v16 M4 12h16",menu:"M3 5h18M3 12h18M3 19h18",
  send:"M12 20V4 M5 11l7-7 7 7",stop:"M6 6h12v12H6z"
};
function icon(target,name){
  const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
  svg.setAttribute("viewBox","0 0 24 24");
  const path=document.createElementNS(svg.namespaceURI,"path");
  for(const [k,v] of Object.entries({d:paths[name],fill:name==="stop"?"currentColor":"none",stroke:"currentColor","stroke-width":1.8,"stroke-linecap":"round","stroke-linejoin":"round"}))path.setAttribute(k,v);
  svg.append(path);target.replaceChildren(svg);
}
document.querySelectorAll("[data-i]").forEach(el=>icon(el,el.dataset.i));
function node(tag,text="",cls=""){
  const el=document.createElement(tag);el.className=cls;el.textContent=text;return el;
}
const dialog=$("modal"),body=$("body"),field=$("text");
const hash=new URLSearchParams(location.hash.slice(1));
history.replaceState(null,"",location.pathname);
let key=sessionStorage.getItem("voxelSession"),state,agent=false,attached="",last="",timer,polling=false,offline=false,transmitting=false;
let photo="",showHub=false,expanded=false;
const phone=true;
let pairing=phone?(sessionStorage.getItem("voxelPair")||""):"";
function stopHosting(){VoxelLink.close()}

function toast(text){
  clearTimeout(timer);
  if(dialog.open){
    body.querySelector(".alert")?.remove();
    const p=node("p",text,"alert");body.prepend(p);p.scrollIntoView({block:"nearest"});return;
  }
  $("toast").textContent=text;$("toast").hidden=false;
  timer=setTimeout(()=>$("toast").hidden=true,4800);
}
function handle(fn){return async e=>{try{await fn(e)}catch(err){toast(err.message)}}}
function on(id,fn){$(id).onclick=handle(fn)}
function btn(text,fn,cls=""){
  const b=node("button",text,cls);b.onclick=handle(fn);return b;
}
function menuOff(){
  document.querySelectorAll(".dock").forEach(d=>d.classList.remove("open"));
  if(document.activeElement?.closest(".dock"))document.activeElement.blur();
  expand(false)
}
function modal(title,...children){
  menuOff();$("title").textContent=title;body.replaceChildren(...children);
  if(!dialog.open)dialog.showModal();
}
function confirmBox(title,text,action,fn){
  modal(title,node("p",text),btn(action,async()=>{await fn();dialog.close();await refresh()},"primary"),btn("Vazgeç",()=>dialog.close()));
}
function locked(){
  try{localStorage.removeItem("voxelDevice");localStorage.removeItem("voxelFolderKey")}catch{}
  sessionStorage.removeItem("voxelSession");sessionStorage.removeItem("voxelPair");key="";
  stopHosting();pairing="";clearDraft();state=null;last="";
  $("conversation").replaceChildren();$("linkState").textContent=phone?"Eşleştirme bekleniyor":"Oturum kapalı";
  $("layout").hidden=true;$("login").hidden=false;dialog.close();
  if(!phone){
    $("loginInfo").textContent="Voxel’i bilgisayarda VOXEL.cmd dosyasına çift tıklayarak aç.";
    $("pin").hidden=$("pair").hidden=true;
  }
}
async function api(path,data={}){
  let res;
  if(state?.project&&["read","files","send","select","upload","undo","new","backup"].includes(path))data={...data,project:state.project};
  if(phone){
    const sentKey=key;
    const answer=await VoxelLink.request(pairing,path,data,key||"");
    if(answer.status===401&&sentKey===key)locked();
    if(answer.status!==200)throw Error(answer.error||"Bilgisayar bağlantısı kurulamadı.");
    return answer.result
  }
  throw Error("Bağlantı kurulamadı.");
}
async function pair(pin){
  const code=pin.split("#v=").pop().trim();
  $("login").hidden=false;$("pair").disabled=true;$("linkState").textContent="Bilgisayar aranıyor…";
  try{
    const device=window.VoxelAndroid?"Voxel Android":/Android|iPhone|iPad|Windows|Macintosh|Linux/.exec(navigator.userAgent)?.[0]||"Tarayıcı";
    const reply=await VoxelLink.request(code,"pair",{pin:code,remember:true,device},"");
    if(reply.status!==200)throw Error(reply.error||"Kod geçersiz.");
    key=reply.result.key;pairing=reply.result.secret||code;$("forget").hidden=false;
    if(reply.result.secret){
      try{localStorage.setItem("voxelDevice",JSON.stringify({key,pairing}))}
      catch{toast("Tarayıcı bu cihazı kaydedemedi.")}
    }
    sessionStorage.setItem("voxelSession",key);sessionStorage.setItem("voxelPair",pairing);
    $("pin").value="";$("linkState").textContent="Eşleşti · Bağlanıyor…";$("pair").disabled=false;await refresh()
  }catch(err){$("linkState").textContent="Bağlanamadı";throw err}
  finally{$("pair").disabled=false}
}
$("pinForm").onsubmit=handle(async e=>{e.preventDefault();await pair($("pin").value.trim())});
document.querySelector(".close").onclick=()=>dialog.close();
dialog.addEventListener("click",e=>{const r=dialog.getBoundingClientRect();if(e.target===dialog&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))dialog.close()});
on("northTab",()=>dock("north"));on("southTab",()=>dock("south"));
function dock(id){
  const open=$(id).classList.contains("open");
  menuOff();if(!open)$(id).classList.add("open");
  else document.activeElement.blur();
}
document.addEventListener("pointerdown",e=>{
  if(!e.target.closest(".dock"))document.querySelectorAll(".dock").forEach(d=>d.classList.remove("open"));
  if(!e.target.closest("#hub"))expand(false);
});
function select(name){
  attached=name;$("fileChip").hidden=!name;$("fileChip").textContent=name+"   ×";
  dialog.close();field.focus();
}
function mode(value,notify=true){
  agent=!!value;
  const name=agent?"Coder":"Assistant";
  $("agent").classList.toggle("chosen",agent);$("chat").classList.toggle("chosen",!agent);
  $("modeCaption").textContent=name;
  $("mode").title=name;$("crumb").hidden=!agent;
  $("mode").classList.toggle("coding",agent);
  icon($("modeIcon"),agent?"code":"bubble");
  field.placeholder=agent?"Kodlama görevi yaz…":"Mesaj yaz…";
  if(notify&&state?.mode&&state.mode!==name.toLowerCase()){
    state.mode=name.toLowerCase();
    api("mode",{mode:state.mode}).catch(err=>toast(err.message));
  }
}
on("chat",()=>mode(false));on("agent",()=>mode(true));on("fileChip",()=>select(""));
function saveBlob(filename,text){
  const url=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));
  const a=node("a");a.href=url;a.download=filename.split("/").pop();a.click();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}
async function copy(text){
  if(navigator.clipboard){await navigator.clipboard.writeText(text);toast("Kopyalandı.");return}
  const a=node("textarea");a.value=text;document.body.append(a);a.select();
  const ok=document.execCommand("copy");a.remove();if(ok)toast("Kopyalandı.");else toast("Metni seçip kopyala.");
}
function renderText(target,text){
  const parts=text.split("\x60\x60\x60");
  parts.forEach((part,i)=>{
    if(i%2){
      const code=part.replace(/^[a-zA-Z0-9.+#_-]*\r?\n/,"");
      target.append(node("pre",code),btn("Kodu kopyala",()=>copy(code),"minor"));
    }else{
      for(const token of part.split(/(\*\*[^*\n]+\*\*|\x60[^\x60\n]+\x60)/g)){
        if(token.startsWith("**")&&token.endsWith("**"))target.append(node("strong",token.slice(2,-2)));
        else if(token.startsWith("\x60")&&token.endsWith("\x60"))target.append(node("code",token.slice(1,-1)));
        else target.append(document.createTextNode(token));
      }
    }
  });
}
function renderMsg(m){
  const el=node("div","",m.kind);
  if(m.kind==="step"){
    if(m.detail){const d=node("details");d.append(node("summary",m.text),node("pre",m.detail));el.append(d)}
    else el.textContent="·  "+m.text;
  }else if(m.kind==="assistant"){
    const label=node("div","Voxel","author"),img=node("img");img.src=phone?"/ai/logo.svg":"/logo.svg";img.alt="";label.prepend(img);
    const msg=node("div","","msg");renderText(msg,m.text);
    el.append(label,msg,btn("Kopyala",()=>copy(m.text),"minor"));
  }else{
    if(m.attached)el.append(node("small",m.attached),node("br"));
    el.append(node("div",m.text,"msg"));
  }
  return el;
}
function approve(p){
  $("approval").hidden=!p;
  if(!p)return;
  const run=p.kind!=="write";
  $("approval").classList.toggle("risk",run);
  $("action").textContent=({receive:"DOSYA AL",rename:"YENİDEN ADLANDIR",run:"PYTHON ÇALIŞTIRMA İZNİ",view:"PENCERE GÖRÜNTÜSÜ",desktop:"MASAÜSTÜ İŞLEMİ",terminal:"TERMİNAL İZNİ"})[p.kind]||"DEĞİŞİKLİK ÖNERİSİ";
  const canvas=$("preview");canvas.hidden=!p.image;
  if(p.image){
    const img=new Image();
    img.onload=()=>{
      canvas.width=img.width;canvas.height=img.height;
      const ctx=canvas.getContext("2d");ctx.drawImage(img,0,0);
      if(p.point){ctx.strokeStyle="#ff4689";ctx.lineWidth=4;ctx.beginPath();
        ctx.arc(p.point[0]*img.width/1000,p.point[1]*img.height/1000,13,0,Math.PI*2);ctx.stroke()}
    };
    img.src=p.image;
  }
  $("filename").textContent=p.name;$("check").textContent=p.info;
  const block=$("diff");block.replaceChildren();
  if(run)block.textContent=p.diff;
  else p.diff.split("\n").forEach(l=>block.append(node("div",l||" ",l.startsWith("+")?"add":l.startsWith("-")?"del":"")));
  $("yes").textContent=({receive:"Kopyala",rename:"Adı değiştir",view:"Pencereyi göster",desktop:"İşlemi uygula",write:"Onayla ve kaydet"})[p.kind]||"Güveniyorum, çalıştır";
  for(const id of ["yes","no"])on(id,async()=>{await api("decide",{id:p.id,allow:id==="yes"});$("approval").hidden=true;await refresh()});
}
function render(s){
  const old=state;
  const changed=state?.root!==s.root||state?.project!==s.project;
  const focusChanged=state?.windows?.length!==s.windows?.length;
  state=s;
  $("login").hidden=true;$("layout").hidden=false;
  document.body.classList.toggle("mobile",phone);document.body.classList.toggle("ready",s.ready);
  $("status").textContent=s.status;
  $("threadState").textContent=s.speed?s.speed.toLocaleString("tr-TR")+" token/sn":s.status;
  $("backupLabel").textContent=s.sync?.error?"Yedek bekliyor":s.sync?.pending?"Yedekleniyor":s.sync?.time?"Yedek · "+s.sync.time:"Yedekler";
  $("mode").disabled=s.active;
  $("root").textContent=$("crumb").textContent=s.root.split(/[\\\/]/).pop();$("root").title=s.root;
  $("send").disabled=(!s.ready&&!s.active)||transmitting;
  $("send").setAttribute("aria-label",s.active?"Durdur":"Gönder");
  icon($("send"),s.active?"stop":"send");
  for(const id of ["fresh","choose","attach","agent","chat"])$(id).disabled=s.active;
  $("undo").disabled=s.active||!s.canUndo;
  $("working").hidden=!s.active||!!s.pending;$("phase").textContent=s.phase;
  if(changed){
    clearDraft();
  }
  if(changed||focusChanged||old?.mode!==s.mode)mode(s.mode?s.mode==="coder":agent,false);
  if(s.pending||s.active)showHub=false;
  if(!s.messages.length)showHub=false;
  view();
  const mark=JSON.stringify([s.messages,s.pending?.id,s.active]);
  if(mark!==last){

    const area=$("scroll"),list=$("conversation"),top=area.scrollTop;
    const follow=changed||area.scrollHeight-area.clientHeight-top<55;
    const fresh=s.messages.length>0&&(changed||old?.messages.at(-1)?.text!==s.messages.at(-1).text||old?.messages.length!==s.messages.length);
    list.replaceChildren(...s.messages.map(renderMsg));approve(s.pending);
    last=mark;
    if(s.pending&&follow)$("approval").scrollIntoView({block:"start"});
    else if(fresh&&(follow||s.messages.at(-1).kind==="user")){
      const target=list.lastElementChild;
      const y=target.getBoundingClientRect().top-area.getBoundingClientRect().top+area.scrollTop;
      area.scrollTop=Math.min(area.scrollHeight-area.clientHeight,Math.max(0,y-14));
    }else area.scrollTop=top;
  }
}
async function refresh(){
  if(!key||polling||offline||phone&&$("pair").disabled)return;
  polling=true;const current=key;
  let next;
  try{next=await api("state")}
  catch(err){$("status").textContent=$("threadState").textContent="Bağlantı kesildi";document.body.classList.remove("ready");
    if(phone&&key){
      if(!state)$("login").hidden=false;
      $("linkState").textContent=$("status").textContent=$("threadState").textContent="Yeniden bağlanılıyor…";
      $("linkState").title=err.message;
    }}
  finally{polling=false}
  if(current===key&&next){
    try{render(next)}catch(err){console.error(err);toast("Arayüz güncellenemedi. Sayfayı yenile.")}
  }
}
async function send(){
  if(state?.active){await api("stop");return}
  if(!field.value.trim()||transmitting)return;
  transmitting=true;$("send").disabled=true;
  try{
    resume();await api("send",{text:field.value.trim(),file:attached,agent:true,mode:agent?"coder":"assistant",image:photo});photo="";$("photoChip").hidden=true;
    field.value="";field.style.height="";attached="";$("fileChip").hidden=true;
  }finally{transmitting=false;await refresh()}
}
on("send",send);
field.onkeydown=handle(async e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&!matchMedia("(pointer:coarse)").matches){
  e.preventDefault();if(!state?.active)await send();
}});
field.oninput=()=>{field.style.height="auto";field.style.height=Math.max(38,field.scrollHeight)+"px"};
function draft(msg,work){
  mode(work);field.value=msg;field.oninput();field.focus();
}
on("fix",()=>phone?$("upload").click():draft(state.demo?"hesap.py içindeki toplama hatasını düzelt ve test_hesap.py dosyasını çalıştır.":"Bu projeyi incele. Ne işe yaradığını ve nereden başlamam gerektiğini sade şekilde açıkla. Dosya değiştirme.",true));
on("make",()=>draft("notlar.txt adında bir dosya oluştur. Python öğrenmek için üç günlük kısa bir plan yaz.",true));
on("plan",()=>draft("Yarın için bir çalışma planı hazırlayalım. Önce kaç saatim olduğunu ve hedefimi sor.",false));
on("fresh",async()=>{menuOff();if(!state.messages.length){clearDraft();select("");mode(false);return}confirmBox("Yeni sohbet","Bu oturumdaki mesajlar temizlenir. Kaydettiğin dosyalar kalır.","Yeni sohbet",async()=>{await api("new");clearDraft();select("");mode(false)})});
on("undo",()=>confirmBox("Geri al","Bu projede son kaydı geri alayım mı? Yeni oluşturduğum bir dosyaysa onu yedek klasörüne taşırım.","Geri al",()=>api("undo")));
const openPlace=target=>api("open",{target});
on("choose",projectList);
async function fileList(){
  const {files}=await api("files");
  const input=node("input"),list=node("div");input.placeholder="Dosya ara…";
  function filter(){
    const match=files.filter(f=>f.toLocaleLowerCase("tr").includes(input.value.toLocaleLowerCase("tr")));
    list.replaceChildren(...match.slice(0,100).map(name=>btn(name,async()=>{
      const {text}=await api("read",{name});
      modal(name,node("pre",text),btn("Mesaja ekle",()=>select(name),"primary"),btn("Kopyasını indir",()=>saveBlob(name,text)),btn("Listeye dön",fileList));
    },"entry")));
    if(!match.length)list.append(node("p","Gösterilecek dosya yok."));
    if(match.length>100)list.append(node("p","İlk 100 sonuç gösteriliyor. Aramayı daralt."));
  }
  input.oninput=filter;filter();
  modal("Dosyalar",btn("Cihazdan kopya ekle",()=>$("upload").click(),"primary"),node("p","UTF-8 metin ve kod dosyaları · en fazla 200 KB"),input,list);
}
on("list",fileList);on("attach",()=>modal("Göreve ekle",btn("Projeden dosya seç",fileList),btn("Cihazdan metin veya kod ekle",()=>$("upload").click()),btn("Ekran görüntüsü veya resim",pickPhoto)));
on("photoChip",()=>{photo="";$("photoChip").hidden=true});
$("photo").onchange=handle(async()=>{
  const f=$("photo").files[0];$("photo").value="";if(!f)return;
  if(f.size>3300000)throw new Error("En fazla 3,3 MB boyutunda görsel seç.");
  const data=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(f)});
  photo=data;$("photoChip").hidden=false;dialog.close();field.focus()
});
function pickPhoto(){if(!state.vision)throw Error("Bu oturumda görsel motor yüklenemedi.");$("photo").click()}

$("upload").onchange=handle(async()=>{
  const f=$("upload").files[0];$("upload").value="";if(!f)return;
  if(f.size>200000)throw new Error("En fazla 200 KB boyutunda metin ekle.");
  const text=new TextDecoder("utf-8",{fatal:true}).decode(await f.arrayBuffer());
  confirmBox("Kopya eklensin mi?",f.name+" dosyasının kopyası bilgisayardaki "+state.root+" klasörüne kaydedilecek. Gizli bilgi içermediğini kontrol et.","Kopya ekle",async()=>{
    select((await api("upload",{name:f.name,text})).name);toast("Dosya mesaja eklendi.");
  });
});
function view(){
  const home=!state?.messages?.length||showHub;
  $("welcome").hidden=!home;$("thread").hidden=home;
}
let collapse;
function expand(value){
  clearTimeout(collapse);expanded=value;
  $("hub").classList.toggle("expanded",value);
  $("owl").setAttribute("aria-expanded",String(value));
  for(const wing of [$("leftWing"),$("rightWing")])wing.inert=!value;
}
function hub(){
  if(state.active)return toast("Önce açık görevi bitir veya durdur.");
  menuOff();showHub=true;view();expand(true);
}
function resume(){
  showHub=false;menuOff();view();
}
on("back",hub);on("home",hub);
on("owl",e=>{
  if(!expanded)expand(true);
  else if(state.messages.length)resume();
  else if(e.detail===0||e.pointerType==="touch")expand(false);
  else field.focus();
});
$("hub").onpointerenter=e=>{if(e.pointerType==="mouse")expand(true)};
$("hub").onpointerleave=e=>{if(e.pointerType==="mouse")collapse=setTimeout(()=>expand(false),330)};
$("hub").onkeydown=e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
  e.preventDefault();expand(true);$(e.key==="ArrowLeft"?"leftWing":"rightWing").firstChild.focus();
}};
document.addEventListener("pointermove",e=>{
  if($("welcome").hidden)return;
  document.body.classList.toggle("lookLeft",e.clientX<innerWidth*.41);
  document.body.classList.toggle("lookRight",e.clientX>innerWidth*.59);
});
setInterval(()=>{
  if(!document.hidden&&!$("welcome").hidden){
    $("eyes").textContent="−,−";setTimeout(()=>$("eyes").textContent="O,O",130)
  }
},4900);
on("mode",()=>mode(!agent));
document.addEventListener("keydown",e=>{
  if(dialog.open||$("layout").hidden)return;
  if(e.key==="Escape"){resume();document.activeElement.blur()}
  if(e.key==="k"&&e.ctrlKey){e.preventDefault();hub()}
  if(e.key==="/"&&!e.ctrlKey&&e.target!==field){e.preventDefault();field.focus()}
});
const commands={
  choose:["Projeler","folder"],list:["Dosyalar","files"],fresh:["Yeni sohbet","plus"],
  chat:["Assistant","bubble"],agent:["Coder","code"],picture:["Görsel ekle","image"],
  undo:["Geri al","undo"],backups:["Yedekler","cloud"],custom:["Özelleştir","grid"],
  settings:["Ayarlar","settings"],plan:["Plan yap","sun"],make:["Dosya oluştur","edit"],
  fix:[phone?"Kod yükle":"Projeyi incele","code"],prompt:["Kendi görevim","edit"]
};
if(!phone)Object.assign(commands,{terminal:["Terminal","terminal"],desktop:["Masaüstü","monitor"],
  mini:["Mini Voxel","mini"],learn:["Eğitim","book"],connect:["Telefon","phone"]});
const storeId=phone?"voxelMenuPhone":"voxelMenuPC";
const defaults=["choose","list",phone?"picture":"terminal",phone?"undo":"desktop","chat","custom"].map(id=>({id}));
function menuConfig(){
  try{
    const v=JSON.parse(localStorage.getItem(storeId));
    if(v?.length===6&&v.every(x=>Object.hasOwn(commands,x.id)))return v;
  }catch{}
  return defaults;
}
function drawMenu(){
  $("leftWing").replaceChildren();$("rightWing").replaceChildren();
  menuConfig().forEach(({id,label,prompt},index)=>{
    const [caption,symbol]=commands[id];
    const button=btn("",()=>{
      resume();
      if(id==="picture")return pickPhoto();
      if(id==="prompt")return draft(prompt,true);
      if($(id).disabled)return toast(id==="undo"?"Geri alınabilecek bir kayıt yok.":"Önce etkin görevi tamamla.");
      $(id).click();
      if(id==="chat"||id==="agent")field.focus();
    });
    icon(button,symbol);button.append(node("span",label||caption));
    $(index<3?"leftWing":"rightWing").append(button)
  });
}
on("custom",()=>{
  const rows=[],config=menuConfig();
  config.forEach((v,i)=>{
    const row=node("div","","section"),label=node("label",(i<3?"Sol ":"Sağ ")+(i%3+1)),select=node("select");
    for(const [id,[name]] of Object.entries(commands))select.add(new Option(name,id));
    select.value=v.id;label.append(select);
    const name=node("input"),prompt=node("textarea");
    name.placeholder="Özel başlık (isteğe bağlı)";name.maxLength=15;name.value=v.label||"";
    prompt.placeholder="Mesaj kutusuna gelecek görevi yaz";prompt.maxLength=2500;prompt.value=v.prompt||"";
    select.onchange=()=>{prompt.hidden=select.value!=="prompt";name.value=""};
    prompt.hidden=v.id!=="prompt";row.append(label,name,prompt);rows.push({row,select,name,prompt});
  });
  modal("Baykuş kısayolları",node("p","Altı tuşu bu cihaz için düzenle. Kendi görevim seçeneği sık kullandığın mesajı hazırlar."),
    ...rows.map(r=>r.row),btn("Kaydet",()=>{
      const values=rows.map(r=>({id:r.select.value,label:r.name.value.trim(),prompt:r.prompt.value.trim()}));
      if(values.some(v=>v.id==="prompt"&&!v.prompt))throw Error("Kendi görevin için bir mesaj yaz.");
      localStorage.setItem(storeId,JSON.stringify(values));drawMenu();dialog.close();hub()
    },"primary"),btn("Varsayılana dön",()=>{localStorage.removeItem(storeId);drawMenu();dialog.close();hub()}));
});
drawMenu();expand(false);

function option(text,checked=false){
  const label=node("label"),box=node("input");box.type="checkbox";box.checked=checked;
  label.append(box,node("span",text));return {box,label};
}
function syncText(item){
  if(!item.backup)return "Yedekleme kapalı";
  const s=item.sync;
  if(s.pending)return "Yedekleniyor…";
  const out=s.time?[s.time,"Belgeler · "+s.count+" dosya"]:["Yedek bekleniyor"];
  if(s.cloud!=null)out.push("Drive klasörü · "+s.cloud);
  if(s.skip)out.push(s.skip+" atlandı");
  if(s.conflict)out.push(s.conflict+" ayrı kopya");
  if(s.error)out.push(s.error);
  return out.join("   /   ");
}
function clearDraft(){
  field.value="";field.oninput();photo="";attached="";$("photoChip").hidden=$("fileChip").hidden=true;
}
async function projectList(){
  const {items,current}=await api("projects"),parts=[];
  parts.push(node("p","Proje değişince sohbet temizlenir. Voxel seçtiğin projedeki asıl dosyalarla çalışır."));
  for(const p of items){
    const row=node("div","","section");
    row.append(btn((current===p.id?"✓  ":"")+p.name,async()=>{
      if(current!==p.id){
        await api("select",{id:p.id});clearDraft();await refresh()
      }
      dialog.close();resume();mode(true)
    },current===p.id?"primary":"entry"));
    if(!phone)row.append(node("small",p.path));
    if(p.id!=="telefon"){
      row.append(node("small",syncText(p)));
    }
    parts.push(row);
  }
  modal("Projeler",...parts);
}
on("backups",async()=>{
  const {items,current}=await api("projects"),parts=[];
  for(const p of items.filter(i=>i.id!=="telefon")){
    const row=node("div","","section");row.append(node("strong",p.name),node("small",syncText(p)));
    if(!phone&&p.id===current&&p.backup)row.append(btn("Şimdi yedekle",async()=>{
      await api("backup");dialog.close();toast("Yedekleme sıraya alındı.")
    }));
    parts.push(row)
  }
  parts.push(btn("Durumu yenile",()=>$("backups").click()),btn("Projeleri yönet",projectList));
  modal("Proje yedekleri",node("p","Voxel değişiklik yaptığında ve açılışta uygun dosyaları kopyalar. Varsayılan konum Belgeler → Voxel Projeler. Yedek izinlerini bilgisayarından yönetebilirsin. Yedekte düzenlediğin dosyanın yanına ayrı kopya konur. Silinenler yedekte kalır."),...parts);
});

on("settings",()=>{
  const parts=[node("p","Voxel · Qwen3.5 9B · Q4_K_M · "+state.status),
    node("p",(state.ctx||"—")+" token bağlam · "+(state.vision?"Görsel okuma açık":"Yalnızca metin")+(state.speed?" · Son hız "+state.speed+" token/sn":"")),
    btn("Baykuşu özelleştir",()=>$("custom").click())];
  parts.push(btn("Kablosuz aktarım",()=>$("wire").click()),btn("Bu cihazdan çık",()=>{locked();dialog.close()}));
  parts.push(btn("Projeleri yönet",projectList));
  modal("Ayarlar",...parts)
});
on("help",()=>phone?modal("Telefon kılavuzu",node("p","Üst oka dokun, mevcut klasörün adına bas ve bilgisayardan paylaştığın projeyi seç. Dosyalar’dan kodu açıp mesaja ekleyebilirsin. Kaydetmeden önce değişiklikleri incele."),node("p","Terminal, fare ve klavye yalnız bilgisayarda kullanılabilir. Bilgisayar açık, Voxel çalışır ve bilgisayardaki eşleştirme sekmesi açık olmalı."),btn("Proje seç",projectList,"primary")):openPlace("help"));

;
(async()=>{
  if(phone){
    try{
      const saved=JSON.parse(localStorage.getItem("voxelDevice"));
      if(saved?.pairing&&saved.key){pairing=saved.pairing;key=saved.key}
    }catch{}
  }
  $("forget").hidden=!key;
  $("forget").onclick=()=>{locked();$("forget").hidden=true};
  if(phone&&hash.has("v")&&hash.get("v")!==pairing){
    try{await pair(hash.get("v"))}catch(err){toast(err.message)}
  }else if(key&&(!phone||pairing)){
    if(phone){$("login").hidden=false;$("linkState").textContent="Yeniden bağlanılıyor…"}
    sessionStorage.setItem("voxelSession",key);await refresh()
  }else locked();
  const loop=async()=>{await refresh();setTimeout(loop,state?.active?600:1900)};
  setTimeout(loop,800);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)refresh()});
  window.addEventListener("online",refresh);
  window.addEventListener("pageshow",refresh);
})();
