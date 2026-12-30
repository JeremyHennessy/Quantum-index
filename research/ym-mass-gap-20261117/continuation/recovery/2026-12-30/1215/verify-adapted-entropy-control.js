// Analytically solvable binary Gaussian observation; deterministic quadratures corroborate entropy identity.
const p=y=>{const z=Math.exp(-2*Math.abs(y));return y>=0?1/(1+z):z/(1+z)},entropy=q=>-(q>0?q*Math.log(q):0)-(q<1?(1-q)*Math.log(1-q):0);
function eff(t){if(t===0)return {h:Math.log(2),f:1,v:.25};let a=0,b=0,c=0,zsum=0;const h=.01;
 for(let k=-900;k<=900;k++){let z=k*h,w=Math.exp(-z*z/2)/Math.sqrt(2*Math.PI)*h,q=p(t+Math.sqrt(t)*z);a+=w*entropy(q);b+=w*4*q*(1-q);c+=w*q*(1-q);zsum+=w}
 return {h:a/zsum,f:b/zsum,v:c/zsum}
}
let checks=0,summary=[];
for(let T of [.1,.5,1,2,4,8,16]){
 let N=1000,dt=T/N,s=0;for(let i=0;i<=N;i++){let f=eff(i*dt).f;s+=(i===0||i===N?1:i%2?4:2)*f}
 let v=eff(T),lhs=s*dt/3,rhs=2*(Math.log(2)-v.h);if(Math.abs(lhs-rhs)>2e-5)throw Error("entropy identity");checks++;
 summary.push({T,integralFisher:lhs,entropyTwiceDrop:rhs,remainingPosteriorVariance:v.v,terminalBitCovariance:1});
}
console.log(JSON.stringify({checks,summary,scope:"binary Gaussian observation entropy budget quadrature, fixed latent source covariance remains 1; analytic filtering identity separate"}));
