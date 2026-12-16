// Checks the diagonal/cross-cut algebra and gauge-covariant compact test directly.
let tests=0; const ok=(p)=>{if(!p)throw Error('check '+tests);tests++;};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const cj=([a,b,c,d])=>[a,-b,-c,-d];
const rot=(u,x)=>mul(mul(u,x),cj(u));
let sd=127;const r=()=>((sd=(Math.imul(1664525,sd)+1013904223)>>>0)/2**32);
const unit=()=>{let x=Array.from({length:4},()=>2*r()-1);let n=Math.sqrt(dot(x,x));return x.map(i=>i/n);};
for(let i=0;i<512;i++){
 const [p,q,w,g,h]=Array.from({length:5},unit);
 const a=p.map((x,j)=>j?x:0), b=q.map((x,j)=>j?x:0);
 let m=dot(a,rot(w,b));
 ok(Math.abs(m-dot(rot(g,a),rot(mul(mul(g,w),cj(h)),rot(h,b))))<1e-13);
 ok(Math.abs(m)<=Math.sqrt(dot(a,a)*dot(b,b))+1e-13);
 ok(dot(a,a)<=2*(1-p[0])+1e-13);
 ok(dot(b,b)<=2*(1-q[0])+1e-13);
}
// In Y+,Y-,XY coordinates, check the OU images after independently expanding q1,q2.
for(let P=1;P<=32;P++)for(let M=1;M<=P;M++){
 const s=P+M,d=P-M;
 // 2*covariance=[[s,d],[d,s]], OU precision diagonal s/(2PM), offdiag -d/(2PM).
 // Scale the resulting polynomial by P*M to keep coefficients integral.
 // L(q1^2) = -(Y+/P + Y-/M + (1/P+1/M)XY).
 const a=[-M,-P,-s],b=[-M,-P,s],cross=[-M,P,0];
 let sum=a.map((x,i)=>x+b[i]),delta=a.map((x,i)=>x-b[i]);
 ok(sum[2]===0&&delta[0]===0&&delta[1]===0);
 // Norm weights E(Y+)^2=2P^2, E(Y-)^2=2M^2, E(XY)^2=PM.
 let w=[2*P*P,2*M*M,P*M], ip=(x,y)=>x.reduce((v,t,k)=>v+t*y[k]*w[k],0), y=[1,0,0];
 ok(2*ip(y,sum)**2===ip(y,y)*ip(sum,sum));
 ok(ip(y,delta)===0&&ip(sum,delta)===0);
 const full=sum.map((x,i)=>x+2*cross[i]);
 ok(full[0]===-4*M&&full[1]===0&&full[2]===0);
 ok((s*s-d*d)===4*P*M);
}
console.log(tests+' checks passed');
