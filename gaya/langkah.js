// Walking, running, jumping, bumping. No drawing here, so it can be tested on its own.
window.LANGKAH=({PD,gy,HIT,rivD,larang,orang,benda,AIR=-.75})=>{const{hypot,min,max,abs,exp,sin,cos,PI,atan2,sqrt}=Math,cl=(x,a,b)=>min(b,max(a,x)),TAU=PI*2,beda=(a,b)=>{let d=(b-a+PI)%TAU;if(d<0)d+=TAU;return d-PI};
const R=.27,TG=1.72,NAIK=.47,G=13,V0=4.75,HG=new Map,kunci=(i,j)=>i*512+j;for(const h of HIT){const a=h[0],b=h[1],s=h[2]+.6;for(let i=Math.floor((a-s)/4);i<=Math.floor((a+s)/4);i++)for(let j=Math.floor((b-s)/4);j<=Math.floor((b+s)/4);j++){const k=kunci(i+64,j+64);(HG.get(k)||HG.set(k,[]).get(k)).push(h)}}
const dekatHit=(x,z)=>HG.get(kunci(Math.floor(x/4)+64,Math.floor(z/4)+64))||[];
const DASAR=-1.68,tanah=(x,z)=>max(DASAR,gy(x,z)),lantai=(x,z,y)=>max(tanah(x,z),PD.pijak(x,z,y+NAIK));
// push a body out of everything solid. Returns how much it had to be moved
const lepas=(p,y,r=R)=>{let t=0;for(let n=0;n<4;n++){let k=0;const q=PD.dorong(p.x,p.z,r,y+NAIK,y+TG);if(q){p.x+=q[0];p.z+=q[1];k+=hypot(q[0],q[1])}for(const[a,b,s]of dekatHit(p.x,p.z)){const dx=p.x-a,dz=p.z-b,l=hypot(dx,dz)||1e-4,o=s*.8+r-l;if(o>0){p.x+=dx/l*o;p.z+=dz/l*o;k+=o}}t+=k;if(k<.002)break}return t};
const bebas=(x,z,y=tanah(x,z),r=R)=>{if(larang(x,z)||PD.dorong(x,z,r,y+NAIK,y+TG))return false;for(const[a,b,s]of dekatHit(x,z))if(hypot(x-a,z-b)<s*.8+r)return false;return true};
const me={x:0,z:0,y:.12,h:0,v:0,vx:0,vz:0,vy:0,udara:0,gelap:9,minta:9,turn:0,w:0,ax:0,az:0,acc:0,limbung:0,dalam:0,gy:0,v0:V0,ys:.12};
const taruh=(x,z,h=me.h)=>{const p={x,z};let y=lantai(x,z,tanah(x,z)+.1);lepas(p,y);me.x=p.x;me.z=p.z;me.y=me.ys=lantai(p.x,p.z,y+.1);me.h=h;me.vx=me.vz=me.vy=me.v=me.w=me.ax=me.az=0;me.udara=0;me.limbung=0;me.anc=0;aman.l.length=0;aman.j=aman.s=0};
const ev={},aman={t:0,j:0,s:0,l:[]};
// wx,wz wanted direction (length 0..1), laju wanted speed, lompat pressed this frame
const maju=(d,wx,wz,laju,lompat)=>{ev.tabrak=ev.mendarat=ev.lompat=ev.orang=ev.cebur=ev.ancang=null;const w=hypot(wx,wz),v1=hypot(me.vx,me.vz);me.limbung=max(0,me.limbung-d);if(me.limbung>.25)laju*=.25;
 me.dalam=me.udara?0:max(0,AIR-me.y);laju*=1-.55*cl(me.dalam/.95,0,1);
 let tx=0,tz=0;if(w>.05){const a=atan2(wx,wz),b=beda(me.h,a),s=min(1,w);const c=me.udara?3.2:lerpk(v1,13,7.5);const wt=cl(b*9.5,-c,c);me.w+=(wt-me.w)*(1-exp(-d*17));let t=me.w*d;if(abs(t)>abs(b)&&t*b>0){t=b;me.w=b/d*.5}me.h+=t;me.turn=me.turn+((t/d)-me.turn)*(1-exp(-d*10));const f=max(.12,cos(min(abs(b),PI)))*s*laju;tx=sin(me.h)*f;tz=cos(me.h)*f}else{me.w*=exp(-d*14);me.h+=me.w*d;me.turn*=exp(-d*10)}
 const k=me.udara?1.6:w>.05?(laju>3?5.2:7.5):9;
 // speed eases in and out: the push itself builds up, so starts, stops and gear changes have no kink
 {const ex=1-exp(-d*(me.udara?30:22));me.ax+=((tx-me.vx)*k-me.ax)*ex;me.az+=((tz-me.vz)*k-me.az)*ex;me.vx+=me.ax*d;me.vz+=me.az*d}if(w<.05&&!me.udara&&hypot(me.vx,me.vz)<.05)me.vx=me.vz=0;
 // jump, forgiving: a little late after an edge, a little early before landing
 me.gelap=me.udara?me.gelap+d:0;me.minta=lompat?0:me.minta+d;if(me.minta<.14&&me.gelap<.11&&me.limbung<.3&&me.vy<=.1&&!(me.anc>0)){me.anc=lerpk(v1,.10,.055);me.minta=9;ev.ancang=1}
 // a short gather first: knees bend, then he goes
 else if(me.anc>0&&(me.anc-=d)<=0){me.anc=0;me.vy=me.v0=V0*(me.dalam>.4?.72:1);me.udara=1;me.gelap=9;me.minta=9;ev.lompat=1}
 const x0=me.x,z0=me.z,n=max(1,Math.ceil(hypot(me.vx,me.vz)*d/.1));for(let i=0;i<n;i++){const p={x:me.x+me.vx*d/n,z:me.z+me.vz*d/n};if(larang(p.x,p.z)){if(!larang(p.x,me.z))p.z=me.z;else if(!larang(me.x,p.z))p.x=me.x;else{p.x=me.x;p.z=me.z}}
  const q=lepas(p,me.y);if(q>.001&&PD.dorong(p.x,p.z,R*.6,me.y+NAIK,me.y+TG)||larang(p.x,p.z)){ev.tabrak=v1;me.vx*=.2;me.vz*=.2;break}if(q>.012&&v1>3.2){const dx=p.x-me.x,dz=p.z-me.z,maju_=(dx*me.vx+dz*me.vz)/(v1*v1*d/n);if(maju_<.35)ev.tabrak=v1}me.x=p.x;me.z=p.z}
 // people and loose things
 for(const o of orang(me.x,me.z)){const dx=me.x-o.x,dz=me.z-o.z,l=hypot(dx,dz)||1e-3,r=R+(o.r||.27);if(l<r&&abs(me.y-(o.y||0))<1.5){const s=r-l,nx=dx/l,nz=dz/l,vn=-(me.vx*nx+me.vz*nz);const p={x:me.x+nx*s,z:me.z+nz*s};if(o.bebas){o.x-=nx*s*.5;o.z-=nz*s*.5}lepas(p,me.y);me.x=p.x;me.z=p.z;if(vn>.25){ev.orang=ev.orang||{o,k:vn,nx,nz};me.vx+=nx*vn*(vn>3?1.15:1);me.vz+=nz*vn*(vn>3?1.15:1)}}}
 if(ev.orang?.k>3||ev.tabrak>4.2){if(me.limbung<=0){me.limbung=.62;ev.keras=1}else ev.keras=0}else ev.keras=0;
 benda?.(me,d,R,TG);
 const rx=(me.x-x0)/d,rz=(me.z-z0)/d;const v=hypot(rx,rz);if(v<v1*.7&&w<.05){me.vx=rx;me.vz=rz}me.acc=(v-me.v)/d;me.v=v;
 // up and down
 let L=lantai(me.x,me.z,me.y);
 // no landing on a ledge that has no room for the rest of the body
 if(L>me.y+.02&&PD.dorong(me.x,me.z,R*.6,L+NAIK,L+TG)){const M=lantai(x0,z0,me.y);if(!(M>me.y+.02&&PD.dorong(x0,z0,R*.6,M+NAIK,M+TG))){me.x=x0;me.z=z0;L=M;me.vx*=.1;me.vz*=.1}}
 me.gy=L;if(me.udara){me.vy-=G*d*(me.vy<0?1.25:1);if(me.vy>0&&PD.atap(me.x,me.z,me.y+TG,me.y+TG+.12))me.vy=0;me.y+=me.vy*d;if(me.vy>0&&PD.dorong(me.x,me.z,R*.6,me.y+NAIK,me.y+TG)){me.y-=me.vy*d;me.vy=0}if(me.y<L&&me.vy>0)me.y=L;if(me.vy<=0&&me.y<=L){ev.mendarat=-me.vy;if(L<AIR-.3)ev.cebur=-me.vy;me.y=L;me.vy=0;me.udara=0}}else if(L<me.y-.42){me.udara=1;me.vy=0;me.v0=V0;me.gelap=0}else me.y=L;
 // wedged between things: remember the last roomy spot and slip back to it
 if(!me.udara&&(aman.t+=d)>.35&&!PD.dorong(me.x,me.z,R+.04,me.y+NAIK,me.y+TG)&&!larang(me.x,me.z)){aman.t=0;aman.l.push([me.x,me.y,me.z]);if(aman.l.length>6)aman.l.shift();aman.s=0}
 if(w>.05&&hypot(me.x-x0,me.z-z0)<.004){const q=PD.dorong(me.x,me.z,R*.6,me.y+NAIK,me.y+TG);aman.j+=q&&hypot(q[0],q[1])>.03?d:0;aman.s|=1<<(Math.floor((atan2(wx,wz)/TAU+1)*8)%8);let n=0;for(let i=0;i<8;i++)n+=aman.s>>i&1;if(aman.j>.3||n>4){let a=aman.l.length>2?aman.l[aman.l.length-3]:aman.l[0]||[me.x,me.y,me.z];aman.g=aman.gx!==undefined&&hypot(me.x-aman.gx,me.z-aman.gz)<3?(aman.g||0)+1:1;aman.gx=me.x;aman.gz=me.z;if(aman.g>1||!aman.l.length)for(let r=.6,b=0;r<7&&!b;r+=.3)for(let q=0;q<TAU&&!b;q+=.5){const x=me.x+cos(q)*r,z=me.z+sin(q)*r;if(bebas(x,z,tanah(x,z),R+.1)&&lantai(x,z,tanah(x,z))<tanah(x,z)+.2){a=[x,tanah(x,z),z];b=1;aman.l.length=0}}if(hypot(a[0]-me.x,a[2]-me.z)<8){me.x=a[0];me.y=me.ys=a[1];me.z=a[2];me.vx=me.vz=me.vy=0;me.udara=0;ev.bebas=1}aman.j=aman.s=0}}else if(hypot(me.x-x0,me.z-z0)>.02){aman.j=0;aman.s=0}
 me.ys=me.udara?me.y+(me.ys-me.y)*exp(-d*22):me.ys+(me.y-me.ys)*(1-exp(-d*15));if(abs(me.ys-me.y)>.6)me.ys=me.y;return ev};
const lerpk=(v,a,b)=>a+(b-a)*cl(v/5,0,1);
// path on foot: A* over half-metre squares
const cari=(x0,z0,x1,z1,boleh,batas=24000)=>{const S=.6,f=v=>Math.round(v/S),K=(i,j)=>(i+400)*1024+j+400,memo=new Map,ok=(i,j)=>{const k=K(i,j);let q=memo.get(k);if(q===undefined){q=boleh(i*S,j*S);memo.set(k,q)}return q};let a=f(x0),b=f(z0),c=f(x1),e=f(z1);if(!ok(c,e)){let g=0;for(let r=1;r<7&&!g;r++)for(let q=0;q<TAU&&!g;q+=PI/8){const i=c+Math.round(cos(q)*r),j=e+Math.round(sin(q)*r);if(ok(i,j)){c=i;e=j;g=1}}if(!g)return null}
 const buka=[[0,a,b]],G_=new Map([[K(a,b),0]]),dari=new Map,h=(i,j)=>hypot(i-c,j-e)*1.05;let n=0,akhir=null;const push=q=>{buka.push(q);let i=buka.length-1;while(i){const p=(i-1)>>1;if(buka[p][0]<=buka[i][0])break;[buka[p],buka[i]]=[buka[i],buka[p]];i=p}},pop=()=>{const t=buka[0],l=buka.pop();if(buka.length){buka[0]=l;let i=0;for(;;){let m=i,s=2*i+1;if(s<buka.length&&buka[s][0]<buka[m][0])m=s;s++;if(s<buka.length&&buka[s][0]<buka[m][0])m=s;if(m===i)break;[buka[m],buka[i]]=[buka[i],buka[m]];i=m}}return t},tutup=new Set;
 while(buka.length&&n++<batas){const[,i,j]=pop(),k=K(i,j);if(tutup.has(k))continue;tutup.add(k);if(i===c&&j===e){akhir=[i,j];break}for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const I=i+u,J=j+v,q=K(I,J);if(tutup.has(q)||!ok(I,J)||u&&v&&(!ok(i+u,j)||!ok(i,j+v)))continue;const g=G_.get(k)+hypot(u,v);if(g<(G_.get(q)??1e9)){G_.set(q,g);dari.set(q,[i,j]);push([g+h(I,J),I,J])}}}
 if(!akhir)return null;let P=[akhir],p=akhir;while((p=dari.get(K(...p))))P.push(p);P=P.reverse().map(([i,j])=>[i*S,j*S]);const lurus=(p,q)=>{const l=hypot(q[0]-p[0],q[1]-p[1]),n=Math.ceil(l/.3);for(let i=1;i<n;i++)if(!boleh(p[0]+(q[0]-p[0])*i/n,p[1]+(q[1]-p[1])*i/n))return 0;return 1},O=[P[0]];let i=0;while(i<P.length-1){let j=min(P.length-1,i+40);while(j>i+1&&!lurus(P[i],P[j]))j--;O.push(P[j]);i=j}return O};
// for the feet: the surface right under a sole
const lantaiKaki=(x,z)=>max(tanah(x,z),PD.pijak(x,z,me.y+.42,.04));
return{me,dekatHit,maju,lantaiKaki,taruh,tanah,lantai,lepas,bebas,cari,beda,R,TG,AIR}};
