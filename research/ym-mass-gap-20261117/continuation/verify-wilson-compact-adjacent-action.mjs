// Run: node verify-wilson-compact-adjacent-action.mjs
// Independent finite-dimensional checks of dressing and score signs.
let checks=0,seed=19;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32}
function check(b,m){if(!b)throw Error(m);checks++}
function near(a,b,t,m){check(Math.abs(a-b)<=t,m)}
function dot(v,w){return v[0]*w[0]+v[1]*w[1]}
function act(A,v){return [dot(A[0],v),dot(A[1],v)]}
for(let n=0;n<1500;n++){
 const h=10**(-5+5*rand()), v=[10**(-3+9*rand()),10**(-3+9*rand())];
 const B=v.map(x=>Math.exp(-h*x/2)), t=6.283*rand(), c=Math.cos(t),s=Math.sin(t), u=rand(),w=rand();
 const off=c*s*(u-w),K=[[u*c*c+w*s*s,off],[off,u*s*s+w*c*c]];
 const T=K.map((row,i)=>row.map((k,j)=>k*B[i]*B[j]));
 const d=[2*rand()-1,2*rand()-1],tw=act(T,d),q=(dot(d,d)-dot(d,tw))/h;
 const dressed=dot(v,tw.map(x=>x*x));
 check(dressed<=9*q+1e-8,'dressed form');
 check(v.every((z,i)=>h*z*B[i]**2<=1-B[i]**2+1e-12),'pointwise cap');
}
for(let n=0;n<800;n++){
 const a=rand(),g=1+(n%40),b=rand();
 check(b*g*(1-a)*a**(g-1)<=1-b*a**g+1e-15,'full product derivative cap');
}
// Single path variation in a sum-zero Gaussian plane: variance along normalized
// P e_j varies with log coupling at rate minus its squared projected length.
for(let L=2;L<=32;L++)for(const x of [0,.4,1.3,2.7]){
 const p=1-1/L,delta=1e-5;
 function logDensity(t){const v=1+(Math.exp(-t)-1)*p;return -.5*Math.log(v)-x*x/(2*v)}
 near((logDensity(delta)-logDensity(-delta))/(2*delta),p*(1-x*x)/2,3e-9,'Gaussian score sign');
}
console.log(checks+' finite-dimensional checks passed.');
