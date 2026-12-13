import assert from "node:assert/strict";
// Exact graph/partition witness, independent of the Wilson normalization lemma.
const pow=(a,n)=>BigInt(a)**BigInt(n);
const prod=(xs)=>xs.reduce((a,b)=>a*b,1n);
const graph=(faces,k)=>{
 const N=k.map((_,j)=>new Set([j]));
 for(const f of faces) for(const j of f) for(const i of f) N[j].add(i);
 const M=N.map(row=>Math.max(...[...row].map(i=>k[i])));
 const B=N.map(row=>Math.max(...[...row].map(i=>M[i])));
 return {N,M,B};
};
let partitions=0, blockChecks=0, repChecks=0, ratioChecks=0, rankSumChecks=0, spectralChecks=0;
for(const [faces,k] of [
 [[[0,1]], [1,4]],
 [[[0,1],[1,2]],[1,1,3]],
 [[[0,1,2],[2,3],[3,4]],[2,0,1,2,1]],
 [[[0,1],[1,2],[2,3],[3,4],[4,0]],[1,2,0,0,2]],
 [[[0],[1],[2]],[1,2,3]],
 [[[0,1],[1,2],[2,3]],[0,1,1,4]],
 [[[0,1,2],[1,2,3]],[1,1,2,1]]
]){
 const {N,M,B}=graph(faces,k), D1=Math.max(...N.map(n=>n.size));
 const slots=k.flatMap((p,j)=>Array(2*p).fill(j)), n=slots.length;
 const den=prod(slots.map(j=>BigInt(M[j])));
 let numerator=0n;
 const table=new Map();
 function pay(g){
  if(g.length<2)return;
  const key=g.map(i=>slots[i]).join(",");
  if(table.has(key))return;
  table.set(key,true);
  const js=g.map(i=>slots[i]);
  const factor=prod(js.slice(1).map(j=>BigInt(M[j])));
  for(const beta of [1,2,7,71,256]){
   const rhs=prod(js.map(j=>BigInt(B[j]*(beta+B[j]))));
   assert.ok(BigInt(beta)**2n*factor**2n<=rhs);
   blockChecks++;
  }
 }
 function loop(i,blocks){
  if(i===n){
   const w=prod(blocks.map(b=>BigInt(M[slots[b[0]]])));
   numerator+=w;partitions++;return;
  }
  for(const g of blocks){
   const js=g.map(a=>slots[a]);
   if(!js.every(x=>x===slots[i])&&!faces.some(face=>face.includes(slots[i])&&js.every(j=>face.includes(j))))continue;
   g.push(i);pay(g);loop(i+1,blocks);g.pop();
  }
  blocks.push([i]);loop(i+1,blocks);blocks.pop();
 }
 loop(0,[]);
 assert.ok(numerator<=den*pow(4*D1,n));repChecks++;
}
for(let d=1;d<=8;d++)for(let n=2;n<=35;n++){
 const faces=Array.from({length:n},(_,i)=>Array.from({length:Math.min(d+1,n-i)},(_,j)=>i+j));
 for(let rot=0;rot<4;rot++){
  const k=Array.from({length:n},(_,i)=>[0,1,2,5,27,97][(i*i+13*i+4*rot+i*rot)%6]);
  const {N,M,B}=graph(faces,k), R=Math.max(...N.map((row,i)=>new Set([...row].flatMap(j=>[...N[j]])).size));
  const debit=k.reduce((a,q,j)=>a+(q?B[j]-q:0),0), sum=k.reduce((a,x)=>a+x,0);
  assert.ok(debit<=(R-1)*sum);rankSumChecks++;
  for(const beta of [1,10,100,1000]){
   for(let j=0;j<k.length;j++)if(k[j]){
    const q=k[j], b=B[j];
    assert.ok(pow(b*(beta+b),q)<=pow(q*(beta+q),q)*pow(3,2*(b-q)));
    ratioChecks++;
   }
  }
 }
}
const d=3,k0=2,C=7,c0=1/128;
for(const beta of [1,2,13,89,1000,100000]){
 for(const mult of [1,2,5,9,30,120,300]){
  const r=mult*Math.sqrt(beta), rho=r*r/(beta+r), k=Math.floor(c0*rho);
  if(k>=k0){assert.ok(C*k*(beta+k)<=r*r/4);spectralChecks++;}
  assert.ok(rho+1e-12>=mult/2);
 }
}
let unequal=0; for(const L of [2,4,16,32,128]){
 const pressure=Array.from({length:L},(_,i)=>L/(i+1));
 const joint=pressure.reduce((a,z)=>a+z,0);
 const common=Math.max(...pressure.map((z,j)=>(j+1)*z));
 assert.ok(joint>common);
 assert.equal(Math.round(common),L);
 unequal++;
}
// Shared-face U(1)^3 control. Fourier mode (p,q-p,-q) has coefficient
// I_p(b) I_q(c), although all three single-coordinate marginals are uniform.
function Bessel(n,b){
 let t=1;for(let j=1;j<=n;j++)t*=b/(2*j);
 let s=t;for(let k=1;k<=100;k++){t*=b*b/(4*k*(k+n));s+=t;if(t<=1e-16*s)break}
 return s;
}
let rotorChecks=0;
for(const [b,c] of [[0.7,1.1],[2,3],[4,1.4]]){
 for(const [p,q] of [[1,2],[2,1],[3,5],[5,3]]){
  const want=Bessel(p,b)*Bessel(q,c)/(Bessel(0,b)*Bessel(0,c));
  let num=0,den=0;
  for(let i=0;i<72;i++)for(let j=0;j<72;j++){
   const u=2*Math.PI*i/72,v=2*Math.PI*j/72, w=Math.exp(b*Math.cos(u)+c*Math.cos(v));
   den+=w;num+=w*Math.cos(p*u+q*v);
  }
  assert.ok(want>0&&Math.abs(num/den-want)<2e-12);
  rotorChecks++;
 }
}
console.log(JSON.stringify({partitions,blockChecks,repChecks,ratioChecks,rankSumChecks,spectralChecks,unequal,rotorChecks}));
