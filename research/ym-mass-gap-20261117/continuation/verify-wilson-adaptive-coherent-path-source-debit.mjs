import assert from "node:assert/strict";
const mask=new Set(["0/1","2/6","3/11","4/12","5/7","8/10","9/13","14/15"]);
const parity=x=>x.reduce((s,n,j)=>s+((n&1)<<j),0);
function selected(x,i){const p=parity(x),q=p^(1<<i);return mask.has([Math.min(p,q),Math.max(p,q)].join("/"));}
let exact=0,numeric=0;
function eq(a,b){assert.equal(a,b);exact++;}
for(const L of [16,24,32]){
 const w=(x,i)=>x.map((y,j)=>(y+ +(i===j))%L),key=(x,i)=>x.join(",")+":"+i,count=L/8,G=new Set(),P=new Set(),loops=[];
 for(let u=0;u<count**4;u++){
  const x=Array.from({length:4},(_,j)=>8*(Math.floor(u/count**j)%count));
  const e=w(x,1);
  eq(selected(x,0),true);eq(selected(e,0),false);
  P.add(key(e,0));
  const loop=[];
  for(const j of [1,2]){
   const face=[[x,0],[x,j],[w(x,j),0],[w(x,0),j]];
   eq(face.filter(([q,k])=>selected(q,k)).length,1);
   for(const [q,k] of face.slice(1)){
    eq(selected(q,k),false);
    loop.push(key(q,k));
   }
  }
  eq(new Set(loop).size,6);
  for(const k of loop){eq(G.has(k),false);G.add(k);}
  loops.push([key(e,0),loop]);
 }
 for(const [u,links] of loops)eq(links.filter(k=>P.has(k)).join(";"),u);
 for(const v of P){
  const x=v.split(":")[0].split(",").map(Number);
  for(const j of [1,2,3]) {
   eq(P.has(key(w(x,j),0)),false);
   eq(P.has(key(x.map((q,k)=>(q-(j===k)+L)%L),0)),false);
  }
 }
}
eq(4900*416<9*64**3,true); // (14 * (5/3) * sqrt(416/64^3))^2 < 1
function simpson(f,N,a){let s=0;for(let i=0;i<=N;i++)s+=(i===0||i===N?1:i%2?4:2)*f(a*i/N);return s*a/(3*N);}
const caps=[];
for(const beta of [1,2,8,64,1024])for(const r of [0.005,0.02,1/64,0.1,0.3]){
  for(const k of [0,0.5,1,6*beta]){
   const sc=Math.sqrt(1+k),f=s=>s*s*Math.sqrt(Math.max(0,1-s*s/(4*sc*sc)))*Math.exp(-k*s*s/(2*sc*sc));
   const z=simpson(f,512,Math.min(2*sc,14)),num=simpson(f,256,r*sc/Math.sqrt(beta)),p=num/z;
   assert.ok(p<=26*r**3);numeric++;
   if(beta===1024&&k===6*beta&&r<0.03)caps.push([r,p/r**3]);
  }
}
console.log(JSON.stringify({exact,numeric,caps,rateBound:14*(5/3)*Math.sqrt(416/64**3)}));
