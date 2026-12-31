// Small things the wind and the rain leave behind: pebbles along the verge and the river, fallen leaves on the road.
// Thousands of places are worked out once. Only the ones around the player are drawn, all in two calls.
window.SERAK=({T,toon,sc,CH,SMALL,gy,near,rivD,rivX,RP,RT,larang})=>{
let s=90210;const R=()=>(s=s*16807%2147483647)/2147483647,H=8,peta=[new Map,new Map];
const taruh=(j,x,z,k,c)=>{const y=gy(x,z),q=Math.floor(x/H)+'_'+Math.floor(z/H);let L=peta[j].get(q);if(!L)peta[j].set(q,L=[]);L.push([x,y,z,k,R()*6.283,(R()-.5)*.7,(R()-.5)*.7,c])};
const BATU=['#dccdb6','#b9b2bb','#f0e2c6','#cdb9a4','#e2d4bf','#a9abb8'],DAUN=['#d98a2e','#c8562c','#e6b445','#9ab04a','#b5803a'];
// spread the work over many frames: a short piece each time
const N=RP.length,NB=SMALL?5:9;let i=0,z0=-110;const cicil=()=>{const a=performance.now();
 while(i<N&&performance.now()-a<1.6){const p=RP[i],t=RT[i];for(let k=0;k<NB;k++){const sd=R()<.5?1:-1,o=(2.75+Math.pow(R(),1.7)*2.1)*sd,x=p.x-t.z*o+(R()-.5)*.6,z=p.z+t.x*o+(R()-.5)*.6,d=near(x,z)[1];if(d<2.72||rivD(x,z)<5.2||larang(x,z))continue;taruh(0,x,z,.03+Math.pow(R(),3)*.085,BATU[R()*6|0])}
  // leaves lie in drifts, not evenly
  if(Math.sin(i*.21)+Math.sin(i*.083+2)>.35)for(let k=0;k<(SMALL?3:6);k++){const sd=R()<.5?1:-1,o=(1.5+R()*2.9)*sd,x=p.x-t.z*o+(R()-.5),z=p.z+t.x*o+(R()-.5);if(rivD(x,z)<5||larang(x,z))continue;taruh(1,x,z,.07+R()*.06,DAUN[R()*5|0])}i++}
 while(i>=N&&z0<110&&performance.now()-a<1.6){for(const sd of[-1,1]){const kel=Math.sin(z0*.55+sd)+Math.sin(z0*.23+sd*2.1);for(let k=0;k<(SMALL?4:9);k++){if(kel<-.2+R()*.9)continue;const z=z0+R()*1.4,x=rivX(z)+sd*(5.25+Math.pow(R(),2.2)*1.5);if(near(x,z)[1]<3.4)continue;taruh(0,x,z,.025+Math.pow(R(),4)*.13,BATU[R()*6|0])}}z0+=1.4}
 return i>=N&&z0>=110};
const putih=g=>{const n=g.attributes.position.count;g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(n*3).fill(1),3));g.deleteAttribute('uv');return g};
const batu=(()=>{const g=new T.IcosahedronGeometry(1,0),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.16*Math.sin(x*5+z*3)+.12*Math.sin(z*7+y*4);p.setXYZ(i,x*k*1.15,(y*k)*.62,z*k)}g.computeVertexNormals();
 // half flat, half round: a pebble, not a die
 const n=g.attributes.normal;for(let i=0;i<p.count;i++){const l=Math.hypot(p.getX(i),p.getY(i)*1.5,p.getZ(i)),a=[n.getX(i)*.45+p.getX(i)/l*.45,n.getY(i)*.45+p.getY(i)*1.5/l*.45+.75,n.getZ(i)*.45+p.getZ(i)/l*.45],q=Math.hypot(...a);n.setXYZ(i,a[0]/q,a[1]/q,a[2]/q)}return putih(g)})();
const daun=(()=>{const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute([-1,.02,0, -.25,.22,.46, -.25,.05,0, -.25,.22,-.46, .55,.16,.30, .55,.04,0, .55,.16,-.30, 1.15,.12,0],3));g.setAttribute('normal',new T.Float32BufferAttribute([0,1,0, 0,.92,-.38, 0,1,0, 0,.92,.38, 0,.94,-.33, 0,1,0, 0,.94,.33, 0,1,0],3));g.setIndex([0,1,2,0,2,3,2,1,4,2,4,5,2,5,6,2,6,3,5,4,7,5,7,6]);return putih(g)})();
const MX=[SMALL?420:1100,SMALL?160:420],JR=SMALL?15:22,mt=toon({side:T.DoubleSide});mt.defines={RINGAN:1};
const O=[batu,daun].map((g,j)=>{const o=new T.InstancedMesh(g,mt,MX[j]);o.count=0;o.frustumCulled=false;o.receiveShadow=true;o.setColorAt(0,new T.Color);o.instanceMatrix.setUsage(T.DynamicDrawUsage);sc.add(o);CH.hide.push(o);return o});
const M=new T.Matrix4,q=new T.Quaternion,e=new T.Euler,v=new T.Vector3,w=new T.Vector3,c=new T.Color;let px=1e9,pz=1e9,jadi=0;
const isi=(x,z)=>{px=x;pz=z;const n=Math.ceil(JR/H),a=Math.floor(x/H),b=Math.floor(z/H);O.forEach((o,j)=>{let k=0;for(let d=0;d<=n&&k<MX[j];d++)for(let u=-d;u<=d;u++)for(let t=-d;t<=d;t++){if(Math.max(Math.abs(u),Math.abs(t))!==d)continue;const L=peta[j].get((a+u)+'_'+(b+t));if(L)for(const p of L){if(k>=MX[j])break;const r=Math.hypot(p[0]-x,p[2]-z);if(r>JR)continue;const f=Math.min(1,(JR-r)/5)*p[3];M.compose(v.set(p[0],p[1]+(j?.012:p[3]*.16),p[2]),q.setFromEuler(e.set(j?p[5]*.5:p[5],p[4],j?p[6]*.5:p[6])),w.setScalar(f));o.setMatrixAt(k,M);o.setColorAt(k,c.set(p[7]));k++}}o.count=k;o.instanceMatrix.needsUpdate=true;o.instanceColor.needsUpdate=true})};
return{O,upd(x,z){if(!jadi){if(cicil())jadi=1;else return}if(Math.hypot(x-px,z-pz)>2.4)isi(x,z)}}};
