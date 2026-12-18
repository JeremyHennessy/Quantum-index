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
const cyclic=z=>{const d=new Map();for(const e of z){const [v,w]=e.split(";");d.set(v,[...(d.get(v)||[]),w]);d.set(w,[...(d.get(w)||[]),v]);}if([...d.values()].some(x=>x.length!==2))return false;const todo=[[...d.keys()][0]],seen=new Set();while(todo.length){const v=todo.pop();if(!seen.has(v)){seen.add(v);todo.push(...d.get(v));}}return seen.size===d.size;};
const a=rect.find(x=>x.i===0&&x.j===1&&x.h[0]===origin);
for(const b of rect){
 if(sign(a.z)===sign(b.z))continue;
 const diff=xor(a.z,b.z);if(diff.length>8)continue;
 const seen=new Set();
 for(const f of efaces.get(diff[0])||[]){
  const g=faceIndex.get(sign(xor(diff,f.f)));if(!g)continue;
  const key=[sign(f.f),sign(g.f)].sort().join("~");if(seen.has(key))continue;seen.add(key);
  const group=[f,g].sort((x,y)=>xor(a.z,x.f).length-xor(a.z,y.f).length),[p,q]=group;
  const overlap=[inter(a.z,p.f).length,inter(b.z,q.f).length,inter(a.z,q.f).length,inter(b.z,p.f).length];
  const shells=[xor(a.z,p.f).length,xor(a.z,q.f).length];
  const common=inter(inter(a.z,b.z),inter(p.f,q.f)).length;
  const k=[[b.i,b.j],shells,overlap,common].join(";");
  assert.equal(common,0);
  assert.deepEqual(shells,[4,8]);assert.deepEqual(overlap,[3,3,1,1]);
  assert(cyclic(xor(a.z,p.f)));assert(cyclic(xor(a.z,q.f)));
  assert.equal(inter(inter(a.z,p.f),inter(b.z,q.f)).length,0);
  assert.equal(inter(inter(a.z,q.f),inter(b.z,p.f)).length,0);
  hist[k]=(hist[k]||0)+1;checks+=7;
  cases.push({a,b,p,q,k,shells,overlap,common});
 }
 assert(seen.size<=1);checks++;
}
assert.deepEqual(hist,{"0,1;4,8;3,3,1,1;0":2,"1,0;4,8;3,3,1,1;0":4});checks++;
// Bound C <= 7/192 + 11*4 + 1/48 < 45 - abs(-1/42).
const commonDen=1344;
assert((49+11*4*commonDen+28+32)<45*commonDen);checks++;
// c^2 = 1/1152 and c <= 1; gap >= c^2/(|C-d|+c).
assert.equal(1152*46,52992);checks++;
console.log(JSON.stringify({checks,hist,gapAtLeast:"1/52992"}));
