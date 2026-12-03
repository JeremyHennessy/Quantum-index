import assert from 'node:assert/strict';
const add=(x,y)=>Math.max(x,y)+Math.log1p(Math.exp(-Math.abs(x-y)));
function law(β,b,t){
 let term=0,logZ=0,entries=[0];
 for(let k=0;k<2000;k++){
  term+=Math.log(4*t*β**b.length)-Math.log(k+1)-b.reduce((s,v)=>s+Math.log(4+2*v+2*k),0);
  entries.push(term);logZ=add(logZ,term);
  if(term<logZ-45){
   const p=entries.map(x=>Math.exp(x-logZ));
   const μ=p.reduce((s,x,j)=>s+x*j,0),σ=p.reduce((s,x,j)=>s+x*(j-μ)**2,0);
   return {logZ,p,σ};
  }
 }
 throw Error('nonconvergent');
}
let variances=0,hellinger=0,angles=0;
for(const β of [1,4,12,30,90,180])for(const mult of [0,.1,.4,1,3,8])for(const a of [.2,.4,.65,1]){
 const b=[0,1,2,3].map(i=>Math.floor(β*mult)+i);
 const P=law(β,b,a);assert(P.σ>1e-7);variances++;
 const mid=law(β,b,Math.sqrt(a*.8)),Q=law(β,b,.8);
 const aff=P.p.reduce((s,x,k)=>s+Math.sqrt(x*(Q.p[k]||0)),0);
 assert(Math.abs(Math.log(aff)-(mid.logZ-(P.logZ+Q.logZ)/2))<1e-10);
 if(a!==.8)assert(aff<1);hellinger++;
}
for(const β of [1.5,3,7,20,100,1000])for(let i=0;i<20;i++){
 const x=.025*i/Math.sqrt(β),y=x+.1/Math.sqrt(β);
 assert(Math.abs(Math.cos(x)**2-Math.cos(y)**2)>=.003/β);angles++;
}
console.log({countFamilyVarianceChecks:variances,conditionalHellingerChecks:hellinger,thermalMismatchChecks:angles});
