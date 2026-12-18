import assert from "node:assert/strict";
const pi=Math.PI;
let checks=0;
function close(x,y,t){
 assert(Math.abs(x-y)<=t*Math.max(1e-100,Math.abs(y)),JSON.stringify({x,y,t}));checks++;
}
function sums(a,twisted){
 let d=0,m=0;
 for(let k=-160;k<=160;k++){
  const h=k+(twisted?0.5:0),r=pi*pi*h*h;
  const v=Math.exp(-r/a);d+=v;m+=r*v/(a*a);
 }
 return [d,m];
}
function direct(a,twisted){
 let d=0,m=0;
 for(let k=-160;k<=160;k++){
  const v=(twisted&&Math.abs(k)%2?-1:1)*Math.exp(-a*k*k);
  d+=v;m+=k*k*v;
 }
 return [d,m];
}
for(let i=0;i<=120;i++){
 const a=0.24+i*0.04,[D,M]=direct(a,false),[Tw,Tm]=direct(a,true),[d,dp]=sums(a,false),[c,cp]=sums(a,true);
 const tau=c/d,tp=cp/d-c*dp/(d*d);
 close(D,Math.sqrt(pi/a)*d,1e-13);close(Tw/D,tau,2e-9);
 close(-Tm/D+Tw*M/(D*D),tp,2e-9);
 const me=(M+Tm)/(D+Tw),m=M/D,p=1-((1+tau)/2)**3;
 close(m-me,tp/(1+tau),3e-10);
 close(m,1/(2*a)-dp/d,2e-10);
 let components=0;
 for(let k=0;k<8;k++){
  let z=1;
  for(let j=0;j<3;j++)z*=((k>>j)&1)?(1-tau)/2:(1+tau)/2;
  if(k!==0)components+=z;
 }
 close(components,p,1e-13);
}
for(let i=0;i<130;i++){
 const a=0.09+i*0.001,[d]=sums(a,false),[c]=sums(a,true);
 close(c/d,2*Math.exp(-pi*pi/(4*a)),3e-15);
}
console.log("Compact Maxwell toron/Poisson checks: "+checks);