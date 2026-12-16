import assert from "node:assert/strict";
let count=0;const ok=x=>{assert.ok(x);count++};
const choose=(n,r)=>{let b=1n;for(let j=1n;j<=BigInt(r);j++)b=b*(BigInt(n)-j+1n)/j;return b};
for (let V=3;V<=18;V++)for(let M=10;M<=38;M++){
 const beta=Math.log(V)/6+1.3,c=.75,t0=.12;
 const t=Math.max(t0,Math.log(V/M)/6),u=beta-c-t;
 ok(u>0);
 let trade=0,tail=0;
 for(let k=0;k<=V;k++)for(let h=0;h+k<=V;h++){
  const w=Number(choose(V,k)*choose(V-k,h)),e=6*k+9*h;
  trade+=w*Math.exp(-t*e);
  if(e>=M)tail+=w*Math.exp(-(beta-c)*e);
 }
 ok(tail<=Math.exp(-u*M)*trade*(1+1e-12));
 ok(Math.log(trade)<=2*V*Math.exp(-6*t)+1e-12);
}
for(const ell of [2,4,7])for(const N of [10**4,10**6,10**8])for(let k=1;k<=18;k++){
 const V=N*ell**3,p=1/(V+1),theta=ell**-3;
 let d=k*Math.log(N*p/theta)+(N-k)*Math.log1p(-p)+theta;
 for(let j=0;j<k;j++)d+=Math.log1p(-j/N);
 ok(Math.abs(d)<(k*k+1)/N);
}
for(const eps of [.1,.4,1,3])for(const beta of [10,50,100,500,1e4,1e8]){
 const M=Math.ceil(2*(18+eps)*beta/Math.log(beta))/2;
 ok(M>= (18+eps)*beta/Math.log(beta)&&M<(18+eps)*beta/Math.log(beta)+.500001);
 const vv=20*beta;
 const xlog=-vv, s=Math.log(M)/6-xlog/6;
 ok(Math.abs((vv-M*s)-((M/6-1)*xlog-(M/6)*Math.log(M)))<1e-12*(1+Math.abs(vv-M*s)));
}
console.log(JSON.stringify({checks:count}));