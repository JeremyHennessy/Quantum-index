import assert from "node:assert/strict";
let n=0,max=0;
for(const delta of [0.2,0.35,0.5]) for(const tail of [24,36,56]){
 const N=Math.ceil(tail/delta);
 const w=Array.from({length:2*N+1},(_,i)=>{const s=Math.exp((i-N)*delta);return [s,delta/Math.PI*Math.sqrt(s)/(1+s)];});
 const total=w.reduce((z,[,a])=>z+a,0);
 assert(Math.abs(total-1)<=6*Math.exp(-tail/2)+1e-12);n++;
 for(const x of [0,1e-45,1e-16,1, ...Array.from({length:256},(_,k)=> k/255), ...Array.from({length:256},(_,k)=>10**(-k/8))]){
   const v=w.reduce((z,[s,a])=>z+a*(1-x)*s/(x+s),0);
   const err=Math.abs(v-(1-Math.sqrt(x)));max=Math.max(max,err);
   assert(err<=6*Math.exp(-tail/2)+1e-12);n++;
 }
}
// Uniform reversible transition T=P0+(1/4)Pv+(1/8)Pw, v=(3,-4,1).
// T_ij= (1/8)I + (7/8)P0 + (1/8)Pv, common denominator 624.
const v=[3n,-4n,1n],sqrtx=[0n,1n,2n],x=[0n,1n,4n];
const dot=(u,w)=>u.reduce((z,y,i)=>z+y*w[i],0n);
assert(dot(v,[1n,1n,1n])===0n&&dot(v,x)===0n&&dot(v,sqrtx)!==0n);n++;
const B=v.map((a,i)=>v.map((b,j)=>(i===j?78n:0n)+182n+3n*a*b));
for(let i=0;i<3;i++){
 assert(B[i].every(x=>x>0n)&&B[i].reduce((x,y)=>x+y,0n)===624n);n++;
 assert(dot(B[i],v)===156n*v[i]);n++;
}
console.log(JSON.stringify({checks:n,max_error:max}));
