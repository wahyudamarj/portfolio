// Lighter stand-ins. A shadow, a reflection or a far away person doesn't need every triangle, so each heavy mesh also gets
// coarser triangle lists over the same vertices: neighbours closer than a few centimetres are drawn as one
// (for far away people only when they also sit close together on the texture).
window.RINGAN=({T,r,sc})=>{const L=[],cache=new Map;
 const kasar=(g,sel,warna)=>{const kk=sel+(warna?'w':'');let c=cache.get(g);if(!c)cache.set(g,c={});if(c[kk]!==undefined)return c[kk];const p=g.attributes.position,n=p.count,ix=g.index?.array,m=ix?ix.length:n;let H=1;while(H<n*2)H<<=1;const tab=new Int32Array(H).fill(-1),ka=new Int32Array(n),kb=new Int32Array(n),rep=new Uint32Array(n),q=1/sel,C=warna&&g.attributes.color,U=warna&&g.attributes.uv;
  for(let i=0;i<n;i++){const x=Math.round(p.getX(i)*q),y=Math.round(p.getY(i)*q),z=Math.round(p.getZ(i)*q);const a=(x&0x7fff)|(y<<15),b=z^(C?(C.getX(i)*6|0)*7919+(C.getY(i)*6|0)*104729+(C.getZ(i)*6|0)*1299709:0)^(U?(U.getX(i)*9|0)*15485863+(U.getY(i)*9|0)*32452843:0);let h=(Math.imul(a,73856093)^Math.imul(b,19349663))>>>0&(H-1);while(tab[h]>=0&&(ka[tab[h]]!==a||kb[tab[h]]!==b))h=h+1&(H-1);if(tab[h]<0){tab[h]=i;ka[i]=a;kb[i]=b}rep[i]=tab[h]}
  const out=[],A=(a,b,c)=>{a=rep[a];b=rep[b];c=rep[c];if(a!==b&&b!==c&&a!==c)out.push(a,b,c)};if(ix)for(let i=0;i<m;i+=3)A(ix[i],ix[i+1],ix[i+2]);else for(let i=0;i<m;i+=3)A(i,i+1,i+2);
  if(out.length>m*.72)return c[kk]=null;const k=new T.BufferGeometry;for(const a in g.attributes)k.setAttribute(a,g.attributes[a]);k.setIndex(new T.BufferAttribute(n>65535?new Uint32Array(out):new Uint16Array(out),1));k.boundingSphere=g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere);k.boundingBox=g.boundingBox;return c[kk]=k};
 const w=new T.Vector3;
 // sB cell for shadows, sJ cell for far away
 const daftar=(o,sB,sJ)=>{if(!o.geometry?.isBufferGeometry||o.geometry.isInstancedBufferGeometry||Array.isArray(o.material)||o.userData.rg)return;const g=o.geometry,n=(g.index?g.index.count:g.attributes.position.count)/3;if(n<600||g.groups.length>1||Object.keys(g.morphAttributes).length)return;const e={o,g,b:kasar(g,sB),j:sJ?kasar(g,sJ,1):null};o.userData.rg=e;if(e.b||e.j)L.push(e)};
 const semua=()=>sc.traverse(o=>{if(!o.isMesh)return;const s=o.isSkinnedMesh||o.userData.orang;daftar(o,o.userData.halus||(s?.032:.045),s&&!o.userData.halus?.022:0)});
 const pakai=k=>{for(const e of L)if(e[k])e.o.geometry=e[k]},pulang=()=>{for(const e of L)e.o.geometry=e.kini||e.g};
 const S=r.shadowMap.render;r.shadowMap.render=function(...a){if(L.length)pakai('b');S.apply(this,a);if(L.length)pulang()};let f=0;
 return{L,daftar,semua,cermin(on){on?pakai('b'):pulang()},jauh(cam){if(f++%6)return;for(const e of L)if(e.j){const d=w.setFromMatrixPosition(e.o.matrixWorld).distanceTo(cam.position)*cam.fov/50;e.kini=d>(e.kini?13:15)?e.j:null;e.o.geometry=e.kini||e.g}},
  hitung:()=>L.map(e=>{const t=g=>g?(g.index?g.index.count:g.attributes.position.count)/3|0:0;return[e.o.name||e.o.parent?.name||'-',t(e.g),t(e.b),t(e.j)]})}};
