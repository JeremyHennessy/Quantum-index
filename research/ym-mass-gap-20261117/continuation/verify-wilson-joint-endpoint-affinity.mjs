// Reproduce in Node. Rational transfer fixtures, not a sampled Wilson spectrum.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a,Q=(a,b=1)=>{a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return [a/g,b/g]};
const z=Q(0),o=Q(1),h=Q(1,2),t=Q(2),A=([a,b],[c,d])=>Q(a*d+b*c,b*d),S=([a,b],[c,d])=>Q(a*d-b*c,b*d),M=([a,b],[c,d])=>Q(a*c,b*d),P=([a,b],k)=>Q(a**BigInt(k),b**BigInt(k));
const le=([a,b],[c,d])=>a*d<=c*b,eq=(a,b)=>le(a,b)&&le(b,a),sq=x=>P(x,2),arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)),sum=a=>a.reduce(A,z),check=(v,s)=>{if(!v)throw Error(s)};
const rot=(n,r,s,k)=>arr(n,i=>arr(n,j=>i===j?((i===r||i===s)?Q(1-k*k,1+k*k):o):i===r&&j===s?Q(-2*k,1+k*k):i===s&&j===r?Q(2*k,1+k*k):z));
const prod=(u,w)=>u.map(row=>arr(u.length,j=>sum(row.map((x,i)=>M(x,w[i][j])))));
let matrices=0,costs=0,entries=0,windows=0,controls=0;
for(let m=2;m<=6;m++)for(let k=1;k<=7;k++)for(let n=2;n<=6;n++)for(let d=1;d<n;d++){
 const U=prod(rot(m,0,m-1,k),rot(m,k%m,(k+1)%m,k+1)),l=arr(m,i=>i===0?o:Q(1+i%2,3+k%3)),delta=Q(d,2*n),alpha=S(o,delta);
 const Z=sum(l.map(i=>P(i,2*n)));
 let Qj=z,F=z,Frev=z,raw=z,comm=z,charged=z,high=z;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  const g=sq(U[i][j]),x=l[i],y=l[j],a=P(x,2*n),b=P(y,2*n),lq=sq(S(P(x,n),P(y,n))),mark=M(P(x,2*n-d),P(y,d));
  const ygap=S(A(M(alpha,a),M(delta,b)),mark);
  check(le(M(delta,lq),ygap)&&le(ygap,M(alpha,lq)),"entrywise Young bounds");entries++;
  Qj=A(Qj,M(g,lq));F=A(F,M(g,mark));Frev=A(Frev,M(g,M(P(y,2*n-d),P(x,d))));charged=A(charged,M(g,ygap));
  high=A(high,M(M(g,h),M(S(P(x,2*n-d),P(y,2*n-d)),S(P(x,d),P(y,d)))));
  const s=sum(arr(m,e=>M(M(U[i][e],U[j][e]),P(l[e],d))));
  const wt=M(P(x,n-d),P(y,n-d)),R=S(s,i===j?P(x,d):z);
  raw=A(raw,M(wt,sq(R)));
  const C=M(M(h,S(U[i][j],U[j][i])),S(P(y,d),P(x,d)));
  comm=A(comm,M(wt,sq(C)));
 }
 check(eq(S(Z,F),charged),"exact Gibbs debit");
 check(eq(S(Z,M(h,A(F,Frev))),high),"symmetric Gibbs debit");
 check(le(sq(charged),M(Z,raw))&&le(raw,M(t,charged)),"two-sided joint debit");
 check(le(comm,M(Q(d*d,n*n),Qj)),"all-window commutator");
 costs+=4;windows++;
 matrices++;
}
for(let n=1;n<=6;n++){
 const a=Q(1,2),old=Q(1,3);
 const Qj=z,H1=M(Q(4),P(a,2*n)),F=A(o,A(P(a,2*n),P(old,2*n)));
 check(eq(Qj,z)&&!eq(H1,z)&&le(o,F),"simultaneous exact symmetry with nonzero one-end cost");controls++;
}
console.log(JSON.stringify({matrices,costs,entries,windows,controls}));
