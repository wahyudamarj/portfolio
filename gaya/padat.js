// What is solid and what is not. Walls, posts, fences, tables, people and trunks stop the bicycle; leaves, grass, petals, smoke,
// cloth, light and string do not. The solid map is drawn from the real models, not from guessed boxes.
window.PADAT=T=>{const A=100,C=.2,N=A*2/C,G=new Uint8Array(N*N),VC=.5,VN=A*2/VC,VH=30,X=new Uint8Array(VN*VN*VH),v=[0,1,2].map(()=>new T.Vector3);
// for walking: every 20 cm square remembers, in 6 cm layers from -0.5 to 3.5 m, where something solid is
const L0=new Uint32Array(N*N),L1=new Uint32Array(N*N),DY=.0625,Y0=-.5,bit=(o,k)=>{if(k<0||k>63)return;if(k<32)L0[o]|=1<<k;else L1[o]|=1<<(k-32)};
const cel=(x,z)=>{const i=Math.floor((x+A)/C),j=Math.floor((z+A)/C);return i<0||j<0||i>=N||j>=N?-1:j*N+i},vox=(x,y,z)=>{const i=Math.floor((x+A)/VC),j=Math.floor((z+A)/VC),k=Math.floor(y/VC);return i<0||j<0||k<0||i>=VN||j>=VN||k>=VH?-1:(k*VN+j)*VN+i};
// geometry -> map. lo..hi is the height above the ground that a bicycle and its rider would hit
const isi=(g,m,{jenis=1,dasar=0,lo=.16,hi=1.95,kamera=1,padatL=1}={})=>{const p=g.attributes.position,ix=g.index?.array,n=ix?ix.length:p.count;for(let i=0;i<n;i+=3){for(let e=0;e<3;e++)v[e].fromBufferAttribute(p,ix?ix[i+e]:i+e).applyMatrix4(m);const[a,b,c]=v,l=Math.max(a.distanceTo(b),b.distanceTo(c),c.distanceTo(a)),s=Math.max(1,Math.ceil(l/.17));for(let q=0;q<=s;q++)for(let w=0;w<=s-q;w++){const f=q/s,h=w/s,k=1-f-h,x=a.x*k+b.x*f+c.x*h,y=a.y*k+b.y*f+c.y*h-dasar,z=a.z*k+b.z*f+c.z*h;if(padatL){const o=cel(x,z);if(o>=0)bit(o,Math.floor((y+dasar-Y0)/DY))}if(y>lo&&y<hi){const o=cel(x,z);if(o>=0&&!G[o])G[o]=jenis}if(kamera&&y>.6){const o=vox(x,y+dasar,z);if(o>=0)X[o]=1}}}};
const lapis=(o,a,b)=>{for(let k=Math.floor((a-Y0)/DY);k<(b-Y0)/DY;k++)bit(o,k)};
const lingkar=(x,z,r,jenis=2,tinggi=0)=>{for(let a=-r;a<=r+C;a+=C)for(let b=-r;b<=r+C;b+=C)if(Math.hypot(a,b)<=r+.05){const o=cel(x+a,z+b);if(o>=0){if(!G[o])G[o]=jenis;if(tinggi)lapis(o,-.1,tinggi)}}};
const kotak=(x,z,ry,x0,x1,z0,z1,jenis=4,tinggi=1.9)=>{const c=Math.cos(ry),s=Math.sin(ry);for(let a=x0;a<=x1;a+=C*.7)for(let b=z0;b<=z1;b+=C*.7){const o=cel(x+a*c+b*s,z-a*s+b*c);if(o>=0){if(!G[o])G[o]=jenis;if(tinggi)lapis(o,-.1,tinggi)}}};
// leafy crown: only the camera cares
const tajuk=(x,y,z,r)=>{for(let a=-r;a<=r;a+=VC)for(let b=-r;b<=r;b+=VC)for(let c=-r;c<=r;c+=VC)if(a*a+b*b+c*c<r*r){const o=vox(x+a,y+b,z+c);if(o>=0&&!X[o])X[o]=2}};
const di=(x,z)=>{const o=cel(x,z);return o<0?0:G[o]};
// the bicycle: front wheel, saddle, back wheel, and handlebar width
const sepeda=(x,z,h)=>{const s=Math.sin(h),c=Math.cos(h);for(const f of[.95,.5,0,-.45,-.8])for(const w of f===.5?[-.3,0,.3]:f===0?[-.24,.24]:[0]){const k=di(x+s*f+c*w,z+c*f-s*w);if(k)return k}return 0};
// how far the camera can go from the rider before something is in the way
const bebas=(a,b)=>{const l=a.distanceTo(b),n=Math.ceil(l/.35);for(let i=3;i<=n;i++){const t=i/n,o=vox(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,a.z+(b.z-a.z)*t);if(o>=0&&X[o])return Math.max(1.7/l,(i-1.6)/n)}return 1};
// mask of the layers between two heights
const mask=(a,b)=>{let i=Math.max(0,Math.floor((a-Y0)/DY)),j=Math.min(63,Math.floor((b-Y0)/DY)),lo=0,hi=0;if(j<i)return[0,0];for(let k=i;k<=j;k++)k<32?lo|=1<<k:hi|=1<<(k-32);return[lo,hi]};
// how to get out of what is solid between two heights around a body of radius r: [x,z] or null
const dorong=(x,z,r,a,b)=>{const[m,h]=mask(a,b),i0=Math.floor((x-r+A)/C),i1=Math.floor((x+r+A)/C),j0=Math.floor((z-r+A)/C),j1=Math.floor((z+r+A)/C);let bx=0,bz=0,bd=1e-4,n=0;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(i<0||j<0||i>=N||j>=N)continue;const o=j*N+i;if(!(L0[o]&m)&&!(L1[o]&h))continue;const X=i*C-A,Z=j*C-A,cx=Math.min(X+C,Math.max(X,x)),cz=Math.min(Z+C,Math.max(Z,z));let dx=x-cx,dz=z-cz,l=Math.hypot(dx,dz);if(l>=r)continue;if(l<1e-5){dx=x-X-C/2;dz=z-Z-C/2;const q=Math.hypot(dx,dz)||1;dx/=q;dz/=q;const p=r+C*.5-q;if(p>bd){bd=p;bx=dx*p;bz=dz*p}n++;continue}const p=r-l;if(p>bd){bd=p;bx=dx/l*p;bz=dz/l*p}n++}return n?[bx,bz]:null};
// highest surface one can stand on, not above y
const pijak=(x,z,y,r=.13)=>{let best=-9;for(const[a,b]of[[0,0],[r,0],[-r,0],[0,r],[0,-r]]){const o=cel(x+a,z+b);if(o<0)continue;let k=Math.min(63,Math.floor((y-Y0)/DY)-1);if(k<0||!(L0[o]|L1[o]))continue;for(;k>=0;k--)if(k<32?L0[o]>>>k&1:L1[o]>>>(k-32)&1){best=Math.max(best,(k+1)*DY+Y0);break}}return best};
const atap=(x,z,y0,y1)=>{const[m,h]=mask(y0,y1),o=cel(x,z);return o>=0&&!!((L0[o]&m)|(L1[o]&h))};
return{dorong,pijak,atap,L0,L1,isi,lingkar,kotak,tajuk,di,sepeda,bebas,G,N,C,A,X,vox}};
