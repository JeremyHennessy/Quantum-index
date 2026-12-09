// Independent exact quotient-budget check. Counts coefficient positions only,
// not dimensions of actual representation cut ranges.
const B2 = x => x < 2n ? 0n : x*(x-1n)/2n;
const B3 = x => x < 3n ? 0n : x*(x-1n)*(x-2n)/6n;
let small=0,positions=0,growing=0,lossTerms=0;
for(let D=0;D<=26;D++)for(let rho=1;rho<=D+3;rho++){
 let v=0n,w=0n;
 for(let a=0;a<=D;a++)for(let b=0;b<=D-a;b++){
  if(a>=rho)v++;
  if(a>=rho&&b>=rho)w++;
  positions++;
 }
 if(v!==B2(BigInt(D-rho+2)) || w!==B2(BigInt(D-2*rho+2)))throw Error("coefficient count");
 small++;
}
for(let q=10n;q<=1000n;q+=10n){
 const m=20n*q,h=q/10n,n=32n*m,p=28n*m,R=2n*m+q+2n*h,L=19n*m+q-h,M=2n*p-n-L;
 const top=(R+1n)*B2(p-L+1n);
 let bottom=0n,loss=0n;
 for(let r=0n;r<=R;r++){
  const d=n+r,D=d-L,rho=d-p+1n;
  if(L<2n*rho||D<2n*rho)throw Error("uniform interpolation support");
  const x=B2(D-rho+2n),y=B2(D-2n*rho+2n);
  if(x<=y||x!==B2(p-L+1n)||y!==B2(M-r))throw Error("band budget");
  bottom+=y;loss+=x-y;
  lossTerms++;
 }
 const expected=B3(M+1n)-B3(M-R);
 if(bottom!==expected||loss!==top-expected)throw Error("summed rank");
 growing++;
}
console.log(JSON.stringify({small,positions,growing,lossTerms}));
