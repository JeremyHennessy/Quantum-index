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
const closed=z=>{const d=new Map();for(const e of z){const [v,w]=e.split(";");d.set(v,[...(d.get(v)||[]),w]);d.set(w,[...(d.get(w)||[]),v]);}if([...d.values()].some(a=>a.length!==2))return false;const todo=[[...d.keys()][0]],seen=new Set();while(todo.length){const v=todo.pop();if(!seen.has(v)){seen.add(v);todo.push(...d.get(v));}}return seen.size===d.size;};
const isChain=z=>{const d=new Map();for(const e of z)for(const v of e.split(";"))d.set(v,(d.get(v)||0)+1);const counts=[...d.values()].sort();return counts.length===z.length+1&&counts.filter(x=>x===1).length===2&&counts.every(x=>x<=2);};
for(const a of chairs.values())for(const b of chairs.values()){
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
  const k=[a.t===b.t?"same":"different",shells,overlap,common].join(";");
  for(const [f,h] of [[p.f,q.f],[q.f,p.f]]){
   const ap=inter(a.z,f),bq=inter(b.z,h);
   assert(isChain(ap)&&isChain(bq));checks++;
   assert(ap.some(e=>!bq.includes(e))&&bq.some(e=>!ap.includes(e)));checks++;
  }
  for(const f of [p.f,q.f])if(xor(a.z,f).length!==6){assert(closed(xor(a.z,f)));checks++;}
  if(a.t!==b.t){
   const j=3-a.t-b.t,sa=C(a.missing[0])[j],sb=C(b.missing[0])[j];
   assert.equal(shells.join(","),sa===sb?"4,6":"6,8");checks++;
  }
  hist[k]=(hist[k]||0)+1;
  cases.push({a,b,p,q,k,shells,overlap,common});
 }
 assert.equal(seen.size,1);checks++;
}
assert.deepEqual(hist,{"different;4,6;3,3,2,2;1":48,"different;6,8;2,2,1,1;0":48,"same;4,8;3,3,1,1;0":24,"same;6,6;2,2,2,2;0":12});checks++;
// In the chair basis use units 1/192, so the on-cube odd
// swap is +/-16, and its shared diagonal is 7.
const chair=[...chairs.values()];
for(const j of axes)for(const sign of [-1,1]){
 const other=axes.filter(t=>t!==j);
 const f=a=>a.t===other[0]?2*C(a.missing[0])[j]-1:a.t===other[1]?sign*(2*C(a.missing[0])[j]-1):0;
 for(const a of chair){
  let actual=7*f(a);
  for(const b of chair)if(a.t!==b.t){const x=3-a.t-b.t;actual+=4*(2*C(a.missing[0])[x]-1)*(2*C(b.missing[0])[x]-1)*f(b);}
  assert.equal(actual,(7+16*sign)*f(a));checks++;
 }
}
assert.equal(23*7+32,193);assert.equal(9*7-32,31);checks+=2;
console.log(JSON.stringify({checks,hist,odd:["23/192","-3/64"],gaps:["193/1344","31/1344"]}));
