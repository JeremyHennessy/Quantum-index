import assert from 'node:assert/strict';
const logadd=(x,y)=>{const m=Math.max(x,y);return m+Math.log1p(Math.exp(-Math.abs(x-y)));};
const lf=[0];for(let j=1;j<=501;j++)lf.push(lf.at(-1)+Math.log(j));
function logI(n,t){
 let term=n*Math.log(t/2)-lf[n],sum=term;
 for(let k=1;k<10000;k++){
  term+=2*Math.log(t/2)-Math.log(k)-Math.log(k+n);
  sum=logadd(sum,term);
  if(term<sum-42&&k>t/2) return sum;
 }
 throw Error('series did not converge');
}
let ratios=0,margins=0;
for(const beta of [1,1.1,2,2.9,4,8,19,36,64,100,125])for(const frac of [0.00001,0.01,0.04,0.25,0.5,0.95,1]){
 const t=16*beta*frac,first=logI(1,t);
 let prod=0;
 for(let n=1;n<=500;n++){
  const x=Math.min(n*(n+2)/beta,beta)/36;
  const actual=logI(n+1,t)-first;
  prod-=Math.log1p((n+0.5)/t);
  assert(actual<=prod+1e-8);
  assert(prod<=-x+1e-12);
  ratios++;
 }
}
for(const beta of [1,1.1,2,2.9,4,8,19,36,64,100,125,10000])for(let n=1;n<=1000;n++){
 const x=Math.min(n*(n+2)/beta,beta)/36;
 const p=(1+18*beta)*Math.exp(-18*beta);
 assert(p<=Math.exp(-beta));
 assert(p<=1/(1+Math.exp(x/2)));
 assert((1-p)*Math.exp(-x)+p<=Math.exp(-x/2)+1e-14);
 margins++;
}
console.log({besselSeriesRatios:ratios,conditionalTailMargins:margins});
