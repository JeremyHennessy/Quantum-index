// Exact integer-scaled checks of the abstract compression and signed monomial test.
// No floating point Wilson samples or estimates of a physical gap.
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0n)));
const trn=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const sub=(A,B)=>A.map((r,i)=>r.map((x,j)=>x-B[i][j]));
const norm2=A=>A.flat().reduce((s,x)=>s+x*x,0n);
const dot=(A,B)=>A.flat().reduce((s,x,i)=>s+x*B.flat()[i],0n);
const cut=A=>A.map((r,i)=>r.map((x,j)=>i===2||j===2?0n:x));
function power(A,k,D){let P=A.map((r,i)=>r.map((_,j)=>i===j?1n:0n));for(let i=0;i<k;i++)P=mul(P,A);return P.map(r=>r.map(x=>x*D**BigInt(7-k)));}
let checks=0;
for(let z=1;z<=110;z++){
 const X=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>BigInt(((z+9*i+17*j)*(z+3*i+j+1))%11-5)));
 const A=mul(X,trn(X)), B=cut(A), D=225n; // Frobenius(X)^2 ≤ D, A/D contraction.
 const H=X.map((r,i)=>r.map((x,j)=>x+BigInt(i-2*j))), K=cut(H);
 const eta=norm2(sub(H,K)), delta=norm2(sub(A,B)), h=norm2(H);
 for(let m=1;m<=7;m++) for(let n=1;n<=7;n++){
  const d=D**14n, t1=dot(H,mul(mul(power(A,m,D),H),power(A,n,D)));
  const t2=dot(K,mul(mul(power(B,m,D),K),power(B,n,D)));
  // |difference| ≤ 2||H||_F ||H−K||_F + (m+n)||A−B||_F ||H||_F², with triangle squared.
  if((t1-t2)**2n*D**2n > d*d*(8n*h*eta*D**2n+2n*BigInt(m+n)**2n*delta*h*h))throw Error("scaled signed bound");
  checks++;
 }
}
console.log(checks+" exact signed polynomial compression checks");
