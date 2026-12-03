import assert from 'node:assert/strict';
const add=(A,B)=>A.map((x,i)=>x+B[i]),sc=(A,c)=>A.map(x=>c*x),mm=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h],tp=([a,b,c,d])=>[a,c,b,d],tr=A=>A[0]+A[3],C=[1,.24,.24,1];
const power=(A,n)=>{let z=[1,0,0,1];for(let j=0;j<n;j++)z=mm(z,A);return z;};
let n=0;
for(let j=1;j<=256;j++){
 const D=[.728+(j%17)*.005,0,0,.6+(j%11)*.01],T=mm(mm(D,C),D),L=2+j%11,U=mm(D,power(T,L));
 const Z=tr(power(T,2*L+2)),ref=tr(mm(mm(mm(tp(U),C),U),T));
 assert.ok(Math.abs(Z-ref)<1e-12*Math.max(Z,1));n++;
 const eps=.002,R=U.map((x,i)=>x*eps*Math.cos(j*(i+1)));
 const observed=tr(mm(mm(mm(tp(R),C),R),T));
 assert.ok(observed>=-1e-12&&observed<=eps**2*Z+1e-12);n++;
}
for(let i=1;i<=128;i++){
 const x=i/8,K=Math.ceil(4*x)+15;let t=Math.exp(-x),s=t;
 for(let m=1;m<=K;m++){t*=x/m;s+=t;}
 const k=K+1,ub=Math.exp(k-x+k*Math.log(x/k));
 assert.ok(1-s<=ub+1e-13 && s<=1+1e-13);n++;
}
console.log(n+" same-period trace, positive residual and polynomial tail checks passed");
