import assert from "node:assert/strict";
let checks=0;const ok=x=>{assert.ok(x);++checks};
const add=([a,b],[c,d])=>[a*d+c*b,b*d],mul=([a,b],[c,d])=>[a*c,b*d],eq=([a,b],[c,d])=>a*d===c*b,div=([a,b],[c,d])=>[a*d,b*c];
const pow=(a,n)=>a**BigInt(n), pc=n=>n.toString(2).split("1").length-1;
// The conditional spin sum z=(3+t)/2 with t symbolic rational Boltzmann factors;
// the counterterm contributes z_inf/z, where z_inf=2 at e^-m=1/2.
for(let L=2;L<=12;L++){
 const totals=Array.from({length:L},()=>0n);
 for(let mask=0;mask<2**L;mask++){
  let overall=[1n,pow(3n,pc(mask))];
  for(let i=0;i<L;i++){
   let r=1;while(r<L&&!(mask&(1<<((i+r)%L))))r++;
   const t=r===L?[1n,1n]:[BigInt(r+2),BigInt(r+3)];
   const z=add([3n,2n],mul([1n,2n],t));
   overall=mul(overall,mul(div([2n,1n],z),z));
   if(i===0)totals[r-1]+=pow(3n,L-pc(mask));
   if(i===0&&r<L){
    const delta=add([1n,1n],[-t[0],t[1]]);
    ok(eq(div(mul([1n,2n],delta),z),div(delta,add([3n,1n],t))));
   }
  }
  ok(eq(overall,[pow(2n,L),pow(3n,pc(mask))]));
 }
 for(let r=1;r<L;r++)ok(totals[r-1]*pow(4n,r)===pow(3n,r-1)*pow(4n,L));
 ok(totals[L-1]*pow(4n,L-1)===pow(3n,L-1)*pow(4n,L));
}
for(let b=2n;b<=80n;b++)for(let a=1n;a<b;a++){
 // Dyadic reciprocal-power ratio has exact cross-multiplied criterion.
 const R=[3n*b**4n,4n*a**4n];
 for(let i=1;i<=3;i++)ok(eq([pow(3n,i)*pow(b,4*i),pow(4n,i)*pow(a,4*i)],[pow(R[0],i),pow(R[1],i)]));
}
console.log(checks+" exact arithmetic checks; analytic Gibbs and locality arguments are separate.");
