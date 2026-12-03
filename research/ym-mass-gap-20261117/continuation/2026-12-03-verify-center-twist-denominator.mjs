import assert from 'node:assert/strict';
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,x,i)=>s+x*B[i][j],0)));
const id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
const power=(A,n)=>{let y=id(A.length);for(let i=0;i<n;i++)y=mul(y,A);return y;};
const trace=A=>A.reduce((s,r,i)=>s+r[i],0);
let checks=0;
for(let m=6;m<=10;m++)for(const c of [.5,.8,.95])for(let j=6;j<=22;j++){
 const delta=2**(-j), x=delta**2, y=x**(m+1);const M=m+1;
 const mk=fn=>Array.from({length:M},(_,i)=>Array.from({length:M},(_,k)=>fn(i,k)));
 const P=mk((i,k)=>i===k?(i===0||i===m?1:delta):Math.abs(i-k)===1?x:y);
 const O=mk((i,k)=>i===k?delta/2:Math.abs(i-k)===1?c*x:0);
 const B=mk((i,k)=>+(Math.abs(i-k)===m));
 const k=power(P,m)[0][m],l=power(O,m)[0][m],Z=trace(power(P,2*m))+trace(power(O,2*m));
 const b=mul(mul(power(P,2),B),power(P,m-3))[0][m];
 const C=power(mul(mul(P,B),P),2),compact=trace(mul(power(C,2),power(P,2*m-12)))/Z;
 const residual=b*b/Z*(l/k)**2/(1+(l/k)**2),lim=c**(2*m)/(2*(1+c**(2*m)));
 assert.ok(Math.abs(k/x**m-1)<1e-2&&Math.abs(l/(c*x)**m-1)<1e-10);
 assert.ok(trace(power(O,2*m))/Z<1e-10&&Math.abs(compact-1)<.01);
 assert.ok(Math.abs(residual-lim)<.01*lim);checks+=3;
}
console.log(checks);
