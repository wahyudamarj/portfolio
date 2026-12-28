// Lighter stand-ins. A shadow, a reflection or a far away person doesn't need every triangle, so each heavy mesh also gets
// coarser triangle lists over the same vertices: neighbours closer than a few centimetres are drawn as one
// (for far away people only when they also sit close together on the texture).
window.RINGAN=({T,r,sc})=>{const L=[],cache=new Map;
 const kasar=(g,sel,warna)=>{const kk=sel+(warna?'w':'');let c=cache.get(g);if(!c)cache.set(g,c={});if(c[kk]!==undefined)return c[kk];const p=g.attributes.position,n=p.count,ix=g.index?.array,m=ix?ix.length:n;let H=1;while(H<n*2)H<<=1;const tab=new Int32Array(H).fill(-1),ka=new Int32Array(n),kb=new Int32Array(n),rep=new Uint32Array(n),q=1/sel,C=warna&&g.attributes.color,U=warna&&g.attributes.uv;
  // cloth repeats its picture many times over: there a wider step on the texture is still the same spot
  let uu=9,uw=9;if(U){let a=1e9,b=-1e9,c=1e9,d=-1e9;for(let i=0;i<n;i+=3){const x=U.getX(i),y=U.getY(i);a=Math.min(a,x);b=Math.max(b,x);c=Math.min(c,y);d=Math.max(d,y)}uu=9/Math.max(1,b-a);uw=9/Math.max(1,d-c)}
  for(let i=0;i<n;i++){const x=Math.round(p.getX(i)*q),y=Math.round(p.getY(i)*q),z=Math.round(p.getZ(i)*q);const a=(x&0x7fff)|(y<<15),b=z^(C?(C.getX(i)*6|0)*7919+(C.getY(i)*6|0)*104729+(C.getZ(i)*6|0)*1299709:0)^(U?(U.getX(i)*uu|0)*15485863+(U.getY(i)*uw|0)*32452843:0);let h=(Math.imul(a,73856093)^Math.imul(b,19349663))>>>0&(H-1);while(tab[h]>=0&&(ka[tab[h]]!==a||kb[tab[h]]!==b))h=h+1&(H-1);if(tab[h]<0){tab[h]=i;ka[i]=a;kb[i]=b}rep[i]=tab[h]}
  const out=[],A=(a,b,c)=>{a=rep[a];b=rep[b];c=rep[c];if(a!==b&&b!==c&&a!==c)out.push(a,b,c)};if(ix)for(let i=0;i<m;i+=3)A(ix[i],ix[i+1],ix[i+2]);else for(let i=0;i<m;i+=3)A(i,i+1,i+2);
  if(out.length>m*.72)return c[kk]=null;const k=new T.BufferGeometry;for(const a in g.attributes)k.setAttribute(a,g.attributes[a]);k.setIndex(new T.BufferAttribute(n>65535?new Uint32Array(out):new Uint16Array(out),1));k.boundingSphere=g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere);k.boundingBox=g.boundingBox;return c[kk]=k};
 const w=new T.Vector3;
 // sB cell for shadows, sJ cell for far away
 const daftar=(o,sB,sJ)=>{if(!o.geometry?.isBufferGeometry||o.geometry.isInstancedBufferGeometry||Array.isArray(o.material)||o.userData.rg)return;const g=o.geometry,n=(g.index?g.index.count:g.attributes.position.count)/3;if(n<600||g.groups.length>1||Object.keys(g.morphAttributes).length)return;const orang=o.isSkinnedMesh||o.userData.orang,e={o,g,b:kasar(g,sB),j:sJ?kasar(g,sJ,1)||kasar(g,.034,1):null,jj:sJ&&n>900?kasar(g,.05,1):null,m:o.userData.halus?(n>4000?kasar(g,.006,1):null):sJ&&n>1500?kasar(g,.012,1):null,h:o.userData.halus,s:o.userData.sedang||null,orang,cs:o.castShadow};
  // buildings and furniture: two coarser versions for when they stand far off
  if(!orang&&!o.isInstancedMesh&&!sJ&&n>2500&&!o.userData.halus&&g.attributes.color){e.j=kasar(g,.07,1);e.jj=kasar(g,.17,1);if(!g.boundingSphere)g.computeBoundingSphere();e.R=g.boundingSphere.radius}
  o.userData.rg=e;if(e.b||e.j||e.s||e.m)L.push(e)};
 const semua=()=>sc.traverse(o=>{if(!o.isMesh)return;const s=o.isSkinnedMesh||o.userData.orang;daftar(o,o.userData.halus||(s?.032:.045),s&&!o.userData.halus?.022:0)});
 const pakai=k=>{for(const e of L)if(e[k])e.o.geometry=e[k]},pulang=()=>{for(const e of L)e.o.geometry=e.kini||e.g};
 const S=r.shadowMap.render;r.shadowMap.render=function(...a){if(L.length)pakai('b');S.apply(this,a);if(L.length)pulang()};let f=0;
 return{L,daftar,semua,cermin(on){on?pakai('b'):pulang()},jauh(cam,k=1){if(f++%6)return;for(const e of L){if(e.orang){const d=w.setFromMatrixPosition(e.o.matrixWorld).distanceTo(cam.position)*cam.fov/50,h=e.kini?.88:1;e.kini=e.h?(e.m&&d>3.2*h?e.m:null):e.jj&&d>33*k*h?e.jj:e.j&&d>19*k*h?e.j:e.m&&d>10*k*h?e.m:e.s&&d>7.5*k*h?e.s:null;if(e.cs&&!e.h)e.o.castShadow=d<26*k}
   else if(e.R){const d=(w.copy(e.g.boundingSphere.center).applyMatrix4(e.o.matrixWorld).distanceTo(cam.position)-e.R)*cam.fov/50,h=e.kini?.9:1;e.kini=e.jj&&d>75*k*h?e.jj:e.j&&d>26*k*h?e.j:null}else continue;e.o.geometry=e.kini||e.g}},
  hitung:()=>L.map(e=>{const t=g=>g?(g.index?g.index.count:g.attributes.position.count)/3|0:0;return[e.o.name||e.o.parent?.name||'-',t(e.g),t(e.b),t(e.j)]})}};
