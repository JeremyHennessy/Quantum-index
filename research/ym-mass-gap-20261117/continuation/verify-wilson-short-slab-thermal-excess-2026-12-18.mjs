// Deterministic synthetic numerical checks; not a proof of Wilson estimates.
let n=0; function check(v,m){if(!v)throw Error(m);n++}
function mul(A,B){return [A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]]}
function d(A){return A[0]*A[3]-A[1]*A[2]}
function gramValues(U){const a=U[0]**2+U[2]**2,b=U[0]*U[1]+U[2]*U[3],c=U[1]**2+U[3]**2,det=d(U);const L=.5*(a+c+Math.hypot(a-c,2*b));return [L,det*det/L]}
function s(U,p){const [a,b]=gramValues(U);return p===Infinity?Math.sqrt(a):Math.sqrt(a)*(1+(b/a)**(p/2))**(1/p)}
function rotExp(x,y,h){const c=Math.cos(h),z=Math.sin(h),a=Math.exp(-x),b=Math.exp(-y);return [a*c*c+b*z*z,(a-b)*c*z,(a-b)*c*z,a*z*z+b*c*c]}
for(const B of [.001,.01,.1,.3,.5,1,1.999,2,2.001,3.7,10,100,10000])for(let i=1;i<=37;i++)for(let j=1;j<=28;j++){
 const b=Math.min(1,B/2),t=B/2-b,p=B/b,q=t===0?Infinity:B/t;
 const u=i*.035,v=j*.025;
 const W=mul(rotExp(b*u,b*(u+.5),.3),rotExp(b*v,b*(v+.11),.7));
 const R=rotExp(0,t*(u+v),.13);
 const H=s(mul(W,R),2), product=s(W,p)*s(R,q);
 check(Math.abs(1/p+1/q-.5)<1e-13,'matching same-period exponents');
 check(H<=product*(1+3e-12),'noncommuting Schatten splitting');
 check(Math.abs(s(R,q)**2-(1+Math.exp(-B*(u+v)))**(2*t/B))<2e-13,'original complementary factor');
}
for(let j=8;j<=80;j++)for(let i=1;i<=45;i++){
 const k=2**(j/3), B=2**(i/2-10), b=Math.min(1,B/2);
 const H=2+1.5*Math.log1p(k/B), D=k**(1/3)*Math.log(2+k)**(2/3);
 const gain=-k*b/4+2*b*D+2*b*H/B;
 const old=-k*b/4+B*D+H;
 check(gain<=old+2e-10*Math.max(1,Math.abs(old)),'finite-period optimized budget');
 const fixedB=1e8, cold=-k/4+2*D+2*(2+1.5*Math.log1p(k/fixedB))/fixedB;
 check(Math.abs(cold-(-k/4+2*D))<1e-5,'constant cold limit with fixed patch');
}

// Four true ordered times for a nonnegative 2x heat kernel. Projectors repeat
// on the same coordinate; the exact loop trace still obeys Schatten allocation.
for(let i=1;i<=32;i++)for(let j=1;j<=24;j++){
 const times=[.04+i/50,.23+j/40,.7,1.7],B=times.reduce((a,b)=>a+b,0);
 let P=[1,0,0,1],prod=1;
 for(let k=0;k<times.length;k++){
  const gap=times[k],H=rotExp(0,gap*(1+i/100),.73);
  const Q=k===2&&j%2?[0,0,0,1]:[1,0,0,0];
  const M=mul(Q,H);P=mul(P,M);prod*=s(M,B/gap);
 }
 check(P[0]+P[3]>=0&&P[0]+P[3]<=prod+3e-13,'positive repeated marks without time independence');
}
console.log(n);
