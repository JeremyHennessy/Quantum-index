import assert from "node:assert/strict";
let checks=0;const check=x=>{assert(x);checks++};
const parity=x=>{let p=0;while(x){p^=x&1;x>>=1}return p;};
for(const L of [2,3,4,7,16]){
 const shift=(x,i)=>x.map((t,k)=>k===i?(t+1)%L:t);
 const t=(g,x,i,h)=>((g>>i)&1)&&x[i]===h;
 for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let k=0;k<L;k++){
  const x=[i,j,k];
  for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)for(let g=0;g<8;g++){
   for(const h of [0,L-1]){
    check((t(g,x,a,h)^t(g,shift(x,a),b,h)^t(g,shift(x,b),a,h)^t(g,x,b,h))===0);
   }
  }
 }
 for(let g=0;g<8;g++) for(let a=0;a<3;a++) for(let h=0;h<L;h++){
  let p=0;for(let j=0;j<L;j++){let x=[0,0,0];x[a]=j;p^=t(g,x,a,h)}check(p===((g>>a)&1));
 }
}
for(let k=0;k<33;k++){
 const Z=Array.from({length:8},(_,a)=>BigInt((a+1)*(k+3)+(a===0?2000:0)));
 const Zall=Z.reduce((a,b)=>a+b,0n);
 const twist=Array.from({length:8},(_,g)=>Z.reduce((s,x,a)=>s+(parity(a&g)?-x:x),0n));
 check(twist[0]===Zall);
 for(let a=0;a<8;a++)check(twist.reduce((s,x,g)=>s+(parity(a&g)?-x:x),0n)===8n*Z[a]);
 check(twist.reduce((s,x)=>s+Zall-x,0n)===8n*(Zall-Z[0]));
}
console.log("Exact lattice-center and twist-trace checks: "+checks);