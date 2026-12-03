import assert from 'node:assert/strict';
const calc=L=>{
 const e=Array.from({length:L},(_,k)=>4*Math.sin(Math.PI*k/L)**2);
 let sum=0;
 for(let a=0;a<L;a++)for(let b=0;b<L;b++)for(let c=0;c<L;c++)if(a||b||c)sum+=1/(e[a]+e[b]+e[c]);
 return sum/L**3;
};
let greens=0,moments=0,perturbations=0;
for(let l=4;l<=64;l+=2){assert(calc(l)<.3);greens++;}
for(let d=4;d<=50;d++){
 const n=d*(d+1)/2-1,b=1/d,variance=(1-b)**2/n;
 assert(Math.abs(variance-(3/(d*(d+2))-b*b))<1e-14);
 moments++;
}
for(const d of [.0001,.0006,.001,.03,.06,.1])for(let i=0;i<=99;i++){
 const x=d*(2*i/99-1),z=(Math.exp(x)+Math.exp(-x))/2,ρ=Math.exp(x)/z;
 assert(ρ<=Math.exp(2*d)&&ρ>=Math.exp(-2*d));perturbations++;
}
console.log({uniformFiniteGreenChecks:greens,quadrupoleMomentChecks:moments,densityRatioChecks:perturbations});
