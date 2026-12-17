// Exact matrix certificate for the symmetric magnetic/kinetic virial debit.
function check(q){if(!q)throw Error("assert "+count);count++}
let count=0, lowered=0;
const inner=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const sq=a=>inner(a,a);
const mv=([a,b,c,d],[x,y])=>[a*x+b*y,c*x+d*y];
const tr=([a,b,c,d])=>[a,c,b,d];
const adj=([a,b,c,d])=>[d,-b,-c,a];
for(let a=-4n;a<=4n;a++)for(let b=-4n;b<=4n;b++)
for(let c=-4n;c<=4n;c++)for(let d=-4n;d<=4n;d++){
 const M=[a,b,c,d], D=a*d-b*c;
 if(D===0n)continue;
 const U=adj(M), D2=D*D;
 for(const v of [[1n,0n],[0n,1n],[1n,1n],[1n,-2n]]){
  const A=mv(M,v),B=mv(U,v),C=mv(tr(M),v),F=mv(tr(U),v),n=sq(v);
  check(inner(A,F)===D*n);
  check(inner(B,C)===D*n);
  const mag=sq(A)*D2+sq(B), kin=sq(C)*D2+sq(F),den=2n*D2*n;
  check(mag*kin>=den*den);
  if(mag<den){lowered++;check(kin>den);}
 }
}
// A rational off-diagonal anisotropic rotation attains the inequality, even when det=1.
for(let p=1n;p<18n;p++)for(let q=p+1n;q<=25n;q++){
 // Actual A=[[0,p/q],[-q/p,0]], inverse is -A; numerator matrix:
 const M=[0n,p*p,-q*q,0n], scale=p*q, v=[0n,1n];
 check(sq(mv(M,v))===p**4n && sq(mv(tr(M),v))===q**4n);
 check(sq(mv(M,v))*sq(mv(tr(M),v))===scale**4n);
}
// Spatial Hessian on the two transverse directions, by direct torus incidence.
for(let L=5;L<=21;L++){
 const d=(a,b)=>+((a%L+L)%L===(b%L+L)%L);
 for(let x=0;x<L;x++){
  let sum=0;
  for(let y=0;y<L;y++)sum+=(d(y+1,x)-d(y,x))*(d(y+1,0)-d(y,0));
  check(sum===2*d(x,0)-d(x,1)-d(x,-1));
 }
}
console.log(JSON.stringify({count,lowered}));
