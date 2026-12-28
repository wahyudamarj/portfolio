// Leaf atlas and foliage material: every crown is a cloud of leaf clusters that face the viewer but are lit like one soft ball.
window.ALAM=(T,BH,U)=>{
const W=1024,H=512,mk=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c.getContext('2d')},C=mk(),A=mk();let s=11;const R=(a=1,b)=>{s=s*16807%2147483647;const u=s/2147483647;return b===undefined?u*a:a+u*(b-a)};
C.fillStyle='rgb(150,150,150)';C.fillRect(0,0,W,H);A.fillStyle='#000';A.fillRect(0,0,W,H);
const g=v=>{v=Math.max(0,Math.min(255,v))|0;return`rgb(${v},${v},${v})`};
// one leaf along +x from (x,y)
const leaf=(x,y,a,l,w,v)=>{for(const c of[A,C]){c.save();c.translate(x,y);c.rotate(a);const p=k=>{c.beginPath();c.moveTo(0,0);c.bezierCurveTo(l*.25,-w*k,l*.7,-w*k*.9,l,0);c.bezierCurveTo(l*.7,w*k*.9,l*.25,w*k,0,0);c.fill()};if(c===A){c.fillStyle='#fff';p(1)}else{const q=c.createLinearGradient(0,-w,0,w);q.addColorStop(0,g(v*1.12));q.addColorStop(.49,g(v));q.addColorStop(.51,g(v*.84));q.addColorStop(1,g(v*.94));c.fillStyle=q;p(1.12);c.strokeStyle=g(v*1.22);c.lineWidth=2.2;c.beginPath();c.moveTo(0,0);c.lineTo(l*.92,0);c.stroke()}c.restore()}};
// cluster, 0..512
for(let k=0;k<3;k++){const n=[15,12,8][k];for(let i=0;i<n;i++){const a=i/n*6.283+R(.5)+k,r=[92,52,8][k]+R(18);leaf(256+Math.cos(a)*r,256+Math.sin(a)*r,a+R(-.45,.45),R(104,136)-k*8,R(31,40),[128,164,198][k]*R(.93,1.07))}}
// palm frond, right top: rachis along x
for(let i=0;i<46;i++){const t=i/45,x=524+t*478,l=(118*Math.pow(Math.sin(Math.PI*Math.min(1,t*.86+.12)),.7)+6);for(const d of[-1,1])leaf(x,128,d*(1.02-.55*t)+R(-.06,.06),Math.min(l*R(.92,1.05),120/Math.sin(1.02-.55*t+.04)),7.5,(i%2?160:186)*R(.94,1.06))}
for(const c of[A,C]){c.strokeStyle=c===A?'#fff':g(222);c.lineWidth=5;c.beginPath();c.moveTo(516,128);c.lineTo(1004,128);c.stroke()}
// banana leaf, right middle
{const top=[],bot=[];for(let i=0;i<=60;i++){const t=i/60,w=82*Math.pow(Math.sin(Math.PI*Math.min(1,t*.93+.05)),.62),cut=(i%9===4)?.62:1;top.push([524+t*480,352-w*cut]);bot.push([524+t*480,352+w*((i+4)%11===4?.6:1)])}for(const c of[A,C]){c.beginPath();[...top,...bot.reverse()].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));if(c===A){c.fillStyle='#fff';c.fill()}else{c.fillStyle=g(168);c.fillRect(516,262,508,182);for(let i=0;i<70;i++){const x=516+i*7.4;for(const d of[-1,1]){c.strokeStyle=g(i%2?150:186);c.lineWidth=2.4;c.beginPath();c.moveTo(x,352);c.quadraticCurveTo(x+22,352+d*40,x+34,352+d*92);c.stroke()}}c.strokeStyle=g(235);c.lineWidth=7;c.beginPath();c.moveTo(516,352);c.lineTo(1010,352);c.stroke()}}}
C.fillStyle=g(196);C.fillRect(512,456,512,56);A.fillStyle='#fff';A.fillRect(512,456,512,56);
const a=C.getImageData(0,0,W,H),m=A.getImageData(0,0,W,H).data,d=new Uint8Array(W*H*4);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=(y*W+x)*4,o=((H-1-y)*W+x)*4;d[o]=a.data[i];d[o+1]=a.data[i+1];d[o+2]=a.data[i+2];d[o+3]=m[i]}
const map=new T.DataTexture(d,W,H,T.RGBAFormat);map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;map.generateMipmaps=true;map.anisotropy=4;map.needsUpdate=true;
const UV={rumpun:[.004,.004,.492,.992],pelepah:[.508,.51,.488,.48],pisang:[.508,.142,.488,.34],polos:[.75,.05]};
// k: wind strength
const daun=(k=.006,o={})=>{const x=BH.mk({key:'daun'+k+(o.side||0),side:o.side??T.FrontSide,map,lift:1.75,soft:.62,edge:.16,rimK:.10,term:'#0a1c02',shade:'#e4f0ff',noflip:1,tembus:o.tembus??.5,
 vpars:'attribute vec2 aO;uniform float uT;',vpos:`#include <begin_vertex>
 float gA=0.;float gS=1.;
 #ifdef USE_INSTANCING
 {vec2 q=vec2(instanceMatrix[3].x,instanceMatrix[3].z);float g=sin(uT*1.5+q.x*.16+q.y*.11)*.6+sin(uT*2.9+q.x*.5+position.y)*.25;float h=max(position.y,0.);transformed.xz+=vec2(1.,.5)*g*h*h*${k.toFixed(4)};gA=sin(uT*2.3+position.x*3.1+position.z*2.3+q.x)*.11;gS=length(instanceMatrix[0].xyz);}
 #endif`,vproj:'mvPosition.xy+=mat2(cos(gA),sin(gA),-sin(gA),cos(gA))*aO*gS;mvPosition.z+=length(aO)*gS*.35;gl_Position=projectionMatrix*mvPosition;',
 fcolor:'{float q=diffuseColor.a;diffuseColor.a=clamp((q-.44)/max(fwidth(q),.0015)+.5,0.,1.);if(diffuseColor.a<.04)discard;diffuseColor.rgb*=1.38;}'});x.alphaToCoverage=true;x.defines={...x.defines,RINGAN:1};return x};
return{map,UV,daun}};
