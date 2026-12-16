import assert from "node:assert/strict";
let checks=0;const ok=x=>{assert.ok(x);checks++;};
for(let a=2;a<=15;a++)for(let d=1;d<=a;d++){
 const mx=2*a*a/d+2*a+2*d, n=Math.max(0,Math.round(a/d)-1);
 const e=a*(4*n+6)-d*2*n*(n+2);
 ok(e<=mx+1e-12&&e>=mx-d/2-1e-12);
 for(let t=0;t<18;t++){
  const y=[1+t,1+(t*3+2)%13,1+(t*7)%11,1+(t*4+5)%17];
  const x=y.reduce((s,v)=>s+a*(v+.5)-d*(v*v-1)/2,0);
  const lost=mx-x, exact=y.reduce((s,v)=>s+d*(v-a/d)**2/2,0);
  ok(Math.abs(lost-exact)<1e-9&&lost>=-1e-9);
 }
}
for(let order=0;order<=30;order++){
 let u=Array(order+2).fill(0n);u[0]=1n;
 for(let j=0;j<order;j++){u=u.map((_,q)=>(u[q-1]??0n)+(u[q+1]??0n));}
 ok(u[order]===1n&&u[order+1]===0n);
 ok(u.reduce((a,b)=>a+b,0n)<=2n**BigInt(order));
 for(let q=0;q<u.length;q++)if((q+order)%2)ok(u[q]===0n);
}
for(const a of [.01,.04,.3])for(const s of [.02,.1,.5,1]){
 let last=-Infinity;
 for(const n of [2000,4000,8000,16000]){
  let logF=0;for(let k=1;k<=n;k++)logF+=Math.log(k);
  const logLower=a*2*n*(n+2)+n*Math.log(s/2/n)-logF-2*(n+2);
  ok(logLower>last&&logLower>0);last=logLower;
 }
}
console.log(JSON.stringify({checks}));