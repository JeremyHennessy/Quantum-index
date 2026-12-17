import assert from 'node:assert/strict';
const PI=Math.PI;
const eq=(a,b,eps=1e-8)=>assert(Math.abs(a-b)<=eps*Math.max(1,Math.abs(a),Math.abs(b)));
function T(N,k){let x=0;const cap=10000;for(let j=N+1;j<=cap;j++)x+=j**(-2*k);return x+(cap+.5)**(1-2*k)/(2*k-1);}
const P=(N,z)=>Math.exp(-Array.from({length:N},(_,j)=>Math.log1p(z*z/(j+1)**2)).reduce((a,b)=>a+b,0));
const F=z=>z?PI*z/Math.sinh(PI*z):1;
function h(N,k){const a=[1],S=Array.from({length:k},(_,i)=>T(N,i+1));for(let l=1;l<=k;l++)a[l]=S.slice(0,l).reduce((v,x,i)=>v+x*a[l-1-i],0)/l;return a;}
function res(N,j){let b=1;for(let i=1;i<=j;i++)b*=(N+1-i)/(N+i);return (j%2?1:-1)*2*j*j*b;}
let checks=0;
for(const N of [4,6,9,12,16,24,32,64,100,256]) {
 const A=h(N,4);
 for(let i=0;i<=180;i++){
  const z=i/5,x=z*z,p=P(N,z),f=F(z);
  for(let k=1;k<=Math.min(4,N-2);k++){
   const u=p*A.slice(0,k+1).reduce((v,a,l)=>v+a*(-x)**l,0);
   assert((k%2?f-u:u-f)>=-6e-10);checks++;
   const fac=Array.from({length:k},(_,i)=>i+1).reduce((x,y)=>x*y,1);
   assert(p*A[k]*x**k<=fac*fac/N**k+1e-9);checks++;
   if(N<=24){
    let v=0;for(let j=1;j<=N;j++)v+=res(N,j)*A.slice(0,k+1).reduce((a,b,l)=>a+b*j**(2*l),0)/(x+j*j);
    eq(v,u);checks++;
   }
  }
 }
}
for(let N=5;N<=20;N++){
 const A=h(N,3);
 for(let k=0;k<=3;k++,checks++)
  eq(Array.from({length:N},(_,i)=>res(N,i+1)*A.slice(0,k+1).reduce((v,a,l)=>v+a*(i+1)**(2*l),0)).reduce((x,y)=>x+y,0),0,1e-7);
}
for(const B of [.01,.1,1,2,10,50])for(const E of [0,.2,2])for(const w of [.0001,.08,.9,2]){
 const a=Math.exp(-B*E),b=Math.exp(-B*(E+w)),d=-a*Math.expm1(-B*w),left=w*F(B*w/(2*PI))*d,right=B*w*w*Math.sqrt(a*b);
 assert(Math.abs(left-right)<=1e-9*Math.max(1e-70,right));checks++;
}
for(let i=1;i<=40;i++){assert(F(i+1)<F(i));checks++;}
console.log(JSON.stringify({checks}));
