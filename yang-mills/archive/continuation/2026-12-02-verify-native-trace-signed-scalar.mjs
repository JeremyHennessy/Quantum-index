import assert from "node:assert/strict";
let n=0;const ok=x=>{assert.ok(x);n++;};
const pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([i,j]);
for(let i=0;i<6;i++)for(let j=0;j<6;j++){
 let v=0;for(let k=0;k<16;k++){const p=b=>b.reduce((r,t)=>r*((k>>t)&1?-1:1),1);v+=p(pairs[i])*p(pairs[j]);}
 ok(v===(i===j?16:0));
}
for(const a of [.005,.012,.025,.1])for(const z of [.2,.6,1.1,2]){
 const K=x=>x[0]*x[0]+2*x[0]*x[1]-3*x[1]*x[1];
 const x=[z*a*a,z*a*a+z*a**3], y=[z*a*a,z*a*a];
 ok(K(y)===0||Math.abs(K(y))<1e-15);
 ok(Math.abs(K(x))<5*z*z*a**5);
}
console.log(n+" scalar-invariant and coherent symbol checks");
