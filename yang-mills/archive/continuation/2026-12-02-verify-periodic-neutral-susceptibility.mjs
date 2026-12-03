import assert from 'node:assert/strict';
let checks=0;
const eq=(x,y,t=1e-10)=>{assert.ok(Math.abs(x-y)<=t);checks++;};
for(const T of [4,5,6,7,8,9,10]) for(const z of [.5,.75,1,1.25,1.5]){
  const K=[[2,z],[z,3*z*z]], count=1<<T;
  let Z=0,M=0,F2=0;const pair=Array(T).fill(0);
  for(let word=0;word<count;word++){
    const spin=Array.from({length:T},(_,i)=>(word>>i)&1);
    let wt=1,F=0;
    for(let i=0;i<T;i++){wt*=K[spin[i]][spin[(i+1)%T]];F+=2*spin[i];}
    Z+=wt;M+=wt*F;F2+=wt*F*F;
    for(let t=0;t<T;t++)pair[t]+=wt*4*spin[0]*spin[t];
  }
  const my=M/(Z*T), C=pair.map(a=>a/Z-my*my);
  eq(C.reduce((a,b)=>a+b,0),(F2/Z-(M/Z)**2)/T);
  for(let t=0;t<T;t++){eq(C[t],C[(T-t)%T]);assert.ok(C[t]>=-1e-10);checks++;}
  for(let t=0;t<Math.floor(T/2);t++){assert.ok(C[t]+1e-10>=C[t+1]);checks++;}
}
for(const e of [1/2,1/4,1/16,1/256,1/8192]){
 const l=(1-e)/(1+e);
 eq((1+l)/(1-l),1/e,1e-8);
 const d=.5*e;
 const eig=x=>{const q=Math.exp(-2*x);
   return (1+q+Math.sqrt((1-q)**2+4*e*e*q))/2;};
 eq((Math.log(eig(d))-Math.log(eig(-d)))/(2*d),-1,1e-9);
}
console.log(checks+" periodic covariance and positive transfer checks passed");
