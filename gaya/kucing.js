// Mango, the village cat. Modelled in Blender (blender/m_kucing.py), moved entirely by this file: no recorded clips.
// Feet are planted in the world and only leave it to take a step, so they can't slide. Everything else follows from the feet:
// walk, trot and gallop are one table of timings, hips and shoulders turn against each other, and tail, ears and head arrive late.
// KUCING(T).buat({bahan}) -> {root, p, arah(), lompatKe(), pose(), lihat(), upd()}
window.KUCING=T=>{const{sin,cos,abs,min,max,hypot,PI,exp,atan2,acos,asin,sqrt,floor,sign,random}=Math,TAU=PI*2,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion,cl=(x,a=0,b=1)=>min(b,max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},beda=(a,b)=>{let d=(b-a+PI)%TAU;if(d<0)d+=TAU;return d-PI};
/* ---------- fur: the same words for every light (the village and the one-page building each have their own) ---------- */
const GL={
 vp:`attribute vec4 aD,aM;
#ifdef HELAI
attribute float aK;
#endif
uniform vec4 uBu;varying vec3 vR0,vN0;varying vec4 vM0;varying float vK;`,
 // uBu: time, ruffle, breath, length. Hair leaves the skin straight, then lies down along the comb
 vo:`vec3 transformed=position;vR0=position;vN0=normal.xyz;vM0=aM;
#ifdef HELAI
vK=aK;
#else
vK=0.;
#endif
{float L=aM.x*.03*uBu.w,k=vK;vec3 c=aD.xyz;transformed+=normal.xyz*uBu.z*.0035*smoothstep(.06,.0,abs(position.z+.03))*smoothstep(.27,.20,position.y)*step(.14,position.y);
 float g=sin(uBu.x*3.1+position.z*41.+position.y*23.)*.5+sin(uBu.x*5.3-position.z*67.+position.x*50.)*.3;transformed+=(normal.xyz*k*(1.-.38*k)+c*(k*.12+k*k*(.72+.22*g*uBu.y)))*L;}`,
 fp:`varying vec3 vR0,vN0;varying vec4 vM0;varying float vK;uniform vec3 uWa,uWb,uWc;uniform vec2 uWp;
float kh(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}vec3 kh3(vec3 p){return vec3(kh(p),kh(p+17.3),kh(p+41.7));}
float kn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(kh(i),kh(i+vec3(1,0,0)),f.x),mix(kh(i+vec3(0,1,0)),kh(i+vec3(1,1,0)),f.x),f.y),mix(mix(kh(i+vec3(0,0,1)),kh(i+vec3(1,0,1)),f.x),mix(kh(i+vec3(0,1,1)),kh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float S_(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}
// ginger with darker bands; muzzle, chest, belly, socks and the tip of the tail are cream
vec3 warnaK(vec3 p){float ax=abs(p.x),n=kn(p*34.),n2=kn(p*90.+7.),hd=S_(.272,.296,p.y)*S_(.155,.180,p.z),tl=S_(-.190,-.204,p.z),lg=S_(.158,.120,p.y)*(1.-tl);
 float b=S_(.10,.80,sin(p.z*158.+n*3.4+ax*22.-p.y*26.))*S_(.172,.220,p.y)*(1.-hd)*(1.-tl);b=max(b,S_(.016,.006,ax+n*.006)*S_(.255,.268,p.y)*(1.-hd)*(1.-tl));b=mix(b,S_(-.1,.6,sin(p.z*128.+n*1.2)),tl);b=max(b,S_(.25,.85,sin(p.y*205.+n*2.6))*lg*S_(.035,.055,p.y));
 float m=S_(.20,.75,cos(p.x*300.+(n-.5)*1.2))*S_(.350,.362,p.y)*S_(.404,.384,p.y);m=max(m,S_(.35,.9,sin(p.y*250.+ax*120.+n*1.5))*S_(.030,.040,ax)*S_(.352,.342,p.y));b=mix(b,m,hd);
 vec3 c=mix(uWa,uWb,b*uWp.x);c*=.90+.20*n2;
 float w=hd*max(S_(.3270,.3165,p.y+.25*max(ax-.018,0.))*S_(.212,.236,p.z)*S_(.040,.028,ax),S_(.0085,.0035,ax-.0045*S_(.335,.322,p.y))*S_(.372,.345,p.y)*S_(.212,.226,p.z));w=max(w,S_(.256,.232,p.y+n*.02)*S_(.096,.122,p.z)*S_(.052,.034,ax)*(1.-hd));w=max(w,S_(.192,.172,p.y+n*.012)*S_(.040,.022,ax)*(1.-tl)*(1.-hd));w=max(w,lg*S_(.052,.040,p.y+n*.012));w=max(w,S_(-.418,-.436,p.z+n*.012));w=max(w,uWp.y*S_(.52,.60,kn(p*13.+3.)));
 c=mix(c,uWc,w);return c;}
// how much of a hair is left at this height; far away the single hairs melt into an even fringe
vec2 helaiK(vec3 p,vec3 n,float k){vec3 N=normalize(n+1e-4),q=p*455.;float fw=length(fwidth(q));vec3 i=floor(q),f=fract(q)-.5,h=kh3(i);vec3 e=f-(h-.5)*.62;e-=N*dot(e,N);float r=mix(.66,.10,pow(k,.85)),a=S_(r,r-.20,length(e))*step(k,.60+.40*h.z);
 vec3 q2=p*150.;vec3 j=floor(q2),g=fract(q2)-.5;vec3 h2=kh3(j+5.);vec3 e2=g-(h2-.5)*.6;e2-=N*dot(e2,N);float rp=S_(mix(.95,.42,k),mix(.60,.10,k),length(e2));a*=mix(1.,rp,.72*k);float rt=pow(1.-k,1.15)*.95*mix(1.,rp,.6*k);return vec2(mix(a,rt,S_(.45,1.35,fw)),mix(h.x,.5,S_(.45,1.35,fw)));}
vec3 gelapK(vec3 c,float k,float h){return c*mix(.42,1.10,S_(0.,.85,k))*(.90+.20*h)*mix(.55,1.,vM0.z);}`};
const WARNA={jingga:{a:'#e8953f',b:'#b4561c',c:'#fff3df',p:[.85,0]},abu:{a:'#8f95a3',b:'#4c5263',c:'#f4f2ee',p:[.8,0]},belacu:{a:'#33302f',b:'#1d1b1d',c:'#fbf4e8',p:[.4,1]}};
/* ---------- the model file ---------- */
let janji=null;const baca=()=>janji||=(async()=>{const m=window.MODEL.kucing,z=Uint8Array.from(atob(m.b),c=>c.charCodeAt(0)),b=await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(),h=m.h,n=h.nv;delete MODEL.kucing;const q=new Uint16Array(b,h.p,n*3),p=new Float32Array(n*3);for(let i=0;i<n*3;i++)p[i]=q[i]/65535*h.s+h.lo[i%3];
 const at={position:new T.BufferAttribute(p,3),normal:new T.BufferAttribute(new Int8Array(b,h.n,n*4),4,true),aD:new T.BufferAttribute(new Int8Array(b,h.d,n*4),4,true),aM:new T.BufferAttribute(new Uint8Array(b,h.m,n*4),4,true),skinIndex:new T.BufferAttribute(new Uint8Array(b,h.bi,n*4),4),skinWeight:new T.BufferAttribute(new Uint8Array(b,h.bw,n*4),4,true)},ix=new T.BufferAttribute(new Uint16Array(b,h.t,h.nt*3),1);return{at,ix,h}})();
/* ---------- eyes, nose, whiskers ---------- */
const mata=(o,hk)=>{const r=.0152,g=new T.SphereGeometry(r,26,18),m=new T.ShaderMaterial({uniforms:{...o,sm:{value:1}},vertexShader:'varying vec3 v;varying float z;void main(){v=normalize(position);vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:`varying vec3 v;varying float z;uniform vec2 uLh;uniform float uKl,uPu,sm,uKm;uniform vec3 uTe,uLk;
 void main(){vec3 d=normalize(v),g=normalize(vec3(sin(uLh.x)*cos(uLh.y),sin(uLh.y),cos(uLh.x)*cos(uLh.y))),x=normalize(cross(vec3(0.,1.,0.),g)),y=cross(g,x);vec2 q=vec2(dot(d,x),dot(d,y));float f=dot(d,g),r=f>0.?length(q):1.;
 float ty=atan(q.y,q.x),fib=.5+.5*sin(ty*41.+sin(ty*9.)*2.);vec3 c=mix(vec3(.62,.52,.07),vec3(.20,.42,.10),smoothstep(.20,.62,r));c*=.72+.45*fib;c*=mix(1.15,.55,smoothstep(.1,.7,q.y));c=mix(c,vec3(.03,.025,.01),smoothstep(.66,.76,r));
 float pw=mix(.10,.44,uPu),pu=length(vec2(q.x/pw,q.y/mix(.56,.50,uPu)));c=mix(vec3(.006),c,smoothstep(.92,1.08,pu));c+=vec3(.50,.85,.30)*uKm*smoothstep(1.15,.35,pu)*.9;
 // lids: an almond, a little higher outside, that closes from above
 float X=d.x*sm,Y=d.y-X*.24;float up=mix(.80-.95*X*X,-.34-.1*X*X,uKl),dn=mix(-.66+.72*X*X,-.46+.3*X*X,uKl);float tp=smoothstep(.015,-.05,min(up-Y,Y-dn)),ga=smoothstep(.16,.02,min(up-Y,Y-dn));c=mix(c,vec3(.02,.012,.010),ga*.85);c*=mix(.45,1.,smoothstep(.0,.35,up-Y));
 vec3 l=uTe*(.55+.45*d.y)+uLk*max(dot(d,normalize(vec3(.35,.6,.7))),0.);vec3 o=c*l*1.25;o+=(uLk*.9+uTe*.5)*(smoothstep(.985,.995,dot(d,normalize(vec3(-.30,.42,.85))))*1.6+smoothstep(.994,.998,dot(d,normalize(vec3(.28,-.24,.93))))*.35);o=mix(o,l*mix(vec3(.030,.016,.012),vec3(.62,.30,.10),smoothstep(-.02,-.22,min(up-Y,Y-dn)))*.6,tp);gl_FragColor=vec4(o,1.);${hk}}`});return[1,-1].map(s=>{const k=m.clone();Object.assign(k.uniforms,o,{sm:{value:s}});const e=new T.Mesh(g,k);e.position.set(s*.0235,.3390,.2385);return e})};
/* ---------- gaits: share of the stride on the ground, when each foot lands (front left, front right, hind left, hind right) ---------- */
const GT=[[0,.68,[.25,.75,0,.5]],[.85,.62,[.25,.75,0,.5]],[1.25,.46,[.5,1,0,.5]],[2.5,.40,[.5,1,0,.5]],[3.3,.30,[.52,.66,0,.11]],[7,.21,[.50,.62,0,.10]]],KK=['FL','FR','HL','HR'];
const PS={berdiri:{},duduk:{hy:.100,hz:-.116,hp:.90,cp:-.12,nk:-.55,kf:-.066,kfx:-.012,kb:.100,kbx:.010,tb:1,ek:-.50,ec:.05,ey:.30},rebah:{hy:.088,hz:-.118,hp:.02,nk:.10,kf:.058,kfx:-.004,kb:.052,kbx:.016,tb:1,ek:-.55,ec:.05,ey:.34},regang:{hy:.232,hp:-.52,cp:.06,nk:.72,kf:.105,ek:.95,ec:-.04,kfx:.004},dekam:{hy:.150,hz:-.140,hp:-.10,nk:-.10,kf:.004,ek:-.15,ec:.02,tl:.25},jilat:{hy:.100,hz:-.116,hp:.84,cp:-.05,nk:-.62,kp:-.50,kf:-.066,kfx:-.012,kb:.100,kbx:.010,tb:1,ek:-.50,ec:.05,ey:.30}},
 P0={hy:.238,hz:-.135,hp:0,sp:0,cp:0,nk:0,kp:0,kf:0,kfx:0,kb:0,kbx:0,tb:0,ek:.80,ec:.07,ey:0,tl:0};
/* ---------- one cat ---------- */
const buat=async(o={})=>{const{at,ix,h}=await baca(),sk=o.skala||1.2,N=h.nama,I=Object.fromEntries(N.map((n,i)=>[n,i])),R=N.map((_,i)=>V(...h.pos[i])),root=new T.Group,L=N.map(n=>{const b=new T.Bone;b.name=n;return b});N.forEach((_,i)=>{const p=h.induk[i];if(p<0){L[i].position.copy(R[i]);root.add(L[i])}else{L[i].position.copy(R[i]).sub(R[p]);L[p].add(L[i])}});root.scale.setScalar(sk);root.updateMatrixWorld(true);
 const SKL=new T.Skeleton(L,R.map(a=>new T.Matrix4().makeTranslation(-a.x,-a.y,-a.z))),w=WARNA[o.warna||'jingga'],u={uBu:{value:new T.Vector4(0,0,0,o.panjang||1)},uWa:{value:new T.Color(w.a)},uWb:{value:new T.Color(w.b)},uWc:{value:new T.Color(w.c)},uWp:{value:new T.Vector2(...w.p)}},uM={uKm:{value:0},uLh:{value:new T.Vector2},uKl:{value:0},uPu:{value:.35},uTe:{value:new T.Vector3(.5,.5,.5)},uLk:{value:new T.Vector3(.8,.8,.8)}},hk=o.akhir||'';
 const g0=new T.BufferGeometry,g1=new T.InstancedBufferGeometry,NL=o.lapis||14;for(const k in at){g0.setAttribute(k,at[k]);g1.setAttribute(k,at[k])}g0.setIndex(ix);g1.setIndex(ix);const ak=new Float32Array(NL);for(let i=0;i<NL;i++)ak[i]=(i+1)/NL;g1.setAttribute('aK',new T.InstancedBufferAttribute(ak,1));g1.instanceCount=NL;
 const ms=[[g0,o.bahan(u,0)],[g1,o.bahan(u,1)]].map(([g,m],i)=>{const s=new T.SkinnedMesh(g,m);s.bind(SKL,new T.Matrix4);s.frustumCulled=false;s.castShadow=!i&&o.bayang!==0;s.receiveShadow=true;s.renderOrder=i?o.urut||2:0;root.add(s);return s});
 const KH=new T.Group;KH.position.copy(R[I.Head]).negate();L[I.Head].add(KH);const mt=mata(uM,hk);KH.add(...mt);
 {const m=new T.ShaderMaterial({uniforms:uM,vertexShader:'varying vec3 n;varying float z;void main(){n=normal;vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:`varying vec3 n;varying float z;uniform vec3 uTe,uLk;void main(){vec3 N=normalize(n);gl_FragColor=vec4(vec3(.72,.25,.20)*(uTe*(.5+.5*N.y)+uLk*max(dot(N,normalize(vec3(.3,.7,.6))),0.))+uLk*.35*pow(max(N.y*.8+N.z*.5,0.),14.),1.);${hk}}`}),g=new T.SphereGeometry(.0052,16,12);{const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i)/.0052;p.setX(i,p.getX(i)*(1.02+.42*y));p.setY(i,p.getY(i)*.66);p.setZ(i,p.getZ(i)*.62)}g.computeVertexNormals()}const e=new T.Mesh(g,m);e.position.set(0,.3205,.2738);e.rotation.x=-.35;KH.add(e);
  // mouth and whiskers
  const pt=[];for(const s of[1,-1]){for(let i=0;i<5;i++){const y=.3115-.0032*i,a=V(s*(.0150+.0016*i),y,.2640-.0014*i),d=V(s*(.052-.003*i),(.010-.0085*i),-.004-.005*i);for(let j=0;j<5;j++){const q=x=>a.clone().addScaledVector(d,x).add(V(0,-.012*x*x,-.012*x*x));pt.push(q(j/5),q((j+1)/5))}}}const l=new T.LineSegments(new T.BufferGeometry().setFromPoints(pt),new T.ShaderMaterial({uniforms:uM,transparent:true,depthWrite:false,...(o.campur||{}),vertexShader:'varying float z;void main(){vec4 p=modelViewMatrix*vec4(position,1.);z=-p.z;gl_Position=projectionMatrix*p;}',fragmentShader:`varying float z;uniform vec3 uTe,uLk;void main(){gl_FragColor=vec4((uTe*.6+uLk*.6)*.55,.55);${o.akhirKumis||''}}`}));l.renderOrder=(o.urut||2)+1;KH.add(l)}
 /* ----- state ----- */
 const p={x:0,y:0,z:0,h:0,v:0,vx:0,vz:0,w:0},S={mode:'berdiri',ph:random(),kaki:null,K:{...P0},KV:{},t:random()*9,oh:0,ohv:0,oc:0,ocv:0,hy:0,hyv:0,hp:0,hpv:0,nz:0,ly:0,lp:0,kedip:2,kl:0,eL:0,eLv:0,eR:0,eRv:0,eT:1,eS:0,lom:null,pulih:9,cakar:0,jil:0,miring:0,goy:0,ac:0,va:0,gg:0,dkt:1};for(const k in P0)S.KV[k]=0;
 const KN=KK.map(k=>R[I[(k[0]==='F'?'F4':'H4')+k[1]]]),tnh=o.tanah||(()=>0),dW=(lx,lz,h_=p.h,x=p.x,z=p.z)=>{const c=cos(h_),s=sin(h_);return[x+(c*lx+s*lz)*sk,z+(-s*lx+c*lz)*sk]},dL=(x,y,z,v)=>{const a=(x-p.x)/sk,b=(z-p.z)/sk,c=cos(p.h),s=sin(p.h);return v.set(c*a-s*b,(y-p.y)/sk,s*a+c*b)};
 const netral=(i,v=V())=>{const d=i<2,k=S.K,s=i%2?-1:1;return v.set(KN[i].x+s*(d?k.kfx:k.kbx),0,KN[i].z+(d?k.kf:k.kb))};const nV=V();
 const pijak=(x,y,z,h_)=>{Object.assign(p,{x,y,z,h:h_??p.h,v:0,vx:0,vz:0,w:0});S.kaki=KK.map((_,i)=>{const n=netral(i,nV),[a,b]=dW(n.x,n.z);return{x:a,z:b,y:tnh(a,b,p.y),fx:a,fz:b,fy:0,lp:0,ay:0,g:0,be:0,tx:a,tz:b}});S.lom=null;S.ek=null;S.oh=S.ohv=S.oc=S.ocv=0;S.pulih=9};
 /* ----- bones from positions ----- */
 const qw=N.map(()=>Q()),jw=N.map(()=>V()),t1=V(),t2=V(),t3=V(),e=new T.Euler,q1=Q(),q2=Q(),rx=(a,q=q1)=>q.set(sin(a/2),0,0,cos(a/2)),ypr=(y,x,z=0,q=Q())=>q.setFromEuler(e.set(x,y,z,'YXZ')),anak=(n,m)=>jw[I[n]].copy(R[I[n]]).sub(R[I[m]]).applyQuaternion(qw[I[m]]).add(jw[I[m]]),arahkan=(n,ke,a,b)=>{t1.copy(R[I[ke]]).sub(R[I[n]]).normalize();t2.copy(b).sub(a).normalize();qw[I[n]].setFromUnitVectors(t1,t2)};
 const pj=(a,b)=>R[I[a]].distanceTo(R[I[b]]),LF1=pj('F2L','F3L'),LF2=pj('F3L','F4L'),LH1=pj('H1L','H2L'),LH2=pj('H2L','H3L'),md=V(),uj=V();
 const dua=(a,t,l1,l2,px,py,pz)=>{const d=t3.copy(t).sub(a),l0=d.length()||1e-4,l=cl(l0,abs(l1-l2)*1.03,(l1+l2)*.9985);d.divideScalar(l0);const c=cl((l1*l1+l*l-l2*l2)/(2*l1*l),-1,1),s=sqrt(1-c*c);t1.set(px,py,pz);t1.addScaledVector(d,-t1.dot(d)).normalize();md.copy(a).addScaledVector(d,l1*c).addScaledVector(t1,l1*s);uj.copy(a).addScaledVector(d,l);return l0-l};
 /* ----- tail: points that chase where the tail should be ----- */
 const NT=8,ep=[...Array(NT+1)].map(()=>V()),el=[...Array(NT+1)].map(()=>V()),LT=R[I.T0].distanceTo(R[I.T1]);S.ek=null;
 const ekor=(d)=>{const k=S.K,y0=p.h,cy=cos(y0),sy=sin(y0),b=t3.copy(jw[I.T0]),wx=p.x+(cy*b.x+sy*b.z)*sk,wy=p.y+b.y*sk,wz=p.z+(-sy*b.x+cy*b.z)*sk,lw=LT*sk,am=S.ekA??.35,om=S.ekW??1.5,id=ekor.i||=[...Array(NT+1)].map(()=>V());id[0].set(wx,wy,wz);let pi_=k.ek+S.hpT*.35,ya=0;for(let i=0;i<NT;i++){const u=(i+1)/NT;ya+=k.ey*(S.sisi||1)+am*.34*cos(S.t*om-i*.62)*(i/NT+.15);pi_+=k.ec+.05*sin(S.t*om*.63-i*.5)*am;const c=cos(pi_),lx=-sin(ya)*c,lz=-cos(ya)*c;id[i+1].set(id[i].x+(cy*lx+sy*lz)*lw,id[i].y+sin(pi_)*lw,id[i].z+(-sy*lx+cy*lz)*lw);const g=tnh(id[i+1].x,id[i+1].z,p.y)+.013*sk;if(id[i+1].y<g)id[i+1].y=g}
  if(!S.ek){S.ek=1;for(let i=0;i<=NT;i++){ep[i].copy(id[i]);el[i].copy(id[i])}}const n=max(1,min(6,Math.round(d*120))),x0=ep[0].x,y0_=ep[0].y,z0=ep[0].z;for(let s=1;s<=n;s++){ep[0].set(lerp(x0,wx,s/n),lerp(y0_,wy,s/n),lerp(z0,wz,s/n));for(let i=1;i<=NT;i++){const a=ep[i],c=el[i],dx=(a.x-c.x)*.955,dy=(a.y-c.y)*.955,dz=(a.z-c.z)*.955,f=lerp(.060,.020,i/NT);c.copy(a);a.x+=dx+(id[i].x-a.x)*f;a.y+=dy+(id[i].y-a.y)*f;a.z+=dz+(id[i].z-a.z)*f}for(let i=1;i<=NT;i++){t1.copy(ep[i]).sub(ep[i-1]);const l=t1.length()||1;ep[i].copy(ep[i-1]).addScaledVector(t1,lw/l)}}
  for(let i=0;i<NT;i++){const A=ep[i],B=ep[i+1],dx=B.x-A.x,dz=B.z-A.z,v=t2.set(cy*dx-sy*dz,B.y-A.y,sy*dx+cy*dz).normalize();t1.set(0,-.004,-.036).normalize();qw[I['T'+i]].setFromUnitVectors(t1,v)}};
 /* ----- where he wants to go ----- */
 // wx,wz direction, laju speed wanted in the world
 const arah=(d,wx,wz,laju)=>{if(S.lom)return;const l=hypot(wx,wz);if(l>.01&&laju>.02){const b=beda(p.h,atan2(wx,wz)),c=lerp(5.5,3.6,cl(p.v/5)),t=cl(b*7,-c,c);p.w+=(t-p.w)*(1-exp(-d*12));p.h+=p.w*d;const f=max(0,cos(min(PI/2,abs(b)*.85))),vt=laju*f;const a=cl((vt-p.v)*6,-11,7.5);p.v=max(0,p.v+a*d);S.va+=(a-S.va)*(1-exp(-d*9))}else{p.w*=exp(-d*9);p.h+=p.w*d;const a=cl(-p.v*9,-10,0);p.v=max(0,p.v+a*d);if(p.v<.03)p.v=0;S.va+=(a-S.va)*(1-exp(-d*9))}p.vx=sin(p.h)*p.v;p.vz=cos(p.h)*p.v;p.x+=p.vx*d;p.z+=p.vz*d};
 // jump: gather, wiggle, go, reach out, land on the front feet, catch the rest
 const lompatKe=(x,y,z,k={})=>{if(S.lom)return 0;const l=hypot(x-p.x,z-p.z),dy=y-p.y;S.lom={t:0,f:0,a:[p.x,p.y,p.z],b:[x,y,z],h:l>.05?atan2(x-p.x,z-p.z):p.h,h2:k.h,A:k.ancang??.42,G:k.goyang??1,T:k.T||cl(.30+.16*l+.10*abs(dy),.34,.95),n:k.n,tinggi:k.tinggi??(.12+.10*l+max(0,dy)*.16)*sk/1.2+max(0,-dy)*.05};p.v=p.v*.2;return S.lom.A+S.lom.T};
 const pg=(k,t,d,f,z=1)=>{const a=S.KV;a[k]+=((t-S.K[k])*f*f-a[k]*2*z*f)*d;S.K[k]+=a[k]*d};
 const upd=(d,t)=>{d=min(d,.05);if(!S.kaki)pijak(p.x,p.y,p.z,p.h);S.t+=d;let md_=S.mode,J=S.lom,g=0;S.pulih+=d;
  /* jump timing */
  let uj_=0,gather=0;if(J){J.t+=d;if(J.f===0){gather=ss(0,J.A*.55,J.t)*(1-ss(J.A*.90,J.A,J.t)*.6);const b=beda(p.h,J.h);p.h+=b*(1-exp(-d*12));if(J.t>=J.A){J.f=1;J.t=0;J.a=[p.x,p.y,p.z]}}
   if(J.f===1){const s=uj_=cl(J.t/J.T),a=J.a,b=J.b,H=J.tinggi;const q=a[1]+(b[1]-a[1])*s+4*s*(1-s)*H;p.vy=(q-p.y)/max(d,.004);p.x=lerp(a[0],b[0],s);p.z=lerp(a[2],b[2],s);p.y=q;p.v=hypot(b[0]-a[0],b[2]-a[2])/J.T;p.vx=(b[0]-a[0])/J.T;p.vz=(b[2]-a[2])/J.T;if(J.h2!==undefined)p.h+=beda(p.h,J.h2)*(1-exp(-d*5))*ss(.3,.9,s);
    if(s>=1){J.f=2;p.y=b[1];S.lom=null;const k=cl((-p.vy)/3.2,.35,1.3);S.ocv=-.95*k;S.ohv=-.45*k;S.hpv-=2.2*k;S.pulih=0;S.pk=k;J.n?.();p.v=J.v2??p.v*.10;p.vx=p.vz=0;S.darat?.(k)}}}
  const ter=J?.f===1;
  /* pose */
  const P=gather>.02?{...P0,...PS.dekam}:ter?{...P0,ek:.15,nk:.1}:{...P0,...PS[md_]},f=gather>.02?17:md_==='berdiri'?11:7.5,lk=ss(.9,3,p.v);if(!gather&&!ter&&md_==='berdiri'){P.ek=lerp(P.ek,.12,ss(1.2,3.4,p.v));P.ec=lerp(P.ec,.02,ss(1.2,3.4,p.v));P.hy=lerp(P.hy,.222,lk);P.tl=lk*.55}for(const k in P0)pg(k,P[k],d,k==='ek'||k==='ey'||k==='ec'?6:f,k==='hy'||k==='hp'?.82:1);const k=S.K;
  /* gait */
  let i=0;const vb=p.v/sk*1.2;while(i<GT.length-2&&vb>GT[i+1][0])i++;const A=GT[i],B=GT[i+1],m=cl((vb-A[0])/(B[0]-A[0])),D=lerp(A[1],B[1],m),off=A[2].map((a,j)=>lerp(a,B[2][j],m)),SL=(.27+.27*vb)*sk/1.2;S.gl=ss(2.4,3.3,vb);S.tr=ss(.95,1.35,vb)*(1-S.gl);
  const fr=p.v>.05?p.v/SL:1.9,kl=S.kaki;let gm=p.v>.05;if(!gm&&!ter)for(let j=0;j<4;j++){const n=netral(j,nV),[x,z]=dW(n.x,n.z);kl[j].jl=hypot(x-kl[j].x,z-kl[j].z)/sk;if(kl[j].lp||kl[j].jl>.020)gm=true}if(gm&&!ter)S.ph+=d*fr;
  for(let j=0;j<4;j++){const q=kl[j],dp=j<2,n=netral(j,nV);if(ter||J?.f===1){// in the air the feet belong to the body
     const s=uj_,c=dp?[lerp(.10,.13,s),s<.5?lerp(-.06,-.10,ss(0,.35,s)):lerp(-.10,-.015,ss(.55,1,s))]:[lerp(-.075,.055,ss(.1,.75,s)),s<.25?lerp(0,-.02,s*4):lerp(-.02,-.085,ss(.25,.6,s))+.075*ss(.75,1,s)],lx=n.x,lz=KN[j].z+c[0]*(dp?1:1),[X,Z]=dW(lx,lz),yb=p.y-c[1]*sk*-1+(.0)*sk;const yy=p.y+(-c[1])*sk*(dp?1:1);
     if(!dp&&s<.16){const e_=ss(.0,.16,s);q.x=lerp(q.x,X,e_*.4);q.z=lerp(q.z,Z,e_*.4);q.y=lerp(q.y,yy,e_*.4)}else{const e_=1-exp(-d*26);q.x=lerp(q.x+p.vx*d,X,e_);q.z=lerp(q.z+p.vz*d,Z,e_);q.y=lerp(q.y+(p.vy||0)*d,yy,e_)}q.be=lerp(q.be,dp?lerp(.9,-.1,ss(.4,.9,s)):lerp(.9,.2,s),1-exp(-d*14));q.lp=1;q.ud=1;continue}
    if(q.ud){// touchdown: put the foot where it is over the ground
     q.ud=0;q.lp=0;const[X,Z]=dW(n.x,n.z);q.x=lerp(q.x,X,.5);q.z=lerp(q.z,Z,.5);q.y=q.fy0=tnh(q.x,q.z,p.y);q.fx=q.x;q.fz=q.z}
    const f=(((S.ph+off[j])%1)+1)%1,tg=(j===S.ck&&S.cakar>0);
    if(f<D||!gm){if(q.lp){q.x=q.tx;q.z=q.tz;q.y=tnh(q.x,q.z,p.y);q.lp=0}q.s=f/D;q.be=lerp(q.be,p.v>.05?ss(.66,1,q.s)*(dp?.85:.55):0,1-exp(-d*30))}
    else if(!q.lp&&p.v<=.05&&(q.jl||0)<.011){q.be*=exp(-d*20)}
    else{if(!q.lp){q.lp=1;q.fx=q.x;q.fz=q.z;q.fy=q.y}const s=(f-D)/(1-D),sisa=(1-s)*(1-D)/fr,hh=p.h+p.w*sisa,px=p.x+p.vx*sisa,pz=p.z+p.vz*sisa,ld=p.v*D/fr*.5/sk,[X,Z]=dW(n.x*(1-.25*lk),n.z+ld*(dp?1.04:.96),hh,px,pz);q.tx=X;q.tz=Z;const e_=s*s*s*(s*(s*6-15)+10)*.55+ss(0,1,s)*.45,yt=tnh(X,Z,p.y),li=(lerp(.030,.050,S.tr)+.030*S.gl)*sk*(p.v>.05?1:.55);q.x=lerp(q.fx,X,e_);q.z=lerp(q.fz,Z,e_);q.y=lerp(q.fy,yt,e_)+li*pow4(s);q.be=lerp(lerp(.9,-.25,ss(.25,.9,s)),0,ss(.9,1,s));q.s=-s}}
  /* weight: body height from the feet, pitch on slopes, bounce of each gait */
  const ph=S.ph*TAU,tr=S.tr,gl=S.gl,jl=ss(.05,.5,vb)*(1-tr)*(1-gl);let yb=0;if(!ter&&!J?.f){const gd=(kl[0].lp?tnh(kl[0].x,kl[0].z,p.y):kl[0].y)+(kl[1].lp?tnh(kl[1].x,kl[1].z,p.y):kl[1].y),gb=(kl[2].lp?tnh(kl[2].x,kl[2].z,p.y):kl[2].y)+(kl[3].lp?tnh(kl[3].x,kl[3].z,p.y):kl[3].y);S.miring=lerp(S.miring,cl(atan2((gd-gb)/2,.24*sk),-.5,.5),1-exp(-d*9))}else S.miring*=exp(-d*6);
  S.ohv+=(-S.oh*260-S.ohv*17)*d;S.oh+=S.ohv*d;S.ocv+=(-S.oc*300-S.ocv*18)*d;S.oc+=S.ocv*d;
  const naik=jl*.0045*cos(ph*2+1.2)+tr*.011*cos(ph*2-.9)+gl*.014*cos(ph-2.4);// pitch rocks once per stride in a gallop
  let hpT=k.hp+S.miring+gl*.16*sin(ph+.55)+(ter?lerp(.62,-.55,ss(.06,.94,uj_)):0)-cl(S.va*.012,-.12,.10)*(1-gl);S.hpT=hpT;
  // the back folds when the hind feet swing in under the body and opens when they push
  const lp=gl*.34*cos(ph-.15)+(ter?.42*(ss(.25,.62,uj_)-ss(.55,1,uj_)*1.15)-.18*(1-ss(0,.25,uj_)):0);
  // hips and shoulders turn against each other, the head holds still
  const am=.115*jl+.085*tr+.03*gl,yH=-am*cos(ph),yC=-am*1.15*cos(ph-(jl*1.57+tr*3.14+gl*3.1)),bl=cl(-p.w*.10,-.42,.42),gy_=gather>.3&&J?.G?sin(J.t*31)*.085*ss(.3,.9,gather)*J.G:0,rl=cl(-p.w*p.v*.035,-.22,.22);
  const jh=I.Hips,js=I.Spine,jc=I.Chest;jw[jh].set(.004*jl*sin(ph)+gy_*.10,k.hy+naik+S.oh*.6-(S.tb||0),k.hz+gl*.010*sin(ph));qw[jh].copy(ypr(yH-bl*.5+gy_,-(hpT-lp*.5),rl+.03*jl*sin(ph)));anak('Spine','Hips');qw[js].copy(ypr((yH+yC)*.3,-(hpT+k.sp+lp*.15),rl));anak('Chest','Spine');const cpT=hpT+k.sp+k.cp+lp*.62+S.oc*1.1;qw[jc].copy(ypr(yC+bl*.5,-cpT,rl*.8-.03*jl*sin(ph-1.57)));jw[jc].y+=S.oc*.35-(S.tf||0)+(S.tb||0);
  // head: looks where he was told, a little late, with a spring
  const ly=cl(S.ly-(yC+bl*.5)*.6,-1.35,1.35),lp_=cl(S.lp,-.9,.8);S.hyv+=((ly-S.hy)*95-S.hyv*15.5)*d;S.hy+=S.hyv*d;S.hpv+=((lp_-S.hp)*95-S.hpv*13.5)*d;S.hp+=S.hpv*d;anak('Neck','Chest');const nT=.30*cpT+k.nk*-.0+(k.nk)*.55-.10*lk+S.hp*.35-gather*.12;qw[I.Neck].copy(ypr((yC+bl*.5)*.35+S.hy*.42,-nT,0));anak('Head','Neck');const hp_=k.kp+S.hp+(ter?-.25*(1-uj_):0)-gather*.02;qw[I.Head].copy(ypr(S.hy,-hp_,-S.hy*.10+(S.mg||0)));anak('Jaw','Head');qw[I.Jaw].copy(qw[I.Head]).multiply(rx((S.mulut||0)*.55));
  // ears: quick, each with a mind of its own
  S.eT-=d;if(S.eT<0){S.eT=.9+random()*3.2;S['e'+(random()<.5?'L':'R')+'v']+=(random()<.5?-1:1)*9}for(const s of'LR'){const a='e'+s,b=a+'v',t_=k.tl*1.0+(gather>.1?-.12:0)+cl(-p.v*.02,-.1,0);S[b]+=((t_-S[a])*240-S[b]*14)*d;S[a]+=S[b]*d;const n='Ear'+s;anak(n,'Head');qw[I[n]].copy(qw[I.Head]).multiply(ypr((s==='L'?1:-1)*S[a]*.9,-S[a]*.55,(s==='L'?1:-1)*-S[a]*.30))}
  /* legs */
  for(let j=0;j<4;j++){const q=kl[j],s=KK[j][1],dp=j<2,lw=dL(q.x,q.y,q.z,t2.clone());if(dp){let be=q.be,F=lw;if(j===S.ck&&S.ckw>.001){F.lerp(S.ckp,S.ckw);be=lerp(be,S.ckb||0,S.ckw)}const bo=V(F.x,F.y+.036*cos(be)+.022*sin(be),F.z+.022+.036*sin(be)-.022*cos(be)),a='F1'+s;anak(a,'Chest');const dz=F.z-(jw[I[a]].z+.002),th=cl(-dz*2.3,-.62,.62);jw[I[a]].y+=(q.lp?-.002:.005)*jl;qw[I[a]].copy(qw[jc]).multiply(rx(th+cpT*.35));anak('F2'+s,a);S.sisaL=dua(jw[I['F2'+s]],bo,LF1,LF2,(s==='L'?.10:-.10),-.15,-1);arahkan('F2'+s,'F3'+s,jw[I['F2'+s]],md);arahkan('F3'+s,'F4'+s,md,uj);qw[I['F4'+s]].copy(rx(be));q.sisa=S.sisaL}
   else{const a='H1'+s;anak(a,'Hips');const rl_=lw.z-(jw[I[a]].z-.014),ga=lerp(cl(-rl_*4.2,-.55,.75)*(p.v>.05||ter?1:.3),-1.13,k.tb)+(q.lp?.15:0),be=q.be*(1-k.tb);const hc=V(0,.057,-.020).applyQuaternion(rx(ga+be*.35)),b9=be*.9,bo=V(lw.x,lw.y+.002+.014*cos(b9)+.020*sin(b9),lw.z+.020+.014*sin(b9)-.020*cos(b9)).add(hc);q.sisa=dua(jw[I[a]],bo,LH1,LH2,(s==='L'?.22:-.22),.25,1);arahkan(a,'H2'+s,jw[I[a]],md);arahkan('H2'+s,'H3'+s,md,uj);t1.set(0,.057,-.020).negate().normalize();t2.copy(hc).negate().normalize();qw[I['H3'+s]].setFromUnitVectors(t1,t2);qw[I['H4'+s]].copy(rx(be*.9))}}
  {const a=(i,j)=>max(!kl[i].lp?kl[i].sisa:0,!kl[j].lp?kl[j].sisa:0),f=ter?0:a(0,1),b=ter?0:a(2,3),q=(o,x)=>lerp(o||0,cl((o||0)+x*1.35-.0006,0,.05),1-exp(-d*(x>0?40:10)));S.tf=q(S.tf,f);S.tb=q(S.tb,b)}
  /* tail, then hand every bone its own turn */
  anak('T0','Hips');S.ekA=lerp(S.ekA??.35,gather>.3?.9:lk>.3?.25:S.ekor??.55,1-exp(-d*4));S.ekW=lerp(S.ekW??1.5,gather>.3?9:1.7+lk*3,1-exp(-d*4));ekor(d);
  L[jh].position.copy(jw[jh]);for(let n=0;n<N.length;n++){const q=h.induk[n];if(q<0)L[n].quaternion.copy(qw[n]);else L[n].quaternion.copy(qw[q]).invert().multiply(qw[n])}{const a=I.Chest;L[a].position.copy(R[a]).sub(R[js]);L[a].position.copy(jw[a]).sub(jw[js]).applyQuaternion(q2.copy(qw[js]).invert())}
  root.position.set(p.x,p.y,p.z);root.rotation.y=p.h;
  /* breath, blink, gaze */
  S.nz+=d*(1.9+lk*7);u.uBu.value.set(S.t,cl(.25+p.v*.35+(ter?.8:0),0,1.4),sin(S.nz)*(1-.4*lk),o.panjang||1);S.kedip-=d;if(S.kedip<-.2)S.kedip=random()<.2?.12:1.8+random()*4;const ng=S.ngantuk||0;S.kl=max(ng*(.55+.45*sin(S.t*.5)),S.kedip<0?1-abs(S.kedip+.1)/.1:0);uM.uKl.value=cl(S.kl);uM.uLh.value.set(cl((S.ly-S.hy)*.8,-.35,.35),cl((S.lp-S.hp)*.6,-.25,.25));root.updateMatrixWorld(true)};
 const pow4=s=>{const a=sin(PI*pow(s,.82));return a*a*.35+a*.65},pow=Math.pow;
 // a paw that reaches for something: where is a point in the cat's own space
 const cakar=(j,v,b,w)=>{S.ck=j;S.ckp||=V();S.ckp.copy(v);S.ckb=b;S.ckw=w};S.ckw=0;S.ck=0;
 // washing: one paw goes to the mouth, the head nods along
 const mu_=V(),mw=V(),jilat=(u,T_,j=0)=>{const w=ss(.5,1,u)*(1-ss(T_-.6,T_-.1,u)),c=sin(u*TAU*1.7),H=L[I.Head];H.updateWorldMatrix(true,false);mu_.set(.004,-.028+.012*c,.082).applyMatrix4(H.matrixWorld);root.worldToLocal(mu_);mw.copy(mu_);mw.y-=.022;mw.z+=.008;cakar(j,mw,.9,w);S.ly=(j?-1:1)*.16*w;S.lp=-.30*w+.10*c*w};
 return{root,p,S,ms,u,uM,jilat,pijak,arah,lompatKe,upd,cakar,V,sk,beda,
  pose:m=>{if(S.mode!==m){S.mode=m;S.sisi=random()<.5?-1:1}},lihat:(y,x=0)=>{S.ly=y;S.lp=x},
  // look at a point in the world
  tatap(x,y,z){const dx=x-p.x,dz=z-p.z;S.ly=cl(beda(p.h,atan2(dx,dz)),-1.3,1.3);S.lp=cl(atan2(y-p.y-.33*sk,hypot(dx,dz)),-.8,.75)},get di(){return S.lom?S.lom.f?'udara':'ancang':S.pulih<.45?'pulih':'tanah'}}};
/* ---------- a light of its own, for pages without the village's materials ---------- */
// uCa: day, lamp, -, -. uSr sun direction, uSw sun colour, uLm lamp colour, uAb sky colour
const bahanSendiri=(ug,akhir='',campur)=>(u,i)=>new T.ShaderMaterial({defines:i?{HELAI:1}:{},transparent:!!i,...(i?campur||{}:{}),uniforms:{...u,...ug},vertexShader:`#include <common>
#include <skinning_pars_vertex>
${GL.vp}varying vec3 vP,vNn;varying float z;void main(){vec3 objectNormal=normal.xyz;
#include <skinbase_vertex>
#include <skinnormal_vertex>
${GL.vo}
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);vP=w.xyz;vNn=mat3(modelMatrix)*objectNormal;vec4 v=viewMatrix*w;z=-v.z;gl_Position=projectionMatrix*v;}`,fragmentShader:`${GL.fp}varying vec3 vP,vNn;varying float z;uniform vec3 uSr,uSw,uLm,uAb;uniform vec3 uLp;
void main(){float h=.5,a=1.;if(vK>0.){if(vM0.x<.02)discard;vec2 q=helaiK(vR0,vN0,vK);a=q.x;h=q.y;if(a<.04)discard;}vec3 al=gelapK(warnaK(vR0),vK,h);float tg=S_(.1,.9,vM0.w);al=mix(al,vec3(.86,.46,.36)*(.5+.5*vK),tg*.65);
 vec3 n=normalize(vNn),V=normalize(cameraPosition-vP);float nv=max(dot(n,V),0.),l=S_(-.45,.95,dot(n,uSr));vec3 kl=uLp-vP;float j=1./(.6+dot(kl,kl)*.55);kl=normalize(kl);float lm=S_(-.5,.95,dot(n,kl))*j;
 vec3 c=al*(uAb*(.62+.38*n.y)*mix(.55,1.,vM0.z)+uSw*l+uLm*lm);
 // light that shines through the tips when the sun is behind him
 float bk=pow(max(dot(-V,uSr)*.5+.5,0.),3.),tp=pow(1.-nv,2.2)*(.35+.65*vK);c+=(uSw*(.22+1.5*bk)+uLm*j*.5+uAb*.18)*tp*mix(al,vec3(1.,.86,.62),.35)*.75;
 gl_FragColor=vec4(c,a);${akhir}}`});
return{GL,WARNA,buat,bahanSendiri,baca}};
