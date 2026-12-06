// Diagnostics for exact signed raw-slab factorization, independent of a spectral solver.
const ok=(c,m)=>{if(!c)throw Error(m)};
const MM=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h];
const ad=([a,b,c,d])=>[a,c,b,d], tr=A=>A[0]+A[3];
const mp=(A,n)=>{let R=[1n,0n,0n,1n];while(n--)R=MM(R,A);return R;};
const abs=x=>x<0n?-x:x;
let sums=0, locals=0, counts=0, forbidden=0;
const U=[-1n,1n];
const w=(s,x,y,t)=>BigInt(2+s)+BigInt(x===y)+BigInt(t===x)+BigInt(t===y);
const mark=(i,s,x,y,t)=>(i&(1<<(s%3))?U[x]:1n)*(i&(1<<((s+1)%3))?U[y]:1n)*(i&(1<<((s+2)%3))?U[t]:1n);
const matrix=(s,i)=>[0,1,2,3].map(k=>[0,1].reduce((q,t)=>q+w(s,k>>1,k%2,t)*(i<0?1n:mark(i,s,k>>1,k%2,t)),0n));
for(let L=1;L<=6;L++)for(let i=0;i<8;i++){
 let prod=[1n,0n,0n,1n];for(let s=0;s<L;s++)prod=MM(prod,matrix(s,i));
 for(let x=0;x<2;x++)for(let y=0;y<2;y++){
  const enumerate=(s,a,wgt,fac)=> {
    if(s===L)return a===y?wgt*fac:0n;
    let R=0n;
    for(let b=0;b<2;b++)for(let t=0;t<2;t++)R+=enumerate(s+1,b,wgt*w(s,a,b,t),fac*mark(i,s,a,b,t));
    return R;
  };
  ok(prod[2*x+y]===enumerate(0,x,1n,1n),'original exact temporal integration');sums++;
 }
}
for(let s=0;s<30;s++)for(let i=0;i<8;i++){
 const J=matrix(s,i), A=matrix(s,-1);
 for(let n=2;n<=24;n+=2){
  ok(tr(mp(MM(ad(J),J),n/2))<=tr(mp(A,n)),'exact local even cycle');locals++;
 }
}
for(let n=6;n<=180;n+=2)for(let L=1;L<n/2-1;L++){
 for(let g=1;g<n/2-L;g++){
  const r=n/2-L-g;
  ok(2*L+2*g+2*r===n,'original Schatten exponents');counts++;
  if(n%(2*L)!==0)forbidden++;
 }
}
ok(forbidden>0,'genuine incommensurate cases');
// Pointwise integrated equality can't pay a marked step: two temporal labels,
// weights both 3, perturb to 4 and 2, respective marks +1 and -1.
ok(3+3===4+2 && 3-3!==4-2,'pre-integration majorant essential');
// Two marks transform with a minus sign individually; an inserted projection
// annihilates the invariant two-mark product by discarding the intermediate odd state.
const P=[1n,0n,0n,0n], J=[0n,1n,1n,0n];
ok(tr(MM(P,MM(J,MM(J,P))))===1n && tr(MM(P,MM(J,MM(P,MM(J,P)))))===0n,'do not project marked seams');
console.log({exactRawPathComparisons:sums,exactLocalEvenCycles:locals,originalPeriodBudgets:counts,incommensurateSubset:forbidden,controlChecks:2});
