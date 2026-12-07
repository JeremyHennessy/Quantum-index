// Independent angle and three-dimensional radial calculations for the leading overlap.
let n=0; const ok=(b,s)=>{if(!b)throw Error(s);n++};
const rx=(5-Math.sqrt(21))/2, ry=(7-Math.sqrt(45))/2;
for(let j=-24;j<=24;j++){
 const q=j/25, M=16384, angle=Math.acos(q);
 let sum=0;for(let i=0;i<M;i++){const t=(i+.5)*2*Math.PI/M;sum+=Math.sign(Math.cos(t)*Math.cos(t-angle));}
 ok(Math.abs(sum/M-2*Math.asin(q)/Math.PI)<4/M,"planar angular probability");
}
function sim(a,b,N,f){let v=0;for(let i=0;i<=N;i++)v+=(i===0||i===N?1:i%2?4:2)*f(a+(b-a)*i/N);return (b-a)*v/(3*N)}
const shift=rx/Math.sqrt(1-rx*rx);
const kernel=(r,z,h)=>Math.asin(ry*(shift*r+z)/Math.hypot(shift*r+z,h))*2/Math.PI;
for(let r=0;r<20;r++)for(let z=-8;z<=8;z++)for(let k=1;k<=6;k++)
 ok(kernel((r+1)/7,z/3,k/3)>kernel(r/7,z/3,k/3),"pointwise monotone angular profile");
function calc(N){
 const pi=Math.PI,sq=Math.sqrt(2/pi);
 const h=r=>sim(-8,8,N,z=>Math.exp(-z*z/2)/Math.sqrt(2*pi)*sim(0,9,N,d=>d===0?0:d*Math.exp(-d*d/2)*kernel(r,z,d)));
 let mean=0,cov=0, prev=-Infinity;
 for(let i=0;i<=N;i++){const r=10*i/N,v=h(r),w=(i===0||i===N?1:i%2?4:2)*10/(3*N)*sq*r*r*Math.exp(-r*r/2);
 ok(v>prev,"integrated strict monotonicity");prev=v;mean+=w*v;cov+=w*v*(r*r-3)/Math.sqrt(6);}
 return [mean,cov]
}
const a=calc(128),b=calc(192);
ok(Math.abs(a[1]-b[1])<3e-6,"resolution control");
ok(b[1]>.005,"positive integrated overlap");
console.log({checks:n,rx,ry,mean:b[0],overlap:b[1],amplitude:b[1]**2});
