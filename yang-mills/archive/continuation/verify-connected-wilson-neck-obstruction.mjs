import assert from 'node:assert/strict';
let charge=0,source=0,mixture=0;
for(const beta of [.2,1,2,6,12])for(const N of [2,3,4,7,12])for(let seed=0;seed<11;seed++){
 const base=1/(1+1.5/beta),len=1+seed*3;
 const k=[1,...Array.from({length:8},(_,i)=>base**(i+1))];
 const Z1=k.map((_,n)=>n===0?2:1/(n+1)**2),Z2=k.map((_,n)=>n===0?3:1/(n+1)**3);
 const F=k.map((_,i)=>(17*i+7*seed)%13-6),X1=F[0];
 const weights=k.map((x,n)=>x**(len*N)*Z1[n]*Z2[n]);
 const Z=weights.reduce((s,x)=>s+x,0);
 const high=weights.slice(1).reduce((s,x)=>s+x,0);
 const major=base**(len*N)*Z1.reduce((s,x)=>s+x,0)*Z2.reduce((s,x)=>s+x,0)/(Z1[0]*Z2[0]);
 assert(high/Z<=major+1e-15);charge++;
 const observed=weights.reduce((s,x,i)=>s+x*F[i],0)/Z;
 const bound=base**(len*N)*Z1.reduce((s,x,i)=>s+(i?x*Z2[i]*(Math.abs(F[i])+Math.abs(X1)):0),0)/(Z1[0]*Z2[0]);
 assert(Math.abs(observed-X1)<=bound+1e-14);source++;
}
for(let m=2;m<=80;m++){
 const p=.24,t=5;let coeff=1,low=0;
 for(let k=0;k<Math.min(m+1,t);k++){low+=coeff*p**k*(1-p)**(m-k);coeff*=((m-k)/(k+1));}
 assert(low>=0&&low<=1+1e-14);
 if(m===80)assert(low<1e-4);
 const pAll=(1-.001/m)**m;assert(pAll>=1-.001);
 mixture++;
}
console.log({chargedFractionChecks:charge,signedCoreChecks:source,neutralAccumulationChecks:mixture});
