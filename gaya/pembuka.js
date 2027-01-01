// The opening: down from the clouds, past giant letters standing over the village, to Damar on the road.
window.PEMBUKA=async({T,V,sc,BH,TK,CH,U,ss,lerp,W,H,mutu})=>{const{sin,cos,PI,min,max,exp,abs,hypot}=Math,E5=x=>1-Math.pow(1-min(1,max(0,x)),4),io=x=>{x=min(1,max(0,x));return x*x*x*(x*(6*x-15)+10)};
const{G,D,X}=await TK.buka('huruf'),grup=new T.Group,tall=W<H,S=tall?13.4:17.5,L=tall?['WELCOME','TO MY','PORTFOLIO']:['WELCOME TO','MY PORTFOLIO'],C=V(0,tall?50:47,-6),jr=.80,TP={"C":[0.024,0.324],"E":[0.03,0.28],"F":[0.03,0.281],"I":[0.03,0.135],"L":[0.03,0.271],"M":[0.03,0.52],"O":[0.024,0.324],"P":[0.03,0.317],"R":[0.03,0.323],"T":[-0.003,0.288],"W":[0.01,0.552],"Y":[-0.001,0.307]},jarak=.082,wd=c=>c===' '?.15:TP[c][1]-TP[c][0]+jarak,lebar=max(...L.map(b=>[...b].reduce((w,c)=>w+wd(c),0))),list=[];
// forged steel: brushed plate faces, bolted panel seams, one burnt-orange inlay, ink-dark sides
// after dark the inlay is a warm tube of light and the bolts are bulbs; they come on letter by letter
const uK={value:-9},uN={value:-99};const m=BH.mk({key:'huruf',vc:false,rl:1,lift:1.55,soft:.42,edge:-.02,rimK:.20,term:'#101a34',shade:'#e6edff',uniforms:{tS:{value:X.sdfN},uKil:uK,uNy:uN,uMl:U.glow},vpars:'attribute vec4 aE;varying vec2 vF;varying vec3 vR;varying float vWx;',vpos:'#include <begin_vertex>\nvF=vec2(aE.x,floor(aE.y*255.+.5));vR=position;vWx=(modelMatrix*vec4(position,1.)).x+(modelMatrix*vec4(position,1.)).y*.45;',
 fpars:`varying vec2 vF;varying vec3 vR;varying float vWx;uniform sampler2D tS;uniform float uKil,uNy,uMl;${TK.NOI+TK.MIR}
 float sdf(vec2 p){vec2 u=clamp((p+.06)/.64,.004,.996);float r=floor(vF.y/4.+.01),k=vF.y-r*4.;return texture2D(tS,vec2((k+u.x)/4.,1.-(r+1.-u.y)/3.)).g*.11;}
 // x height, y groove or seam, z bolt, w distance to the edge
 vec4 ukir(vec2 p){float d=sdf(p);float il=smoothstep(.0150,.0166,d)*(1.-smoothstep(.0195,.0211,d));float ys=abs(p.y-.215)<abs(p.y-.585)?.215:.585,y=abs(p.y-ys);float sm=(1.-smoothstep(.0016,.0032,y))*step(.0195,d);
  vec2 c=vec2((floor(p.x/.062)+.5)*.062,ys+sign(p.y-ys)*.026);float l=length(p-c),bt=(1.-smoothstep(.0080,.0092,l))*step(.034,sdf(c));il=max(il,sm);
  return vec4(-.0034*il+.0046*bt*(1.-.5*smoothstep(.0,.009,l)),il,bt,d);}
 vec4 uk=vec4(0.);float sis=0.;`,
 fcolor:`{float F=smoothstep(.35,.65,vF.x);float px=max(length(fwidth(vR.xy)),1e-5);sis=F;uk=ukir(vR.xy);float far=smoothstep(.008,.024,px);
 float n1=nn(vR.xy*vec2(5.,210.)),n2=nn(vR.xy*vec2(2.2,3.1)+vF.y*3.),n3=nn(vR.xy*46.);
 float sap=fract((vR.x*.55+vR.y)*.62+vF.y*.17);vec3 bj=mix(vec3(.40,.46,.55),vec3(.78,.84,.92),smoothstep(.0,.5,sap)*smoothstep(1.,.5,sap)*.75+n2*.30);bj*=.92+.16*n1*(1.-far);bj*=mix(1.,.90,smoothstep(.62,.80,n3)*(1.-far));
 vec3 or=vec3(1.0,.235,.035);bj*=.74;vec3 k=mix(vec3(1.02,1.06,1.12),bj,smoothstep(.0150-px*.4,.0170+px*.4,uk.w));k=mix(k,vec3(.05,.065,.11),uk.y*mix(.92,.55,far));k=mix(k,vec3(.90,.94,1.),uk.z*.8*(1.-far*.5));
 k*=mix(.80,1.,smoothstep(.0,.010,uk.w));
 float az=abs(vR.z);float gr=smoothstep(.020,.024,abs(vR.z-.030));vec3 s=mix(vec3(.030,.042,.078),vec3(.060,.080,.135),nn(vec2((vR.x+vR.y)*5.,vR.z*70.)));s=mix(or*.95,s,gr);float ch=smoothstep(.114,.119,vR.z);s=mix(s,vec3(1.02,1.06,1.12),ch);
 diffuseColor.rgb=mix(s,k,F)*mix(.76,1.,smoothstep(-.06,.42,vR.y));wG=mix(ch,.62*(1.-uk.y),F);float kl=(vWx-uKil)/3.2;diffuseColor.rgb*=1.+.55*exp(-kl*kl)*(.55+wG);}`,
 nyala:`{float on=smoothstep(.5,1.,uMl)*smoothstep(0.,5.,uNy-vWx);if(on>0.){vec3 c=vec3(0.);if(sis>.5){float d=uk.w,u=abs(d-.018);c+=vec3(1.,.50,.13)*1.9*(1.-smoothstep(.0016,.0040,u))+vec3(1.,.93,.74)*1.5*(1.-smoothstep(.0,.0022,u));c+=vec3(1.,.34,.05)*(.60*exp(-u*95.)+.20*exp(-u*22.));c+=vec3(1.,.80,.46)*uk.z*1.7;c+=diffuseColor.rgb*vec3(1.,.42,.10)*.16;}else c+=vec3(1.,.42,.10)*1.15*(1.-smoothstep(.016,.024,abs(vR.z-.030)));outgoingLight=outgoingLight*mix(1.,sis>.5?.34:.62,on)+c*on;}}`,
 ntanah:`{float px=length(fwidth(vR.xy)),dk=smoothstep(.018,.004,px);if(sis>.5){float e=.0016;float hx=ukir(vR.xy+vec2(e,0.)).x-uk.x,hy=ukir(vR.xy+vec2(0.,e)).x-uk.x;vec2 g=vec2(hx,hy)/e;g+=(vec2(nn(vR.xy*vec2(6.,190.)),nn(vR.xy*vec2(6.,190.)+7.))-.5)*vec2(.03,.16)*dk;g+=(vec2(nn(vR.xy*3.),nn(vR.xy*3.+9.))-.5)*.10;normal=mir(vViewPosition,normal,-g*mix(.35,1.,dk),vR.xy);}else{float az=vR.z;vec3 zv=normalize((viewMatrix*vec4(0.,.2955,.9553,0.)).xyz);float w=az-.030;float r=(smoothstep(.016,.020,abs(w))-smoothstep(.024,.028,abs(w)))*sign(w)*.7;normal=normalize(normal+zv*r*mix(.4,1.,dk));}
 rK=mix(.52,.30+.14*nn(vR.xy*vec2(9.,120.)),wG);}`});
L.forEach((b,i)=>{let w=0;for(const c of b)w+=wd(c);let x=-w/2;for(const c of b){if(c!==' '){const o=new T.Mesh(G['H'+c],m),p=new T.Group;o.scale.setScalar(S);p.position.set((x-TP[c][0])*S,((L.length-1)/2-i)*jr*S-.285*S,0);o.castShadow=o.receiveShadow=true;p.add(o);grup.add(p);list.push({o,p,y:p.position.y,k:list.length,x:x*S})}x+=wd(c)}});
grup.position.copy(C);grup.rotation.x=-.30;sc.add(grup);
// clouds to fall through: soft puffs in clusters
const cv=document.createElement('canvas');cv.width=cv.height=256;{const c=cv.getContext('2d');let s=9;const R=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<70;i++){const a=R()*6.28,q=R()**.7*70,x=128+cos(a)*q*1.2,y=134+sin(a)*q*.62,r=22+R()*32,g=c.createRadialGradient(x,y,0,x,y,r);const u=min(1,max(0,(y-96)/80)),k=[255-50*u,252-32*u,246-2*u].map(Math.round).join();g.addColorStop(0,`rgba(${k},.24)`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.fillRect(0,0,256,256)}}
const ct=new T.CanvasTexture(cv),aw=[];ct.colorSpace=T.SRGBColorSpace;{let s=31;const R=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<(tall?22:34);i++){const o=new T.Sprite(new T.SpriteMaterial({map:ct,transparent:true,depthWrite:false,fog:false,opacity:.9,rotation:R()*.6-.3}));const lap=i<14;// first a bank right under the camera, then loose ones around the words
 const a=R()*6.28,q=R()*46,sd=R()<.5?-1:1;if(lap)o.position.set(C.x+cos(a)*q*1.25,128+R()*26,C.z+26+sin(a)*q);else o.position.set(C.x+sd*(26+R()*150),34+R()*34,C.z-60-R()*70);const uk=lap?44+R()*46:46+R()*52;o.scale.set(uk,uk*(lap?.55:.42),1);o.renderOrder=lap?30:4;o.userData={x:o.position.x,v:.6+R()*1.2,o:lap?.9:.80,lap};sc.add(o);CH.hide.push(o);aw.push(o)}}
const P0=V(C.x-10,176,C.z+44),D1=tall?(lebar*S)/.86/(2*Math.tan(28*PI/180)*W/H):(lebar*S)/.80/(2*Math.tan(21*PI/180)*min(W/H,2.1)),pos=V(),tgt=V(),a=V(),b=V(),q=V();
const LAMA=9.6;let t=0,aktif=1;
// kc, kt: where the camera of the front page is right now
const kamera=(d,kc,kt)=>{t+=d;const u1=io(t/4.0),e=lerp(1.38,tall?.36:.29,u1),az=lerp(-.55,.16,io(t/6.6)),r=lerp(150,D1,u1)-ss(3.6,6.2,t)*D1*.05;
 pos.set(C.x+sin(az)*cos(e)*r,C.y+sin(e)*r,C.z+cos(az)*cos(e)*r);tgt.copy(C);tgt.y+=lerp(0,S*(tall?.05:.30),u1);
 const u2=io((t-5.9)/3.5);if(u2>0){// one long dive: a curve that dips to tree height before it meets him
  a.copy(pos);b.set(lerp(pos.x,kc.x,.62),20,lerp(pos.z,kc.z,.62));const w=1-u2;pos.set(a.x*w*w+2*b.x*w*u2+kc.x*u2*u2,a.y*w*w+2*b.y*w*u2+kc.y*u2*u2,a.z*w*w+2*b.z*w*u2+kc.z*u2*u2);tgt.lerp(kt,io((t-5.7)/2.4))}
 for(const l of list){const h=E5((t-1.15-l.k*.075)/1.5),z=t*.8+l.k*.55;l.p.position.y=l.y+(1-h)*-34+sin(z)*.10*h;l.p.rotation.x=(1-h)*-1.9;l.p.position.z=(1-h)*20;l.p.visible=h>0}
 uK.value=C.x+lerp(-80,120,ss(2.9,5.5,t));uN.value=C.x+lerp(-60,90,ss(1.9,3.7,t));const ml=ss(.3,1,U.glow.value);
 for(const o of aw){o.position.x=o.userData.x+t*o.userData.v*2;const dd=o.position.distanceTo(pos);o.material.opacity=o.userData.o*ss(6,34,dd)*(1-(o.userData.lap?ss(2.0,3.1,t):ss(6.6,8.0,t)));o.visible=o.material.opacity>.01;o.material.color.setRGB(lerp(1,.13,ml),lerp(1,.20,ml),lerp(1,.46,ml))}
 if(t>=LAMA)tutup();return{pos,tgt,u2,tinggi:pos.y,fov:lerp(tall?56:42,tall?56:50,sin(PI*u2))}};
const tutup=()=>{if(!aktif)return;aktif=0;sc.remove(grup);for(const o of aw){sc.remove(o);o.material.dispose();CH.hide.splice(CH.hide.indexOf(o),1)}X.sdfN.dispose();for(const k in G)G[k].dispose();m.dispose();ct.dispose()};
return{kamera,tutup,get aktif(){return!!aktif},get t(){return t},set t(v){t=v},grup}};
