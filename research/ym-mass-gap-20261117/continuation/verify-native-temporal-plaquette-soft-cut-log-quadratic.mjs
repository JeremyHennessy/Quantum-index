import assert from 'node:assert/strict';
function s(n,x){
 let v=1,y=1;
 for(let j=1;j<10000;j++){
  v*=x*x/(4*j*(n+j)); y+=v;
  if(v<1e-19*y)break;
 }
 return y;
}
const g=(b,x)=>x/(b+Math.hypot(b,x));
let num=0,exact=0;
for(const beta of [1,1.25,2,3,5,8,13,21,34,55,89,144,233,377]){
 for(let n=0;n<450;n++){
  const nu=n+1,w=n*(n+2)/(beta+n+1);
  const q=beta*s(nu+1,beta)/(2*(nu+1)*s(nu,beta));
  const d=beta*(1-q)-n;
  assert(q>=g(n+2,beta)-2e-12&&q<=g(n+1.5,beta)+2e-12);
  assert(Math.abs(d)<=6*(1+w));num+=2;
 }
}
const rank=7;
let state=20261205;
const rnd=n=>((state=(Math.imul(state,1664525)+1013904223)>>>0)>>>7)%n;
for(let k=0;k<3000;k++){
 const d=Array.from({length:rank},()=>BigInt(rnd(23)-11));
 const q=Array.from({length:rank},()=>BigInt(rnd(2)));
 const R=Array.from({length:rank},()=>Array.from({length:rank},()=>BigInt(rnd(13)-6)));
 for(let i=0;i<rank;i++)for(let j=0;j<rank;j++){
  let a=0n,b=0n,c=0n;
  for(let l=0;l<rank;l++){const v=R[l][i]*d[l]*R[l][j];a+=v;b+=(1n-q[l])*v;c+=q[l]*v;}
  assert(a-b===c);exact++;
 }
}
console.log(exact+" exact signed-cut matrix checks and "+num+" numerical Bessel envelope checks");
