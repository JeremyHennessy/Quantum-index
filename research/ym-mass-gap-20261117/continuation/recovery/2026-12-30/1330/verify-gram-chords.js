
const dim=8;
function mul(A,B){return A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0n)))}
function trans(A){return A[0].map((_,j)=>A.map(r=>r[j]))}
function sqnorm(A){return A.flat().reduce((s,x)=>s+x*x,0n)}
function sub(A,B){return A.map((r,i)=>r.map((x,j)=>x-B[i][j]))}
let tests=0;function ck(x){if(!x)throw Error("fail "+tests);tests++}
for(let seed=0;seed<1000;seed++){
 let U=Array.from({length:dim},(_,i)=>Array.from({length:4},(_,j)=>BigInt((seed*13+i*5+j*7+seed*i*j*3)%19-9)));
 let V=Array.from({length:dim},(_,i)=>Array.from({length:4},(_,j)=>BigInt((seed*17+i*11+j*5+seed*i*j*2)%23-11)));
 let A=mul(U,trans(U)),B=mul(V,trans(V)),GA=mul(A,A),GB=mul(B,B);
 ck(sqnorm(sub(A,B))**2n<=8n*sqnorm(sub(GA,GB)));
 // Identical Gram under coordinate permutation/sign (orthogonal, may reflect).
 let W=U.map(r=>[-r[2],r[0],r[3],-r[1]]);
 ck(sqnorm(sub(mul(U,trans(U)),mul(W,trans(W))))===0n);
}
// Rational sphere points via stereographic map; exact chord level Cauchy.
function point(a,b,c){a=BigInt(a);b=BigInt(b);c=BigInt(c);let s=a*a+b*b+c*c;return {v:[1n-s,2n*a,2n*b,2n*c],d:1n+s}}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n);
for(let i=0;i<1000;i++){
 let u=point(i%11-5,i%7-3,i%5-2),s=point(i%13-6,i%9-4,i%3-1),q=point(i%17-8,i%11-5,i%7-3);
 let den=u.d*s.d*q.d,U=u.v.map(x=>x*s.d*q.d),S=s.v.map(x=>x*u.d*q.d),Q=q.v.map(x=>x*u.d*s.d),D=Q.map((x,j)=>x-S[j]),E=U.map((x,j)=>x-S[j]);
 ck(E.reduce((z,x)=>z+x*x,0n)===2n*(den*den-dot(U,S)));ck(dot(S,D)*2n===-dot(D,D));
 let term=dot(U,D)-dot(S,D);ck(term*term<=dot(E,E)*dot(D,D));
 // triangle h(U,S) <= 2 h(U,Q)+|S-Q|².
 ck(den*den-dot(U,S)<=2n*(den*den-dot(U,Q))+dot(D,D));
}
console.log("PASS",tests,"exact Gram/chord assertions; 1000 PSD pairs and 1000 rational sphere triples")
