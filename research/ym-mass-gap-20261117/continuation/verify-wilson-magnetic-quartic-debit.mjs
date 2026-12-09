// node verify-wilson-magnetic-quartic-debit.mjs
// Diagnostics only; no simulation of a four-dimensional continuum.
let checks=0;
const le=(x,y,label)=>{if(!(x<=y+3e-12*(1+Math.abs(y))))throw Error(label+" "+x+" > "+y); ++checks;};
const eq=(x,y,label)=>{le(Math.abs(x-y),0,label);};
const factor=x=>Math.abs(x)>=1?0:(1-Math.abs(x))*Math.cos(Math.PI*x)+Math.sin(Math.PI*Math.abs(x))/Math.PI;
const c=Math.PI**2/2;
for(let i=0;i<=2400;i++){
 const x=i/2000,f=factor(x);le(-f,0,"autocorrelation nonnegative");le(1-f,Math.min(1,c*x*x),"quadratic drop");
}
let seed=1395351; const rand=()=>((seed=(Math.imul(1103515245,seed)+12345)>>>0)/2**32);
const loss=z=>-Math.expm1(-z);
for(let j=0;j<40;j++){
 const E=[0,.13,.8,1.8,3.2+3*rand()],a=.07+.3*rand(),k=1+j%6,N=4*k+j%9,L=N*a,K=.13+2*rand();
 const v=E.map((_,i)=>E.map((_,m)=>m>i?rand()-.5:0)),w=E.map(e=>Math.exp(-L*e)),Z=w.reduce((q,t)=>q+t,0);
 let p=0,debit=0;
 const at=n=>{let out=0;for(let i=0;i<E.length;i++)for(let t=i+1;t<E.length;t++){
  const d=E[t]-E[i];out+=w[i]/Z*(Math.exp(-a*n*d)+Math.exp(-a*(N-n)*d))*v[i][t]**2;
 }return out;};
 for(let i=0;i<E.length;i++)for(let l=i+1;l<E.length;l++){
   const d=E[l]-E[i];
   p+=w[i]/Z*(1+Math.exp(-a*(N-4*k)*d))*loss(a*k*d)**4*v[i][l]**2;
   debit+=(w[i]+w[l])/Z*(1-factor(d/K))**2*v[i][l]**2;
 }
 const signed=at(0)-4*at(k)+6*at(2*k)-4*at(3*k)+at(4*k);
 eq(signed,p,"signed finite difference equals nonnegative pair weight");
 le(debit,c*c*p/loss(a*k*K)**4,"new original-period bound");
}
// Stable Bessel-ratio backward recurrence for the separately identified kinetic rotor.
function rotor(m, scale) {
 const N=16,k=4,b=N*m*m,a=1/N,K=1,max=20*m;
 const ratios=[];let t=0;
 for(let i=Math.ceil(scale*b)+max;i>=1;i--){t=1/(2*(i+1)/b+t);if(i<=max)ratios[i]=t;}
 let Z=1,loglambda=0,first=0,fourth=0,old=0,now=0;
 for(let n=0;n<max;n++){
   const step=-4*Math.log(ratios[n+1]),delta=step/a,p=Math.exp(N*loglambda),q=p*Math.exp(-N*step);
   first+=p*loss(k*step)*loss((N-k)*step)/4;
   fourth+=p*(1+Math.exp(-(N-4*k)*step))*loss(k*step)**4/4;
   old+=(p+q)*Math.min(delta/K,1)**2/4;
   now+=(p+q)*(1-factor(delta/K))**2/4;
   loglambda-=step;Z+=q;
 }
 return [Math.sqrt(first/Z),Math.sqrt(fourth/Z),Math.sqrt(old/Z),Math.sqrt(now/Z)];
}
for(const m of [4,8,16,32]){
 const same=rotor(m,4),deep=rotor(m,8);same.forEach((x,j)=>eq(x,deep[j],"Bessel ratio convergence"));
 le(same[3],Math.PI**2*same[1]/(2*loss(.25)**2),"actual rotor scaled debit");
 console.log("m="+m+" sqrt(T2)*m="+(same[0]*m).toFixed(5)+" sqrt(T4)*m²="+(same[1]*m*m).toFixed(5));
}
console.log(checks+" diagnostics passed");

