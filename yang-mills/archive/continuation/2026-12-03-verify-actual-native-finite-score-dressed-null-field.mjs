import assert from "node:assert/strict";
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,[a,b]);
for(let k=0;k<32;k++){
 const N=18, dat=[];
 const w=(x,y,h)=>Math.exp(.8*Math.cos(x)+.4*Math.sin(y)+.3*Math.cos(h)+.6*Math.cos(x-h)-.5*Math.sin(y-h));
 const M=(x,h)=>Math.sin(x+h)+.2*Math.cos(2*x), U=(y,h)=>Math.cos(y-2*h)+.3*Math.sin(3*y);
 const a=2*Math.PI*(k%8+1)/N,b=2*Math.PI*((3*k)%8+1)/N;
 let Z=0;
 for(let i=0;i<N;i++)for(let j=0;j<N;j++)for(let h0=0;h0<N;h0++){
  const [x,y,h]=[i,j,h0].map(v=>2*Math.PI*v/N),d=w(x,y,h);Z+=d;
  const l=(w(x+a,y,h)+w(x-a,y,h))/d-2, r=(w(x,y+b,h)+w(x,y-b,h))/d-2;
  const f=M(x+a,h)+M(x-a,h)-2*M(x,h),g=U(y+b,h)+U(y-b,h)-2*U(y,h);
  dat.push([d,l,r,f,g,M(x,h),U(y,h),Math.cos(h)+Math.cos(y)]);
 }
 const E=f=>dat.reduce((s,x)=>s+x[0]*f(x),0)/Z;
 close(E(row=>row[1]*row[7]),0);
 close(E(row=>row[1]*row[5]*row[7]),E(row=>row[3]*row[7]));
 close(E(row=>row[2]*row[6]),E(row=>row[4]));
 close(E(row=>row[1]*row[2]*row[5]*row[6]),E(row=>row[3]*row[4]));
}
console.log("PASS: 32 same-marginal finite compact flow tests (contact, marked one-leg and joint marks).");
