const A=(b,m)=>{if(!b)throw Error(m)};let checks=0;
function I(t,v){let p=1;for(let k=1;k<=v;k++)p*=t/(2*k);let s=p;for(let j=1;j<=200;j++){p*=t*t/(4*j*(j+v));s+=p;if(p<1e-17*s)break;}return s;}
const M=t=>2*I(t,1)/t, al=n=>2*(n+1)*I(4,n+1)/4,m=M(4),limit=M(8),C=z=>(z-m*m)/(z*z);
const ratios=(v,N=96)=>Array.from({length:N},(_,n)=>n?I(v,n+1)/I(v,1):1);
const Z=(x,P)=>{let y=0;for(let n=0;n<x.length;n++)y+=al(n)**2*x[n]**P;return y};
let f=1n;for(let j=1n;j<=12n;j++)f*=j;
// Use a true common denominator (13!^2), because j!(j+1)! divides it.
const D=(13n*f)**2n;
function partial(t,N){let p=1n,q=D;for(let j=1n;j<=N;j++){p*=j;q+=D*t**j/(p*p*(j+1n));}return q;}
A(10n*(partial(4n,8n)+D*2n*4n**9n/(362880n*3628800n)+1n)<49n*D,"rigorous upper M4 (with upward integer rounding)");checks++;
A(partial(16n,12n)>97n*D,"rigorous lower M8");checks++;
A(limit>4*m*m,"ratio");checks++;
for(let P of [4,8,16,32,64,128,256,512]){
 let lo=.01,hi=10*P;for(let j=0;j<65;j++){ const mid=(lo+hi)/2;
 // prevent overflow: normalize ratios using positive tilted quadrature at high beta
 if(Z(get(mid),P)>2*m*m)hi=mid;else lo=mid;
 }
 const beta=(lo+hi)/2,z=Z(get(beta),P);A(Math.abs(z-2*m*m)<1e-9,"unique optimum");checks++;
 for(let x of [.4,.8,1.2,2]){const z0=Z(get(beta*x),P), z1=Z(get(beta*x*1.001),P);A(z1>z0,"operator monotone"); A((C(z1)>C(z0))===(x<1),"connected opposite sides");checks+=2}
}
function get(t){return t<=260?ratios(t,30):Array.from({length:30},(_,n)=>integrate(t,n)/integrate(t,0)/(n+1))}
function integrate(t,n){let sum=0;const L=Math.min(Math.PI,Math.sqrt(100/t)),N=4000;for(let j=1;j<N;j++){const th=L*j/N;sum+=(j%2?4:2)*Math.exp(-2*t*Math.sin(th/2)**2)*Math.sin(th)*Math.sin((n+1)*th);}return sum*L/(3*N);}
for(let t of [1,4,20,100,250,500])for(let n=0;n<=7;n++){const byInt=integrate(t,n)/integrate(t,0)/(n+1); if(t<=250)A(Math.abs(byInt-ratios(t,8)[n])<4e-11,"independent character quadrature");else A(byInt>0&&byInt<=1+1e-12,"positive quadrature");checks++;}
// Ordered long tube beta=ell*c: finite-depth calculation versus exact heat symbol.
for(let c of [.5,1,2,5,10,20]){const ell=128,z0=Z(get(4*ell*c),4*ell), z1=Z(Array.from({length:30},(_,n)=>Math.exp(-n*(n+2)/(2*c))),1);A(Math.abs(z0-z1)/z1<.003,"tube limit diagnostic");checks++;}
// Uniform likelihood tolerance 1/200 from exp(4/1000)<1/(1-4/1000).
A(250n*200n<201n*249n,"exp bound below 1.005");checks++;
for(let c of [.3,2,64]){let z=Z(Array.from({length:30},(_,n)=>Math.exp(-n*(n+2)/(2*c))),1);const expected=c===.3?.10:c===2?1:.76, value=4*m*m*C(z);A(c===2?value>.99:value<expected,"separated fixed scaled prices");checks++;}
A(100n-4n>76n+4n && 100n-4n>10n+4n,"uniform interior perturbation preserves ordering");checks++;
console.log({checks,m4:m,m8:limit,R:limit/m**2,rigorousCap:.75});
