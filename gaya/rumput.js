// A meadow that walks along: tens of thousands of single blades around the player, all placed and bent on the graphics card.
// They wrap around like a treadmill; a small picture (height, where grass may grow, colour of the soil) follows him.
window.RUMPUT=({T,U,toon,s0,NZ,sc,CH,SMALL,CALM,gy,boleh,warna})=>{
const L0=SMALL?15:25,N=96,CS=L0*1.12/N,W=N*CS,bin=T.DataUtils.toHalfFloat,D=new Uint16Array(N*N*4),tx=new T.DataTexture(D,N,N,T.RGBAFormat,T.HalfFloatType);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.magFilter=tx.minFilter=T.LinearFilter;
const md=(a,b)=>((a%b)+b)%b,isi=(i,j)=>{const x=(i+.5)*CS,z=(j+.5)*CS,o=(md(j,N)*N+md(i,N))*4,m=boleh(x,z);D[o]=bin(m>0?gy(x,z):0);D[o+1]=bin(m);D[o+2]=bin(m>0?warna(x,z):0);D[o+3]=0};
// height also where nothing grows, so the slope to the neighbour stays right
let ci=1e9,cj=1e9;const ikut=(x,z)=>{const a=Math.floor(x/CS)-N/2,b=Math.floor(z/CS)-N/2;if(a===ci&&b===cj)return;const di=a-ci,dj=b-cj;if(Math.abs(di)>=N||Math.abs(dj)>=N){for(let j=0;j<N;j++)for(let i=0;i<N;i++)isi(a+i,b+j)}else{for(let i=0;i<N;i++){const baru=di>0?i>=N-di:i<-di;for(let j=0;j<N;j++)if(baru||(dj>0?j>=N-dj:j<-dj))isi(a+i,b+j)}}ci=a;cj=b;tx.needsUpdate=true};
// two rings: thick grass around the feet, thinner and wider blades further out
const lapis=(L,n,seg,dalam,lebar)=>{const POS=!seg?[-1,0,0,1,0,0,0,1,0]:seg===1?[-.8,0,0,.8,0,0,-.9,.45,0,.9,.45,0,0,1,0]:[-.62,0,0,.62,0,0,-1,.32,0,1,.32,0,-.74,.68,0,.74,.68,0,0,1,0],IDX=!seg?[0,1,2]:seg===1?[0,1,3,0,3,2,2,3,4]:[0,1,3,0,3,2,2,3,5,2,5,4,4,5,6];const g=new T.InstancedBufferGeometry,B=new Float32Array(n*4);let s=4711+seg*97;const R=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<n*4;i++)B[i]=R();
g.setAttribute('position',new T.Float32BufferAttribute(POS,3));g.setAttribute('normal',new T.Float32BufferAttribute(new Float32Array(POS.length).map((_,i)=>i%3===1?1:0),3));g.setIndex(IDX);g.setAttribute('aB',new T.InstancedBufferAttribute(B,4));g.instanceCount=n;
const m=toon({side:T.DoubleSide,vertexColors:false},0);s0(m);m.defines={RINGAN:1};const f=m.onBeforeCompile;m.onBeforeCompile=q=>{f(q);Object.assign(q.uniforms,{tG:{value:tx},uPus:U.pus,uMe:U.uMe,uT:U.time});
q.vertexShader=q.vertexShader.replace('#include <common>',`#include <common>
attribute vec4 aB;uniform sampler2D tG;uniform vec3 uPus;uniform vec4 uMe;uniform float uT;varying vec3 vK;vec3 rP;${NZ}
vec2 h2(vec2 p){return vec2(hs(p),hs(p+17.3));}`).replace('#include <beginnormal_vertex>',`vec3 objectNormal;{
 float t=position.y;vec2 c=uPus.xz,p=mod(aB.xy*${L.toFixed(1)}-c+${(L/2).toFixed(2)},${L.toFixed(1)})-${(L/2).toFixed(2)}+c;float d=length(p-c);
 // tufts: every blade belongs to the nearest centre and shares its height, lean and hue
 vec2 ip=floor(p/.62);float bd=9.;vec2 bc=p,bi=ip;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++){vec2 k=ip+vec2(float(i),float(j)),q=(k+.15+.7*h2(k))*.62;float e=length(q-p);if(e<bd){bd=e;bc=q;bi=k;}}
 float r=hs(bi+3.1),r2=hs(bi+9.7);p=mix(p,bc,.24*r2);vec4 G=texture2D(tG,p/${W.toFixed(4)});
 float lu=ns(p*.22+4.)*.65+ns(p*.9)*.35;float tepi=smoothstep(${(L/2).toFixed(2)},${(L/2-(dalam?3.2:1.4)).toFixed(2)},d);float M=smoothstep(.25,.95,G.g)*tepi;
 float far=smoothstep(3.5,${(L0/2).toFixed(1)},d);${dalam?`M*=smoothstep(${(dalam-1.4).toFixed(2)},${dalam.toFixed(2)},d+aB.z*.9-.45);`:''}M*=step(aB.w,1.-.35*far);
 float H=mix(.13,.36,r)*(.62+.62*aB.z)*mix(.60,1.40,smoothstep(.25,.75,lu))*M;
 float an=mix(aB.w*6.283,r2*6.283+(aB.w-.5)*1.9,.62);vec2 dr=vec2(cos(an),sin(an)),sd=vec2(-dr.y,dr.x);
 float wide=(.0125+.0075*aB.z)*(1.+far*1.5)*${lebar.toFixed(2)};
 // gusts roll over the field; every blade also trembles a little
 float gu=ns(p*.13-uT*vec2(.42,.24));gu=gu*gu*1.5;float fl=sin(uT*(3.4+aB.z*2.)+aB.w*30.+p.x*2.)*(.05+.10*gu);
 vec2 B=dr*(.28+.40*aB.z)+vec2(.86,.5)*(gu*1.05+.05)*${CALM?'0.':'1.'}+sd*fl*${CALM?'0.':'1.'};
 vec2 e=p-uMe.xz;float l=length(e),w=smoothstep(.42,.06,l)*step(abs(G.r-uMe.y),1.1)*uMe.w;B=mix(B,e/max(l,.05)*2.4,w);H*=1.-.30*w;
 float bl=min(length(B),2.2);B*=1./max(length(B),.001)*bl;float up=1./sqrt(1.+bl*bl*.8);
 vec2 xz=p+B*up*H*t*t+sd*position.x*wide*step(.001,H);rP=vec3(xz.x,G.r-.035+(H+.03)*t*mix(1.,up,t),xz.y);
 objectNormal=normalize(vec3(0.,1.,0.)+vec3(sd.x,0.,sd.y)*position.x*.32+vec3(dr.x,.0,dr.y)*.22+vec3(B.x,0.,B.y)*-.16*t);
 vec3 tn=mix(vec3(.212,.552,.144),vec3(.397,.672,.147),G.b);float pn=ns(p*.13)*.65+ns(p*.55)*.25+ns(p*2.4)*.1;tn*=mix(vec3(.84,.94,.96),vec3(1.07,1.04,.9),smoothstep(.36,.64,pn));
 vec3 uj=mix(tn*vec3(1.12,1.10,.86),vec3(.62,.80,.20),.20+.30*r);uj=mix(uj,vec3(.30,.60,.22),.35*step(.72,r2));uj=mix(uj,vec3(.86,.72,.34),step(.955,aB.w)*.75);
 vK=mix(tn*mix(.50,.96,smoothstep(.55,.95,d/${(L0/2).toFixed(1)})),uj*(1.+gu*.22),smoothstep(-.05,.95,t));}`).replace('#include <begin_vertex>','vec3 transformed=rP;');
q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vK;').replace('#include <color_fragment>','diffuseColor.rgb=vK;')};m.customProgramCacheKey=()=>'rumput'+seg;
const o=new T.Mesh(g,m);o.frustumCulled=false;o.receiveShadow=true;sc.add(o);CH.hide.push(o);return{g,n}};
const ls=SMALL?[lapis(8,4200,1,0,1.45),lapis(L0,4800,0,4,2.3)]:[lapis(12,27000,2,0,.80),lapis(L0,24000,1,6,1.25)];
return{ikut,tipis(k){for(const l of ls)l.g.instanceCount=Math.round(l.n*k)}}};
