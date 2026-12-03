import assert from 'node:assert/strict';
const add=(u,v)=>u.map((x,i)=>x+v[i]);
const sc=(c,u)=>u.map(x=>c*x);
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const det=(u,v,w)=>u[0]*(v[1]*w[2]-v[2]*w[1])+u[1]*(v[2]*w[0]-v[0]*w[2])+u[2]*(v[0]*w[1]-v[1]*w[0]);
const norm2=u=>u.reduce((s,x)=>s+x*x,0);
const empty=()=>[0,0,0,0];
const I=[1,0,0,0], fac=[1,1,2,6,24];
let seed=10522, checks=0, numerical=0,denominators=0;
const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%9-4;};
for(let j=0;j<1200;j++){
 const word=Array.from({length:2+j%5},()=>[rnd(),rnd(),rnd()]);
 let poly=[I,...Array.from({length:4},empty)];
 let sum=[0,0,0],l3=0;
 for(let k=0;k<word.length;k++){
  const v=word[k];sum=add(sum,v);
  for(let i=0;i<k;i++)for(let h=i+1;h<k;h++)l3+=det(word[i],word[h],v);
  const pow=[I];for(let d=1;d<=4;d++)pow.push(mul(pow.at(-1),[0,...v]));
  poly=poly.map((_,d)=>{let ans=empty();for(let i=0;i<=d;i++)ans=add(ans,sc(1/fac[i],mul(poly[d-i],pow[i])));return ans;});
 }
 assert(Math.abs(-poly[2][0]-norm2(sum)/2)<1e-10);
 assert(Math.abs(-poly[3][0]-l3)<1e-10);
 assert(Math.abs(poly[1][0])<1e-14);
 const t=0.0003;
 function exact(s){
  return 1-word.reduce((q,v)=>{const r=Math.sqrt(norm2(v));const fac=r>0?Math.sin(s*r)/r:s;return mul(q,[Math.cos(s*r),...sc(fac,v)]);},I)[0];
 }
 for(const sign of [1,-1]){
  const s=sign*t, approx=-s*s*(poly[2][0]+s*poly[3][0]+s*s*poly[4][0]);
  assert(Math.abs(exact(s)-approx)<5e-13);
  numerical++;
 }
 checks++;
}
const r=z=>1+z/2-Math.sqrt((1+z/2)**2-1),weights=[3,3,4,5,5,5,5,7,7].map(r);
for(let d=3;d<=17;d+=2)for(let i=0;i<9;i++)for(let j=i+1;j<9;j++)for(let k=j+1;k<9;k++){
 const ratio=weights[i]*weights[j]*weights[k]*weights[0]**(d-3);
 assert(ratio<=r(3)**2*r(4)+1e-15);denominators++;
}
console.log({exactLowOrderQuaternionChecks:checks,numericQuarticChecks:numerical,oddSectorDenominatorChecks:denominators});
