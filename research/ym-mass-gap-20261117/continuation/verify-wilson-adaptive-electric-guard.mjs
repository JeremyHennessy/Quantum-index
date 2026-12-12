// Reproduce independent scalar checks; no spectrum or Monte Carlo is sampled.
const assert=(c,s)=>{if(!c)throw Error(s)};
const A=20, phi=(j,u)=>Array.from({length:j+1},(_,n)=>Math.exp(2*u*(2*n-j))).reduce((x,y)=>x+y,0)/(j+1);
let inc=0,rot=0,characters=0,durations=0,qcase=0;

assert(2+32*(Math.cosh(1)-1)<A,"quadratic debit");
const abc=[-0.65,-0.25,-0.03,0,0.15,0.33,0.8];
for(const a of abc)for(const b of abc)for(const c of abc)for(const d of abc){
 const us=[a,b,c,d],abs=us.reduce((a,b)=>a+Math.abs(b),0);
 const rhs=us.reduce((s,x)=>s+(Math.cosh(4*x)-1)/4,0);
 assert(Math.cosh(abs)-1<=rhs+1e-12,"incidence Jensen");inc++;
 let consumed=us.reduce((p,x)=>p*Math.cosh(x),1)-1;
 for(let k=1;k<16;k++){const n=k.toString(2).replaceAll("0","").length;if(n%2)continue;
 consumed+=us.reduce((p,x,i)=>p*((k&(1<<i))?Math.sinh(Math.abs(x)):Math.cosh(x)),1);}
 assert(Math.abs(consumed-(Math.cosh(abs)-1))<2e-12,"even coefficient equality");rot++;
}
for(let j=0;j<=200;j++)for(const u of [0,1e-6,0.001,0.05,0.11,0.2,0.25]){
 assert(4*phi(j,u)+1e-12>=Math.exp(u*j),"joint Markov");
 assert(4*(Math.floor(j/4)+1)>=j+1,"top quarter integer");characters++;
}
for(const ell of [1,0.2,0.01,1e-5])for(const r of [1,1.1,2,4,8,16,32]){
 const kappa=ell*r*r,gamma=r*r/ell,tstar=Math.sqrt(kappa/gamma);
 for(const B of [2,2.01,3,3.9,4,4.01,11,100,10000].map(d=>d*tstar)){
 const k=Math.ceil(B/(2*tstar)),t=B/(2*k);
 assert(t/tstar>=0.5&&t/tstar<=1+2e-12,"exact same period");
 for(const u of [0,0.01,0.025,0.1,0.2,0.25]){
 const c=kappa/t*u*u+2*gamma*t*(Math.cosh(4*u)-1);
 assert(c<=A*r*r*u*u+1e-10,"optimized debit");qcase++;
 }
 durations++;
 }
}
console.log(JSON.stringify({incidence:inc,evenWords:rot,characters,durations,scaledDebits:qcase}));
