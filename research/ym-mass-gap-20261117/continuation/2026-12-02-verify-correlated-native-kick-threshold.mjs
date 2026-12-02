import assert from "node:assert/strict";
let count=0, state=96631;
const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
const eq=(a,b)=>{assert.ok(Math.abs(a-b)<=1e-9*(1+Math.abs(a)+Math.abs(b)));count++};
const dot=(a,b)=>a.reduce((z,x,j)=>z+x*b[j],0);
for(let trial=0;trial<12;trial++){
 const variances=Array.from({length:4},()=>.1+2*rnd());
 const pairs=[];
 for(let e=0;e<4;e++)for(let f=e+1;f<4;f++)
   pairs.push({e,f,A:Array.from({length:3},()=>Array.from({length:3},()=>2*rnd()-1))});
 const expect=pairs.reduce((a,{e,f,A})=>a+variances[e]*variances[f]*A.flat().reduce((r,x)=>r+x*x,0),0);
 let energy=0;
 for(let k=0;k<2**12;k++){
  const xs=variances.map((v,i)=>Array.from({length:3},(_,j)=>Math.sqrt(v)*(((k>>(3*i+j))&1)?1:-1)));
  const l=pairs.reduce((r,{e,f,A})=>r+dot(xs[e],A.map(t=>dot(t,xs[f]))),0);
  energy+=l*l/(2**12);
 }
 eq(energy,expect);
}
const base=[1]; const alt=[Math.sqrt(.5),Math.sqrt(1.5)];
for(const a of [.002,.004,.008,.016,.032,.064])
 for(const M of [4,20,100,1000]) for(const l of [1,4,16]){
  const A=base.reduce((z,r)=>z+Math.sin(a*r)**4,0)/base.length;
  const B=alt.reduce((z,r)=>z+Math.sin(a*r)**4,0)/alt.length;
  const r=(B-A)/a**4;
  assert.ok(.23<r && r<.26);count++;
  const T=M*l*a*a;
  eq((M*l/4)**2*(B-A),T*T*r/16);
 }
for(const d of [4,6,8,10,12]){
 const alpha=2-2/(d-1);
 eq(2*d-4-alpha*(d-1),0);
}
console.log(count+" cross-covariance and coherent-threshold checks passed");
