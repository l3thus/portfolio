// Piksel İstanbul. Şehir bir kez çizilir, hareketli yıldızlar CSS ile yanıp söner.
(()=>{
const sky=document.getElementById('night'),g=sky.getContext('2d');
function draw(){
 const d=Math.max(1.4,Math.min(2.7,innerWidth/620)), w=sky.width=Math.floor(innerWidth/d),h=sky.height=Math.floor(innerHeight/d);
 const sea=Math.floor(.797*h);let seed=275;
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 function R(x,y,s,t,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(s)),Math.max(1,Math.round(t)))}
 let grad=g.createLinearGradient(0,0,0,h);
 [[0,"#060612"],[.36,"#100c24"],[.58,"#21113e"],[.744,"#452067"],[.80,"#794084"],[.81,"#271938"],[1,"#090716"]].forEach(([a,c])=>grad.addColorStop(a,c));
 R(0,0,w,h,grad);
 const shine=(x,y,r,c)=>{
  const light=g.createRadialGradient(x,y,0,x,y,r);light.addColorStop(0,c);light.addColorStop(1,"#37185400");R(x-r,y-r,2*r,2*r,light)
 };
 shine(w*.5,h*.49,h*.59,"#6525ab4b");
 for(let i=0;i<w*h/660;i++){
  const x=rand()*w,y=rand()*sea*.85;const a=rand();
  R(x,y,1,1,"rgba(210,191,255,"+(.13+.54*a*a)+")");
  if(a>.974){R(x-1,y,3,1,"#cba9ff88");R(x,y-1,1,3,"#b18cf488");R(x,y,1,1,"#f8ecff");shine(x,y,5,"#b086ff44")}
 }
 const moonX=Math.floor(w*.822),moonY=Math.floor(h*.198),mr=Math.min(12,Math.round(w*.024));
 shine(moonX,moonY,4.7*mr,"#9f63ee33");
 for(let i=-mr;i<=mr;i++)for(let j=-mr;j<=mr;j++){
  if(i*i+j*j<mr*mr&&(i-.45*mr)**2+(j+.25*mr)**2>mr*mr*.93)R(moonX+i,moonY+j,1,1,"#d1b4fc");
 }
 for(let i=0;i<32;i++){
   const x=rand()*w,y=(.49+rand()*.27)*h;
   for(let j=0;j<4;j++)R(x+rand()*15,y+rand()*5,rand()*40+3,rand()*2,"#9453c60e");
 }
 const lights=["#b975e1","#6261aa","#f9ad88","#ae68ea","#ffaac2","#9887ff"];
 function blocks(layer,col){
  for(let x=-10;x<w;){
   const wide=3+Math.round(rand()*(4+layer*3));
   const side=Math.abs(x/w-.5)*2;
   let height=Math.floor((.038+side*side*.11+.027*Math.sin(13*x/w+layer)+rand()*.068)*h-layer*6);
   if(layer>0&&side<.53)height*=.6;
   const y=sea-height;
   R(x,y,wide,height+1,col);
   if(rand()>.5)R(x+2,y-2,wide*.5,2,col);
   if(rand()>.88){R(x+1,y-8,1,8,col);R(x+1,y-8,1,1,"#ed70b6")}
   for(let i=2;i<wide-1;i+=3)for(let j=3;j<height-1;j+=4){
    if(rand()>.69)R(x+i,y+j,rand()>.7?2:1,1,lights[Math.floor(rand()*lights.length)]+(layer===0?"73":"c1"));
   }
   x+=wide;
  }
 }
 blocks(0,"#362050");
 // Boğaz Köprüsü
 const l=Math.round(w*.72),r=Math.round(w*.914),deck=sea-Math.round(.084*h),peak=deck-Math.round(.117*h);
 for(const x of [l,r]){
  R(x-2,peak,5,sea-peak,"#140e2b");R(x-1,peak+3,3,deck-peak-3,"#482563");R(x-1,peak-1,1,1,"#ff74b0");R(x+1,peak-1,1,1,"#ff74b0")
 }
 for(let x=Math.floor(l-w*.103);x<w;x++){
  let t=(x-l)/(r-l);
  let y=deck-3-(deck-peak-4)*Math.pow(2*t-1,2);
  if(t<0)y=peak-t*(deck-peak)*1.8;
  if(t>1)y=peak+(t-1)*(deck-peak)*2;
  R(x,y,1,1,"#ac74dc");if(x%5===0)R(x,y+1,1,deck-y,"#ba7cf965");
  R(x,deck,1,3,"#190f32");if(x%3===0)R(x,deck,1,1,"#ffb7d4")
 }
 blocks(1,"#23163c");
 const tx=Math.round(w*.139),ty=sea-Math.round(h*.225),u=Math.max(1,Math.round(Math.min(h/325,w/500)));
 const col="#100b23";
 R(tx-6*u,ty,12*u,sea-ty,col);
 R(tx-8*u,ty,16*u,10*u,col);R(tx-10*u,ty+9*u,20*u,2*u,col);
 R(tx-9*u,ty,18*u,u,"#7141a0");R(tx-u,ty-24*u,u,24*u,col);
 for(let j=0;j<19*u;j++){
  let dx=Math.floor(j*.48);R(tx-dx,ty-19*u+j,2*dx+1,1,col);
  if(j>4)R(tx+dx,ty-19*u+j,1,1,"#8058aa")
 }
 for(let j=-6;j<=6;j+=3)R(tx+j*u,ty+4*u,1.2*u,3*u,"#f0a1c6");
 for(let j=14*u;j<sea-ty-3;j+=6*u)R(tx-2*u,ty+j,u,2*u,"#ba78c3");
 R(tx-1,ty-24*u,1,1,"#ff80ce");shine(tx,ty+6,15,"#fe56c324");
 blocks(2,"#110d26");
 for(let i=0;i<w;i++){
   const a=rand();R(i,sea-1,1,1,a>.65?"#f49cbc":"#170f28");
   const tone=lights[Math.floor(rand()*lights.length)];
   if(a>.56)for(let j=1;j<1+rand()*(h-sea)*.96;j+=1+rand()*3)
      R(i+rand()*5-3,sea+j,rand()*4,1,tone+(j<7?"65":"25"));
 }
 for(let i=0;i<900;i++)R(rand()*w,sea+rand()*(h-sea),rand()*13,1,"#09071654");
 for(let side of [0,1])for(let x=0;x<w*.27;x+=4){
   const level=h*(.806+x/w*.75)-rand()*12;
   R(side?w-x-4:x,level,6,h-level,"#080715");
   if(rand()>.4)R(side?w-x-1:x+1,level+5,1,1,"#7d508f");
 }
}
let debounce;window.addEventListener("resize",()=>{clearTimeout(debounce);debounce=setTimeout(draw,90)});draw();
})();
