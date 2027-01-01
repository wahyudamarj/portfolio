// What Mango does all day in the village: walks along, runs ahead to the next building and looks back, sits, washes, stretches, hops when you hop, stays out of the water.
// The body and the gaits are in kucing.js; this file only decides where to go and what to do there.
window.MANGO=async({T,BH,LK,PD,me,cam,sc,U,sun,hemi,SMALL,CALM,orang,kata,bunyi,debu,pandu,keadaan,tempat,P,sembunyi})=>{const{sin,cos,abs,min,max,hypot,PI,exp,atan2,random,floor}=Math,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),cl=(x,a=0,b=1)=>min(b,max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const KU=KUCING(T),{GL}=KU;
// fur in the village's own light: soft sun, lamps, sky, and a warm edge when the sun stands behind him
const bahan=(u,i)=>{const m=BH.mk({key:'kucing'+i,vc:false,lift:1.75,term:'#3c1405',shade:'#fff0e2',rimK:.30,soft:.42,edge:-.05,bias:i?'.0016':'.0011',uniforms:u,vpars:GL.vp,vpos:GL.vo,fpars:GL.fp,fcolor:`float kA=1.;{float h=.5;if(vK>0.){if(vM0.x<.02)discard;vec2 q=helaiK(vR0,vN0,vK);kA=q.x;h=q.y;if(kA<.05)discard;}vec3 k=gelapK(warnaK(vR0),vK,h);k=pow(max(k,vec3(0.)),vec3(1.12));float tg=S_(.1,.9,vM0.w);k=mix(k,vec3(.66,.27,.19)*(.5+.5*vK),tg*.65);diffuseColor.rgb=k;diffuseColor.a=kA;}`,nyala:`{float tp=pow(f,2.)*(.30+.70*vK),bk=pow(max(dot(-V,directionalLights[0].direction)*.5+.5,0.),3.);outgoingLight+=directionalLights[0].color*(.07+.62*bk)*tp*mix(diffuseColor.rgb,vec3(1.,.84,.6),.35)*.42;}`});m.defines=i?{HELAI:1}:{};m.transparent=!!i;return m};
const NL=SMALL?8:14,tanahK=(x,z,y)=>max(LK.tanah(x,z),PD.pijak(x,z,(y??0)+.24,.03));
const K=await KU.buat({bahan,tanah:tanahK,skala:1.22,lapis:NL,warna:'jingga'}),p=K.p,S=K.S;sc.add(K.root);K.ms[0].userData.rg=1;K.ms[0].userData.halus=0;sembunyi?.(K.ms[1]);
const ak=K.ms[1].geometry.attributes.aK;let nl=NL;const lapis=n=>{if(n===nl)return;nl=n;for(let i=0;i<n;i++)ak.array[i]=(i+1)/n;ak.needsUpdate=true;K.ms[1].geometry.instanceCount=n};
const B={m:'ikut',t:0,s:random()<.5?1:-1,diam:0,macet:0,akt:null,at:0,an:3,antar:0,nA:0,lari:0,kenal:0,mm:0,jt:0,n:0,hilang:1,tl:0},air=(x,z)=>LK.tanah(x,z)<-.30,R=(a,b)=>a+random()*(b-a);
const bebas=(x,z,y)=>{if(LK.bebas&&air(x,z))return false;const q=PD.dorong(x,z,.15,y+.20,y+.46);if(q&&hypot(q[0],q[1])>.01)return false;for(const[a,b,s]of LK.dekatHit(x,z))if(hypot(x-a,z-b)<s*.8+.14)return false;return true};
const lepas=()=>{let t=0;for(let n=0;n<3;n++){let k=0;const q=PD.dorong(p.x,p.z,.14,p.y+.20,p.y+.46);if(q){p.x+=q[0];p.z+=q[1];k+=hypot(q[0],q[1])}for(const[a,b,s]of LK.dekatHit(p.x,p.z)){const dx=p.x-a,dz=p.z-b,l=hypot(dx,dz)||1e-4,o=s*.8+.14-l;if(o>0){p.x+=dx/l*o;p.z+=dz/l*o;k+=o}}t+=k;if(k<.002)break}return t};
const tampak=()=>{const v=V(p.x,p.y+.2,p.z).project(cam);return v.z<1&&abs(v.x)<1.08&&abs(v.y)<1.08};
// come back from somewhere out of sight
const muncul=(a,r=2.2)=>{for(let k=0;k<18;k++){const q=(a??(me.h+PI))+(k%2?1:-1)*k*.17,x=me.x+sin(q)*r,z=me.z+cos(q)*r,y=max(LK.tanah(x,z),PD.pijak(x,z,me.y+.5,.03));if(abs(y-me.y)<.7&&bebas(x,z,y)){K.pijak(x,y,z,atan2(me.x-x,me.z-z));K.pose('berdiri');B.m='ikut';B.akt=null;B.diam=0;B.macet=0;B.hilang=0;return true}}return false};
const jalan=(d,x,z,laju,henti=.12)=>{let dx=x-p.x,dz=z-p.z;const l=hypot(dx,dz)||1e-4;if(l<henti){K.arah(d,0,0,0);return l}dx/=l;dz/=l;const hind=(ox,oz,r)=>{const a=p.x-ox,b=p.z-oz,q=hypot(a,b)||1e-3;if(q>r)return;const f=-(a*dx+b*dz)/q,w=(r-q)/r;if(f<-.2)return;const s=(-b*dx+a*dz)>0?1:-1;dx+=(a/q*.9+s*b/q*-.9)*w*1.6;dz+=(b/q*.9+s*a/q*.9)*w*1.6};hind(me.x,me.z,.80);for(const o of orang(p.x,p.z))hind(o.x,o.z,.72);const x0=p.x,z0=p.z;K.arah(d,dx,dz,min(laju,l*3.4+.25));
 if(air(p.x,p.z)){p.x=x0;p.z=z0;p.v*=.2;B.macet+=d*2}const q=lepas(),m=hypot(p.x-x0,p.z-z0);if(q>.004)p.v*=.86;if(laju>.4&&p.v<.35||q>.01&&m<laju*d*.35)B.macet+=d;else B.macet=max(0,B.macet-d*2);
 if(B.macet>.45&&!S.lom){B.macet=0;
  // something in the way: over it or onto it
  for(const r of[.5,.8,1.15,1.5]){const a=p.x+dx*r,b=p.z+dz*r,y=max(LK.tanah(a,b),PD.pijak(a,b,p.y+1.02,.03));if(y-p.y>.95||y-p.y<-1.6||!bebas(a,b,y)||air(a,b))continue;if(y-p.y>.12||r>.7){K.lompatKe(a,y,b,{ancang:.30,tinggi:y-p.y>.12?undefined:.55});return l}}
  B.buntu=(B.buntu||0)+1;const s=random()<.5?1:-1;p.h+=s*1.2;if(B.buntu>3&&!tampak()){B.buntu=0;muncul()}}return l};
const hadap=(d,x,z)=>{const b=K.beda(p.h,atan2(x-p.x,z-p.z));if(abs(b)>.35||B.pt){B.pt=abs(b)>.08;K.arah(d,sin(p.h+cl(b,-1.3,1.3)),cos(p.h+cl(b,-1.3,1.3)),.025);p.v*=.8}else K.arah(d,0,0,0);return abs(b)};
const meong=(n=1)=>{bunyi(560,820,.10,.035,'triangle');setTimeout(()=>bunyi(840,n>1?600:470,.20,.030,'triangle'),90)},atasKepala=()=>V(p.x,p.y+.62,p.z),bilang=s=>kata(s,atasKepala);
const nA=()=>{const{tj,L}=pandu();return tj>=0&&L.length>5?{i:tj,L}:null};
const mulaiAntar=k=>{const a=nA();if(!a)return false;B.m='antar';B.t=0;B.ak=0;B.tj=a.i;B.tunggu=0;const q=a.L[min(a.L.length-1,4)];B.g=[q[0]+R(-.5,.5),q[1]+R(-.5,.5)];if(!bebas(B.g[0],B.g[1],LK.tanah(...B.g)))B.g=q;B.nA++;if(k)bilang(k);return true};
/* ----- things to do while you stand still ----- */
const mv=V();const AKT={
 duduk:{t:[4,8],f(d,u){K.pose('duduk');const l=sin(u*.7+B.n)*.5;if(u%4.2<2.1)K.tatap(me.x,me.y+1.5,me.z);else K.lihat(l,.05+.1*sin(u*.9))}},
 jilat:{t:[4.5,7],f(d,u,T_){K.pose('jilat');K.jilat(u,T_,B.n%2)},akhir(){K.cakar(B.n%2,mv,0,0)}},
 regang:{t:[2.6,3],f(d,u,T_){K.pose(u<T_-.7?'regang':'berdiri');S.mulut=ss(.5,.9,u)*(1-ss(1.5,1.9,u));S.ngantuk=S.mulut*1.2;K.lihat(0,.35*S.mulut)},akhir(){S.mulut=0;S.ngantuk=0}},
 rebah:{t:[8,14],f(d,u){K.pose('rebah');S.ngantuk=ss(2,5,u)*.8;K.lihat(.15*sin(u*.3),-.1)},akhir(){S.ngantuk=0}},
 tangkap:{t:[1.9,1.9],f(d,u){if(u<.8){K.pose('dekam');K.lihat(.3*sin(u*5),.7)}else if(!B.k1){B.k1=1;K.pose('berdiri');K.lompatKe(p.x+sin(p.h)*.28,tanahK(p.x+sin(p.h)*.28,p.z+cos(p.h)*.28,p.y),p.z+cos(p.h)*.28,{ancang:.16,tinggi:.55})}else K.lihat(0,.3)},akhir(){B.k1=0}}};
const pilih=()=>{const r=random(),k=B.n===0?'duduk':r<.30?'jilat':r<.48?'regang':r<.62?'tangkap':r<.76?'rebah':'duduk';B.n++;B.akt=k;B.at=0;B.aT=R(...AKT[k].t)},henti=()=>{if(B.akt){AKT[B.akt].akhir?.();B.akt=null}K.pose('berdiri')};
const warna=V();
const upd=(d,t)=>{const{mode,at,goal,langit,intro,peta}=keadaan();if(langit||peta){K.root.visible=false;B.hilang=1;return}
 const jauh=hypot(p.x-me.x,p.z-me.z),dc=hypot(p.x-cam.position.x,p.y-cam.position.y,p.z-cam.position.z);
 if(B.hilang||jauh>26||jauh>15&&!tampak()){if(!muncul(intro?me.h+.9:me.h+PI*.75,intro?1.5:2.4)){K.root.visible=false;B.hilang=1;return}}K.root.visible=true;
 lapis(max(2,Math.round(NL*(dc<3?1:dc<5?.72:dc<9?.45:dc<16?.28:.15))));
 B.t+=d;const diam=me.v<.35;B.diam=diam?B.diam+d:0;
 if(S.lom){if(S.lom.f===1&&S.lom.t<.02)bunyi(260,420,.07,.012)}
 else{const kena=jauh<.44;if(kena&&me.v>1.1){// underfoot: one quick hop aside
   const a=me.h+(K.beda(me.h,atan2(p.x-me.x,p.z-me.z))>0?1.2:-1.2);for(const r of[.95,.7,.5]){const x=p.x+sin(a)*r,z=p.z+cos(a)*r,y=tanahK(x,z,p.y+.3);if(bebas(x,z,y)&&!air(x,z)){henti();K.lompatKe(x,y,z,{ancang:.05,goyang:0,tinggi:.26});if(t-B.jt>3){B.jt=t;meong()}B.m='ikut';break}}}
  if(!S.lom){
  if(B.m==='antar'){const a=nA();if(!a||a.i!==B.tj||at>=0||goal!==null||jauh>17){B.m='ikut';henti()}else if(!B.ak){const l=jalan(d,B.g[0],B.g[1],3.4,.2);if(l<.25||B.t>7){B.ak=1;B.t=0}}else{B.tunggu+=d;if(hadap(d,me.x,me.z)<.4)K.pose(B.tunggu>1.2?'duduk':'berdiri');K.tatap(me.x,me.y+1.3,me.z);if(B.tunggu>2.2&&!B.pg){B.pg=1;K.S.eLv+=8;if(jauh>4)meong()}if(jauh<2.7){B.pg=0;henti();const q=a.L[min(a.L.length-1,4)];if(a.L.length>7&&B.ak<4){B.ak=0;const n=B.nA;mulaiAntar();B.nA=n}else B.m='ikut'}else if(B.tunggu>13){B.pg=0;B.m='ikut';henti()}}}
  else if(at>=0&&me.v<1.2){// at a building: sit by the way in and look from the door to you and back
   if(B.m!=='pintu'||B.pi!==at){B.m='pintu';B.pi=at;B.t=0;henti();const q=tempat(at),g=P[at],l=hypot(g.x-q[0],g.z-q[1])||1,x=q[0]+(g.x-q[0])/l*1.3,z=q[1]+(g.z-q[1])/l*1.3,o=B.s*.9,X=x+(g.z-q[1])/l*o,Z=z-(g.x-q[0])/l*o;B.g=bebas(X,Z,tanahK(X,Z,me.y+.4))?[X,Z]:[q[0]+(g.z-q[1])/l*o,q[1]-(g.x-q[0])/l*o]}
   if(!B.sampai){const l=jalan(d,...B.g,2.4,.2);if(l<.25||B.t>5)B.sampai=1}else{hadap(d,me.x,me.z);K.pose('duduk');if(t%7<2.4)K.tatap(P[at].x,1.6,P[at].z);else K.tatap(me.x,me.y+1.5,me.z)}}
  else{if(B.m==='pintu'){henti();B.m='ikut'}B.sampai=0;
   if(!diam||jauh>3.4||B.diam<.9){if(B.akt||S.mode!=='berdiri')henti();B.sp=null;B.n=0;
    const f=[sin(me.h),cos(me.h)],a=1.25+min(me.v,6.4)*.34,o=1.02*B.s;let x=me.x+f[0]*a+f[1]*o,z=me.z+f[1]*a-f[0]*o;if(me.dalam>.05&&air(x,z)){x=p.x;z=p.z}const l=hypot(x-p.x,z-p.z);if(l>1.6&&me.v>.5){const s=(p.x-me.x)*f[1]-(p.z-me.z)*f[0]>0?1:-1;if(s!==B.s&&(B.gs=(B.gs||0)+d)>.8){B.s=s;B.gs=0}}
    const v=me.v<.35?(l>.5?min(3,.7+l*1.1):0):cl(me.v+(l-.25)*2.1,.0,7.6);if(l>.3||me.v>.35)jalan(d,x,z,v,.16);else hadap(d,me.x,me.z);if(p.v<1)K.tatap(me.x,me.y+1.5,me.z);else K.lihat(0,0);B.lari+=me.v>.5?d:0;
    if(!B.kenal&&mode==='ride'&&!intro&&jauh<2.6&&B.lari>1.2&&diam){B.kenal=1;meong(2);bilang('Mrrp! I’m Mango. I know the way.')}}
   else{// you stand still: find a spot in view, sit, and pass the time
    if(!B.sp){const a=cam.rotation?atan2(me.x-cam.position.x,me.z-cam.position.z):me.h;B.sp=null;for(const q of[.50,-.50,.80,-.80,1.3,-1.3,2.4]){const s=q*B.s,x=me.x+sin(a+s)*2.15,z=me.z+cos(a+s)*2.15,y=tanahK(x,z,me.y+.3);if(abs(y-me.y)<.5&&bebas(x,z,y)&&!air(x,z)){B.sp=[x,z];break}}B.sp||=[p.x,p.z];B.t=0;B.dtg=0}
    if(!B.dtg){const l=jalan(d,...B.sp,1.05,.15);K.tatap(me.x,me.y+1.4,me.z);if(l<.18||B.t>4)B.dtg=1}
    else{const h=hadap(d,(me.x*2+cam.position.x)/3,(me.z*2+cam.position.z)/3);if(h<.45){if(!B.akt){if(!B.kenal&&mode==='ride'&&!intro){B.kenal=1;meong(2);bilang('Mrrp! I’m Mango. I know the way.')}pilih()}const A=AKT[B.akt];B.at+=d;A.f(d,B.at,B.aT);if(B.at>=B.aT&&!S.lom){A.akhir?.();B.akt=null;if(mode==='ride'&&!intro&&goal===null&&B.diam>9&&B.nA<7&&nA()&&random()<.7)henti(),mulaiAntar(B.nA<2?`Mrrp? Next stop: ${P[pandu().tj].nav}.`:null)}}}}}}}
 if(!S.lom){const g=tanahK(p.x,p.z,p.y);if(g<p.y-.34){const x=p.x+sin(p.h)*.34,z=p.z+cos(p.h)*.34,y=tanahK(x,z,p.y);if(bebas(x,z,y)&&!air(x,z))K.lompatKe(x,y,z,{ancang:.10,goyang:0});else p.y=lerp(p.y,g,1-exp(-d*9))}else p.y=lerp(p.y,g,1-exp(-d*20))}
 K.upd(d,t);
 // eyes answer to the same sun and sky; at night they catch the light
 const sk=sun.intensity/PI,hk=hemi.intensity/PI;K.uM.uTe.value.set(hemi.color.r,hemi.color.g,hemi.color.b).multiplyScalar(hk*.80).addScalar(.02);K.uM.uLk.value.set(sun.color.r,sun.color.g,sun.color.b).multiplyScalar(sk*.55).addScalar(U.glow.value*.10);K.uM.uPu.value=lerp(K.uM.uPu.value,cl(.15+U.glow.value*.75+(S.lom?.3:0)),1-exp(-d*4));if(K.uM.uKm)K.uM.uKm.value=ss(.5,1,U.glow.value)};
S.darat=k=>{bunyi(150,70,.05,.018);debu?.(p.x,p.y+.02,p.z,2)};
// you jump, he jumps, a moment later
const lompat=()=>{if(S.lom||!K.root.visible||hypot(p.x-me.x,p.z-me.z)>6)return;setTimeout(()=>{if(S.lom)return;const v=me.v>1?me.v*.5:.0,x=p.x+me.vx*.5,z=p.z+me.vz*.5,y=tanahK(x,z,p.y+.3);if(v&&(!bebas(x,z,y)||air(x,z)||abs(y-p.y)>.6))return;if(B.akt)henti();K.lompatKe(v?x:p.x,v?y:p.y,v?z:p.z,{ancang:v?.10:.20,goyang:v?0:1,tinggi:v?.42:.62})},110)};
let kl=0;const ketuk=ray=>{if(!K.root.visible)return false;const c=V(p.x,p.y+.24,p.z),j=ray.distanceToPoint(c),l=c.distanceTo(ray.origin);if(l>24||j>.26+l*.016)return false;meong();S.eLv+=9;S.eRv-=8;const a=nA(),n=kl++;if(a&&n%3===1){henti();mulaiAntar(`Next stop: ${P[a.i].nav}. Follow me.`)}else bilang(!B.kenal?'Mrrp! I’m Mango. I know the way.':!a&&pandu().tj<0?'You have seen everything. I’m impressed.':['Prrrrr.','I have napped in every building here.','Jump. I’ll jump too.'][floor(n/1)%3]);B.kenal=1;return true};
K.pijak(me.x+1,LK.tanah(me.x+1,me.z),me.z,0);
return{K,B,upd,lompat,ketuk,muncul,tanahK,pulang:i=>{B.hilang=0;muncul(me.h+.8,1.5);B.diam=0}}};
