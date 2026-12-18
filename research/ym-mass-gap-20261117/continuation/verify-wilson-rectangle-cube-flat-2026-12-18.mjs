import assert from "node:assert/strict";
const V=(x,y,z)=>[x,y,z].join(","),C=v=>v.split(",").map(Number),add=(v,i,k=1)=>{const a=C(v);a[i]+=k;return V(...a);};
const eid=(a,b)=>a<b?a+";"+b:b+";"+a, sign=z=>[...z].sort().join("|");
const edgeSeq=h=>h.map((a,i)=>eid(a,h[(i+1)%h.length]));
const xor=(a,b)=>a.filter(x=>!b.includes(x)).concat(b.filter(x=>!a.includes(x)));
const inter=(a,b)=>a.filter(x=>b.includes(x));
const origin=V(0,0,0), axes=[0,1,2],cube=[];
for(let x=0;x<2;x++)for(let y=0;y<2;y++)for(let z=0;z<2;z++)cube.push(V(x,y,z));
const chairs=new Map();
function walk(h){
 const v=h.at(-1);
 if(h.length===6){
  const z=edgeSeq(h),missing=cube.filter(q=>!h.includes(q)),w=C(missing[0]),q=C(missing[1]);
  if(C(v).reduce((d,x,i)=>d+Math.abs(x-C(h[0])[i]),0)!==1||w.filter((x,i)=>x!==q[i]).length!==1)return;
  chairs.set(sign(z),{h,z,t:w.findIndex((x,i)=>x!==q[i]),missing});return;
 }
 for(const i of axes)for(const k of [-1,1]){
  const w=add(v,i,k);if(cube.includes(w)&&!h.includes(w)&&w>=h[0])walk([...h,w]);
 }
}
for(const v of cube)walk([v]);
const efaces=new Map(),faceIndex=new Map(),rect=[];
for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)for(let z=-3;z<=3;z++){
 const v=V(x,y,z);
 for(const i of axes)for(const j of axes)if(i!==j){
  const a=add(v,i),b=add(a,i),c=add(b,j),d=add(a,j),e=add(v,j);
  if(i<j){const h=[v,a,d,e],f=edgeSeq(h);faceIndex.set(sign(f),{h,f});for(const t of f)efaces.set(t,[...(efaces.get(t)||[]),{h,f}]);}
  const h=[v,a,b,c,d,e];rect.push({h,z:edgeSeq(h),i,j});
 }
}
assert.equal(chairs.size,12);
const hist={}, cases=[];let checks=1;
const cycle=z=>{const d=new Map();for(const e of z)for(const v of e.split(";"))d.set(v,(d.get(v)||0)+1);return [...d.values()].every(v=>v===2);};
for(const a of chairs.values())for(const b of rect){
 const diff=xor(a.z,b.z);if(diff.length>8)continue;
 const seen=new Set();
 for(const f of efaces.get(diff[0])||[]){
  const g=faceIndex.get(sign(xor(diff,f.f)));if(!g)continue;
  const key=[sign(f.f),sign(g.f)].sort().join("~");if(seen.has(key))continue;seen.add(key);
  const group=[f,g].sort((x,y)=>xor(a.z,x.f).length-xor(a.z,y.f).length),[p,q]=group;
  const overlap=[inter(a.z,p.f).length,inter(b.z,q.f).length,inter(a.z,q.f).length,inter(b.z,p.f).length];
  const shells=[xor(a.z,p.f).length,xor(a.z,q.f).length];
  const common=inter(inter(a.z,b.z),inter(p.f,q.f)).length;
  const k=[a.t===b.i?"long":a.t===b.j?"short":"normal",shells,overlap,common].join(";");
  assert.equal(common,0);assert(cycle(xor(a.z,p.f)));checks+=2;
  if(shells[1]===8){assert(cycle(xor(a.z,q.f)));checks++;}
  if(shells[1]===10){assert.equal(inter(p.f,q.f).length,1);assert.equal(overlap[2]+overlap[3],0);checks+=2;}
  hist[k]=(hist[k]||0)+1;
  cases.push({a,b,p,q,k,shells,overlap,common});
 }
 assert(seen.size<=1);checks++;
}
assert.deepEqual(hist,{"short;4,10;3,3,0,0;0":24,"long;4,8;3,3,1,1;0":48,"short;4,8;3,3,1,1;0":24});checks++;
for(const a of chairs.values())for(const i of axes){
 const tuples=cases.filter(x=>x.a===a&&x.b.i===i&&x.shells[1]===10);
 assert.equal(tuples.length,i===a.t?0:1);if(tuples.length)assert.equal(tuples[0].b.j,a.t);checks+=2;
}
// On E_g, j -> sum_i a_ij composed with the column-constant isometry
// is sqrt(2) I. Compute the integral Gram in units where columns have norm sqrt(2).
const v=[[1,-1,0],[1,1,-2]],coord=axes.flatMap(i=>axes.filter(j=>j!==i).map(j=>[i,j]));
for(const a of v)for(const b of v){let aa=0,bb=0;for(const [,j] of coord)aa+=a[j]*b[j];for(const j of axes)bb+=a[j]*b[j];assert.equal(aa,2*bb);checks++;}
for(const e of cases.filter(x=>x.shells[1]===10)){
 const {a,b}=e, t=a.t,i=b.i,j=3-t-i, miss=C(a.missing[0]),s_i=2*miss[i]-1,s_j=2*miss[j]-1,anchor=C(b.h[0]);
 assert.equal(b.j,t);assert.equal(anchor[t],0);assert.equal(anchor[i],-(1+s_i)/2||0);assert.equal(anchor[j],(1-s_j)/2);checks+=4;
}
const norm=z=>Math.hypot(...z);
const grid=[-1.5,-0.8,-0.01,0,0.02,0.75,1.5], vlist=[[1,0,0],[0,1,0],[0,0,1],[1,1,1],[1,-1,1],[1,1,-1],[1,-2,3],[12,1,2],[1,2,-12]];
for(const x of grid)for(const y of grid)for(const z of grid){
 const k=[x,y,z],K=Math.max(...k.map(Math.abs));
 for(const a of vlist){
  const u=[],o=[];
  for(const t of axes){const [i,j]=axes.filter(b=>b!==t),[ci,cj]=[Math.cos(k[i]/2),Math.cos(k[j]/2)], [si,sj]=[Math.sin(k[i]/2),Math.sin(k[j]/2)];
   u.push(a[t]*ci*cj);o.push(a[t]*ci*sj,a[t]*si*cj);
  }
  const mean=u.reduce((s,b)=>s+b,0)/3;
  const actual=norm([...u.map(x=>x-mean),...o]);
  assert(actual+1e-12>=K*norm(a)/(4*Math.SQRT2*Math.PI));checks++;
 }
}
console.log(JSON.stringify({checks,hist,nonzero:"1/96",perShortAxisDark:1}));
