import assert from 'node:assert/strict';
const lf=[0];for(let i=1;i<=255;i++)lf.push(lf.at(-1)+Math.log(i));
const la=(x,y)=>Math.max(x,y)+Math.log1p(Math.exp(-Math.abs(x-y)));
function logI(n,t){
 let v=n*Math.log(t/2)-lf[n],s=v;
 for(let k=1;k<=5000;k++){
  v+=2*Math.log(t/2)-Math.log(k)-Math.log(k+n);
  s=la(s,v);
  if(k>=t/2&&v<s-44)return s;
 }
 throw Error('convergence');
}
let modes=0,clocks=0;
for(const t of [.14,1,1.2,2,4,15,26,78,130,250,400,800])for(let n=0;n<160;n++){
 const x=Math.exp(logI(n+2,t)-logI(n+1,t)),g=n/t+x;
 assert(g>=1-1.5/t-2e-11);
 assert(x<=1/(1+(n+1.5)/t)+2e-11);
 modes++;
}
for(const beta of [2,20,100,800,10000])for(let d=1;d<=8;d++)for(const c of [.2,.4,.9,1,2,5]){
 const k=Math.ceil(c*beta),loss=-Math.expm1(-k*Math.log1p(1.5/(d*beta)));
 assert(loss>0&&loss<=Math.min(1,k*1.5/beta));
 clocks++;
}
console.log({oneLinkFourierChecks:modes,shortClockChecks:clocks});
