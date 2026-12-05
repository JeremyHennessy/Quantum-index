import assert from 'node:assert/strict';
// Radial Haar integrals of the shifted quaternion field, using a stable
// exponential removed at the maximum, and the same unit-S^3 convention.
function bath(b) {
 const N=8192; let a=0, m=0;
 for(let j=0;j<N;j++){
  const t=Math.PI*(j+0.5)/N,s=Math.sin(t/2),y=Math.exp(-2*b*s*s)*Math.sin(t)**2;
  a+=y; m+=y*2*s*s;
 }
 return [a,m/a]; // first entry lacks only the common Haar quadrature constant
}
let errors0=[],errors1=[],cases=0;
const s=1/4;
for(const beta of [64,256,1024,4096]){
 let e0=0,e1=0;
 for(const d of [2,3,4,5,6])for(const u of [0,0.8,1.7,2.7])for(const v of [-0.4,0.4,1.0]){
  let z=1, y=0;
  for(let i=1;i<d;i++){
   const a=(u+v*i)/Math.sqrt(beta); z+=Math.cos(a); y+=Math.sin(a);
  }
  const h=Math.hypot(z,y), j=Math.hypot(z+s,y);
  const [A]=bath(beta*h), [B,Q]=bath(beta*j);
  const H=j+h+s;
  const l=beta*y*y/(h+z);
  const tilted=Math.exp(-2*s*l/H)*B/A;
  const mark=tilted*beta*(y*y/(j*(j+z+s))+(z+s)/j*Q);
  const P=(d/(d+s))**1.5*Math.exp(-s*l/(d+s));
  const R=P*(1.5/(d+s)+d*l/(d+s)**2);
  e0=Math.max(e0,Math.abs(tilted-P));e1=Math.max(e1,Math.abs(mark-R));
  cases++;
 }
 errors0.push(e0);errors1.push(e1);
}
for(const e of [errors0,errors1])assert(e.every((x,i)=>i===0||x<e[i-1]/2));
console.log({cases,errors0,errors1});
