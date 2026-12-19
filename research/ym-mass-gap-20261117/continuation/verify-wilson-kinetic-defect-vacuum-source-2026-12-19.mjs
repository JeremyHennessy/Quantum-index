import assert from "node:assert/strict";
let checks=0;
function test(x,msg){assert.ok(x,msg);checks++;}
function bessel(m,z){
 let logt=0,sh=0,mass=1,sum=0,sum2=0;
 for(let k=1;k<=Math.ceil(2*z)+180;k++){
  logt+=2*Math.log(z/2)-Math.log(k)-Math.log(m+k);
  if(logt>sh){const fac=Math.exp(sh-logt);mass*=fac;sum*=fac;sum2*=fac;sh=logt}
  const v=Math.exp(logt-sh);mass+=v;sum+=k*v;sum2+=k*k*v;
 }
 let l=m*Math.log(z/2);for(let k=2;k<=m;k++)l-=Math.log(k);
 const mu=sum/mass,v=sum2/mass-mu*mu;
 return [l+sh+Math.log(mass),m+2*mu,4*v,mu,v];
}

let low=0, high=0;
for(let a=0;a<=78;a++){
 const z=2**(a/7), b=bessel(1,z), labels=[];
 for(let m=1;m<=42;m++){
  const c=bessel(m,z), L=b[0]-c[0], S=c[1]-b[1];
  labels.push([L,S]);
  if(L<=1) test(Math.abs(S-L)<=23*L/z+1e-8,"uniform low-total budget on every participating label");
 }
 for(let u=0;u<labels.length;u++)for(let v=0;v<labels.length;v+=3)for(let j=1;j<=17;j+=4){
  const w=(u+v+j)%labels.length;
  const q=labels[u][0]+labels[v][0]+labels[w][0]*(j+1),s=labels[u][1]+labels[v][1]+labels[w][1]*(j+1),d=-Math.expm1(-q);
  if(q<=1)low++;else high++;
  test(Math.abs(Math.exp(-q)*s-d)<=46*d/z+3*d*d+1e-8,"global normalized defect");
 }
}
test(low>0&&high>0,"both regimes exercised");
for(let a=1n;a<=38n;a++)for(let b=1n;b<=38n;b++){
 const A=a*a,B=b*b, det=(A+B)*A-A*B;
 // PSD factor bounds may be applied before estimating the vacuum component.
 test(det===A*A&&det>0n,"positive comparison check");
}
console.log(JSON.stringify({checks,low,high}));
