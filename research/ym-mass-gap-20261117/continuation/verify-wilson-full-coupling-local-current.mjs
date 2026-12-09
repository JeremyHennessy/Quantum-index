// Exact integer checks for the finite arithmetic only; not a Wilson simulation.
const assert=(x,m)=>{if(!x)throw Error(m)};
const n=4, mat=f=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0n), mm=(A,B)=>mat((i,j)=>A[i].reduce((s,a,k)=>s+a*B[k][j],0n));
const plus=(A,B,t=1n)=>mat((i,j)=>A[i][j]+t*B[i][j]), tp=A=>mat((i,j)=>A[j][i]);
const dia=d=>mat((i,j)=>i===j?d[i]:0n), I=dia([1n,1n,1n,1n]);
const mul=(...A)=>A.reduce(mm,I), kron=(a,b)=>mat((i,j)=>a[i>>1][j>>1]*b[i%2][j%2]);
const scale=(A,t)=>mat((i,j)=>t*A[i][j]), pw=(A,k)=>Array.from({length:k},()=>A).reduce(mm,I);
const comm=(A,B)=>plus(mm(A,B),mm(B,A),-1n), eq=(A,B)=>A.every((r,i)=>r.every((v,j)=>v===B[i][j]));
const Z=dia([1n,1n,-1n,-1n]), W=dia([1n,-1n,1n,-1n]);
const ker=(p,q)=>[[p,q],[q,p]], adj=(p,q)=>[[p,-q],[-q,p]];
let rational=0, disconnected=0, transfer=0, polynomial=0, infrared=0;
for(let p=2n;p<=8n;p++)for(let q=1n;q<p;q++)for(let r=2n;r<=7n;r++)for(let s=1n;s<r;s++){
 const K=kron(ker(p,q),ker(r,s)), Ki=kron(adj(p,q),adj(r,s)), kd=(p*p-q*q)*(r*r-s*s);
 assert(eq(mm(K,Ki),scale(I,kd)), "independent product inverse");
 for(const m of [[2n,1n,1n,2n],[2n,3n,4n,1n],[3n,3n,1n,1n]]){
  const M=dia(m), inv=m.reduce((x,y)=>x*y,1n), Mi=dia(m.map(x=>inv/x)), T=mul(M,K,M), Ti=mul(Mi,Ki,Mi);
  assert(eq(mm(T,Ti),scale(I,inv*inv*kd)),"positive congruence inverse");
  for(const N of [2,3,4]){
   const tail=pw(T,N-1);
   for(const [F,G] of [[Z,Z],[W,W],[Z,W]]){
    const J=comm(T,F), Jh=comm(T,G), L=comm(K,F), Lh=comm(K,G);
    const site=tr(mul(tail,tp(J),Ti,Jh)), mid=tr(mul(tail,M,tp(L),Ki,Lh,M));
    assert(site===inv*inv*mid,"site vs kinetic midpoint exact rational");
    if(F===G)assert(site>=0n,"positive form");else if(m[0]*m[3]===m[1]*m[2]){assert(site===0n,"factorized background");disconnected++;}
    rational++;
   }
  }
 }
}
const K=kron(ker(2n,1n),ker(2n,1n)), Q=dia([2n,1n,1n,2n]), T=mul(Q,K,Q), D=mm(Q,Q);
const Ki=kron(adj(2n,1n),adj(2n,1n));
const numerator=tr(mul(T,Q,tp(comm(K,Z)),Ki,comm(K,W),Q));
assert(numerator===-1080n,"numerator with denominator 9");
assert(tr(mm(T,T))===706n,"thermal normalizer");
const JJ=kron([[0n,-2n],[2n,0n]],[[0n,-2n],[2n,0n]]);
assert(tr(mul(D,K,D,scale(JJ,-1n)))===-120n,"second route by endpoint pairs");
for(let b=1n;b<=60n;b++)for(let j=0n;j<=170n;j++){
 const Snum=j*(j+2n), Sden=b+j+1n;
 // For β≥1: (j+2)^2 <= 8β(1+S)^2.
 assert((j+2n)**2n*Sden**2n<=8n*b*(Snum+Sden)**2n,"local cost inversion");
 const rnum=(b+2n*(j+2n))**4n,rden=b**4n;
 // Rational check of (R−1)^2/R <= 2400^2/β * (1+S)^8, a loose envelope.
 assert((rnum-rden)**2n*b*Sden**8n<=5760000n*rnum*rden*(Snum+Sden)**8n,"tail envelope");
 polynomial++;
}
for(let j=1;j<=200;j++){
 const h=2**(-j), cost=2*Math.sinh(h/2);
 assert(cost>=h && cost<=2*h,"soft physical doublet");
 infrared++;
}
for(let q=1;q<1100;q++){
 const x=q/100, u=x/2, c=1/Math.tanh(u), f=u*c*c-c, z=2*Math.sinh(u);
 assert(f>=0 && f<=x/2 && f<=z/2,"log-hessian kernel");
 if(q>5){const v=0.17,h=0.103,t=(1+x)/(2*(1+h))+(1+x)**2/2*(Math.log((x+h)/(1+h))-(x-1)/(1+h))/(x-1)**2;if(q!==100)assert(Number.isFinite(t+v),"regulator spot check");}
 transfer++;
}
console.log(JSON.stringify({samePeriodExactRational:rational,exactFactorizedCross:disconnected,exactCoupledCross:"-60/353",exactCostEnvelopes:polynomial,softDoubletDiagnostics:infrared,logKernelDiagnostics:transfer}));
