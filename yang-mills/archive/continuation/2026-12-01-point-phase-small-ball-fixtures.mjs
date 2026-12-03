// Finite-window hidden selected phase and explicit small-ball inequalities.
let checked=0;
for(const delta of [.1,.01,1e-4,1e-8])for(let j=0;j<=128;j++){
 const t=j/16,lo=.2,hi=2,b=.4;
 const avg=delta/2*Math.exp(-lo*t)+(1-delta/2)*Math.exp(-hi*t);
 if(Math.abs(avg-Math.exp(-hi*t))>delta/2+1e-14)throw Error("hidden phase");
 for(const rho of [delta/4,delta/2,.25]){
  const omega=Math.min(1,rho/delta),minMass=rho;
  if(omega+Math.exp(b*t)*avg/minMass<1-1e-13)throw Error("window screen");
  checked++;
 }
}
console.log(JSON.stringify({checked}));