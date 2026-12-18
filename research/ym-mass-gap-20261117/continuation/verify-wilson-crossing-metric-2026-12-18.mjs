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

const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g]};
const plus=([a,b],[c,d])=>Q(a*d+c*b,b*d),times=([a,b],[c,d])=>Q(a*c,b*d), inv=([a,b])=>Q(b,a),minus=(a,b)=>plus(a,times(Q(-1),b));
const sum=(...a)=>a.reduce(plus,Q(0)),prod=(...a)=>a.reduce(times,Q(1));
const x=Q(8539,20505),Y=minus(Q(1),times(x,x)),alpha=Q(193,1344),beta=Q(-31,1344);
const omega=prod(Q(1,18432),Y,plus(inv(alpha),prod(Q(3),inv(beta))));
const C0=prod(Q(2),omega,inv(minus(prod(Q(1,48),plus(Q(1),x)),prod(Q(2),omega))));
const Cmet=minus(prod(plus(Q(1),x),plus(Q(1,12),prod(C0,Q(1,6)))),prod(Y,plus(Q(1),C0),inv(alpha),Q(1,576)));
const s2=minus(prod(C0,sum(Q(7,192),prod(x,Q(1,48)),Q(1,42))),minus(prod(omega,plus(Q(1),C0)),prod(Q(1,96),plus(Q(1),x))));

const ps=(v)=>C(v).reduce((a,b)=>a+b);
const vs=[[1,-1,0],[1,1,-2],[-3,5,-2]];
for(const b of vs){
 const f=(i,t)=>b[i]-b[3-i-t];
 for(const a of chairs.values()){
  const pol=new Map(),w=C(a.missing[0]),t=a.t;
  for(const u of cases.filter(x=>x.a===a)){const j=ps(u.b.h[0]);pol.set(j,(pol.get(j)||0)+(u.shells[1]===8?8:5)*f(u.b.i,u.b.j));}
  const odd=axes.filter(j=>j!==t).reduce((n,j)=>n+(2*w[j]-1)*b[j],0);
  const expected=new Map([[0,24*b[t]],[1,12*(b[t]+odd)],[-1,12*(b[t]-odd)]]);
  for(const j of new Set([...pol.keys(),...expected.keys()])){assert.equal(pol.get(j)||0,expected.get(j)||0);checks++;}
 }
 const ref=rect.find(r=>r.h[0]===origin&&r.i===0&&r.j===1);
 const witnesses=[];
 for(const r of rect){
  const diff=xor(ref.z,r.z);if(!diff.length||diff.length>8)continue;
  const k=new Set();
  for(const p of efaces.get(diff[0])||[]){const q=faceIndex.get(sign(xor(diff,p.f)));if(q)k.add([sign(p.f),sign(q.f)].sort().join("~"));}
  if(k.size){assert.equal(k.size,1);witnesses.push([r.i,r.j,C(r.h[0])]);checks++;}
 }
 assert.deepEqual(witnesses.map(JSON.stringify).sort(),[[0,1,[-1,0,0]],[0,1,[1,0,0]],...[-1,0].flatMap(j=>[0,1].map(i=>[1,0,[i,j,0]]))].map(JSON.stringify).sort());checks++;
 const coords=axes.flatMap(i=>axes.filter(t=>t!==i).map(t=>[i,t]));
 const bn=b.reduce((n,z)=>n+z*z,0);
 assert.equal(coords.reduce((s,[i,t])=>s+b[t]*f(i,t),0),0);checks++;
 assert.equal(coords.reduce((s,[i,t])=>s+b[t]*f(t,i),0),3*bn);checks++;
}
assert.equal(s2.join("/"),"0/1");
assert.equal(C0.join("/"),"-7672/28177");
assert.equal(Cmet.join("/"),"8952813/192589795");checks+=3;
console.log(JSON.stringify({checks,geometry:Object.keys(hist),mu:C0.join("/"),mixedMetricPerDirectionNormSquared:Cmet.join("/")}));
