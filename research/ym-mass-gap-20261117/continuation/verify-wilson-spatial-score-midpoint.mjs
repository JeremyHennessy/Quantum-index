// Exact finite arithmetic for the doubled kinetic dressing, not a Wilson simulation.
const A=(v,m)=>{if(!v)throw Error(m)};
const n=4,X=f=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const t=M=>X((i,j)=>M[j][i]),tr=M=>M.reduce((s,r,i)=>s+r[i],0n), add=(M,N,k=1n)=>X((i,j)=>M[i][j]+k*N[i][j]);
const diag=d=>X((i,j)=>i===j?d[i]:0n), I=diag([1n,1n,1n,1n]);
const mul=(M,N)=>X((i,j)=>M[i].reduce((s,v,k)=>s+v*N[k][j],0n));
const mult=(...Ms)=>Ms.reduce(mul,I), pow=(M,k)=>Array.from({length:k},()=>M).reduce(mul,I);
const sc=(M,k)=>X((i,j)=>M[i][j]*k),eq=(M,N)=>M.every((r,i)=>r.every((v,j)=>v===N[i][j]));
const kron=(M,N)=>X((i,j)=>M[i>>1][j>>1]*N[i%2][j%2]);
let haar=0,forms=0,clocks=0,frames=0,weights=0;
const chi=j=>new Map(Array.from({length:j+1},(_,k)=>[j-2*k,1n]));
const prod=(P,Q)=>{const R=new Map;for(const [i,v] of P)for(const[j,w]of Q)R.set(i+j,(R.get(i+j)??0n)+v*w);return R;};
const integral=P=>(P.get(0)??0n)-(P.get(2)??0n);
for(let j=0;j<=55;j++)for(let k=0;k<=56;k++){
 A(integral(prod(chi(j),chi(k)))===(j===k?1n:0n),"exact SU(2) Haar");
 A(integral(prod(prod(chi(j),chi(k)),chi(1)))===(Math.abs(j-k)===1?1n:0n),"fundamental fusion");
 haar+=2;
}
for(let p=2n;p<=9n;p++)for(let q=1n;q<p;q++)for(let r=2n;r<=7n;r++)for(let s=1n;s<r;s++){
 const L=kron([[p,q],[q,p]],[[r,s],[s,r]]), K=mul(L,L), Li=kron([[p,-q],[-q,p]],[[r,-s],[-s,r]]);
 const den=(p*p-q*q)*(r*r-s*s);
 for(const m of [[2n,1n,1n,2n],[2n,3n,4n,1n],[3n,3n,1n,1n]]){
  const M=diag(m), T=mult(M,K,M), R=mul(L,M);
  A(eq(mult(t(R),R),T),"same original transfer from auxiliary frame");
  const V=diag([1n,-1n,-1n,1n]);
  const B2=add(mul(T,V),mul(V,T)), BM2=sc(mult(t(R),V,R),2n), E=add(B2,BM2,-1n);
  const H=add(add(mult(Li,V,L),mult(L,V,Li)),V,-2n*den);
  A(eq(sc(E,den),mult(t(R),H,R)),"exact midpoint defect by congruence");
  forms++;
  for(const N of [2,4,6,8]){
   const A0=pow(T,N/2-1), mT=pow(mul(R,t(R)),N);
   A(tr(mult(A0,E,A0,E))*den*den<=tr(mult(mT,H,H)),"balanced same-period upper");
   A(tr(pow(T,N))===tr(mT),"unchanged partition");
   clocks+=2;
  }
  // The two copies of the same real frame, each with weight 1/2.
  const amp=mul(R,mul(T,t(R))), z=tr(pow(T,4));
  for(let i=0;i<n;i++){
   const one=amp[i].reduce((v,x)=>v+x*x,0n);
   A(one===mult(R,pow(T,3),t(R))[i][i],"marginal exact for each half-weight branch");frames++;
  }
  A(amp.reduce((w,row)=>w+row.reduce((v,x)=>v+x*x,0n),0n)===z,"total four blocks mass four quarters");frames++;
 }
}
for(let beta=1n;beta<=48n;beta++)for(let j=0n;j<=128n;j++){
 const sd=beta+j+1n, sn=j*(j+2n), bn=(beta+2n*(j+2n))**4n,bd=beta**4n;
 A((bn-bd)**4n*beta*beta*sd**16n<=2400n**4n*bd**4n*(sn+sd)**16n,"second-difference form envelope");
 weights++;
}
console.log(JSON.stringify({exactHaarAndFusion:haar,exactDressingForms:forms,exactSamePeriodComparisons:clocks,exactMixtureFrameChecks:frames,localWeightChecks:weights}));
