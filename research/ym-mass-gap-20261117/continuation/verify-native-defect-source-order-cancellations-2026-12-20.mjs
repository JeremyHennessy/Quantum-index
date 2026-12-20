let checks=0;
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const frac=(a,b=1n)=>{if(b===0n)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const n=(a,b=1)=>frac(BigInt(a),BigInt(b));
const plus=(a,b)=>frac(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),times=(a,b)=>frac(a[0]*b[0],a[1]*b[1]), minus=(a,b)=>plus(a,[-b[0],b[1]]), over=(a,b)=>frac(a[0]*b[1],a[1]*b[0]);
const sum=a=>a.reduce(plus,n(0)), pow=(a,j)=>frac(a[0]**BigInt(j),a[1]**BigInt(j));
const eq=(a,b,m)=>{if(a[0]!==b[0]||a[1]!==b[1])throw Error(m);checks++};
const lt=(a,b,m)=>{if(a[0]*b[1]>=b[0]*a[1])throw Error(m);checks++};
const ids=[0,1,2],one=n(1),v1=[one,one,one],g=[n(-1),one,one];
for(let R=1;R<=12;R++)for(let S=1;S<=12;S++)for(let z=1;z<=8;z++){
 const r=n(R,30),s=n(S,13),y=n(1,2**(z+2)),lambda=minus(one,y);
 const pi=[n(1,2),over(minus(one,r),n(2)),over(r,n(2))];
 const B=[[one,n(0),n(0)],[n(0),minus(one,r),r],[n(0),minus(one,r),r]];
 const P=ids.map(i=>ids.map(j=>plus(times(lambda,plus(times(minus(one,s),B[i][j]),i===j?s:n(0))),times(y,pi[j]))));
 const mv=(A,v)=>A.map(a=>sum(a.map((x,j)=>times(x,v[j]))));
 const k=v=>mv(P,v).map((x,j)=>minus(v[j],x));
 const ip=(a,b)=>sum(a.map((x,j)=>times(pi[j],times(x,b[j]))));
 const u=ids.map(i=>minus(n(Number(i===2)),pi[2])),a=k(k(k(u)));
 const J=P.map((row,i)=>row.map((p,j)=>times(p,over(plus(a[i],a[j]),n(2)))));
 const w=mv(J,v1),mu=ip(v1,w),full=ip(g,w),zeta=times(pi[2],w[2]),d=P[2][2],L=minus(one,d),t=over(y,L);
 for(let i=0;i<3;i++){eq(sum(P[i]),one,"row normalization");eq(mv(P,g)[i],times(lambda,g[i]),"slow eigenpair");for(let j=0;j<3;j++)eq(times(pi[i],P[i][j]),times(pi[j],P[j][i]),"reversibility");}
 eq(mu,n(0),"anchored mark centered");
 eq(full,times(times(minus(one,over(y,n(2))),pow(y,3)),pi[2]),"original spectral amplitude");
 lt(d,plus(r,times(s,minus(one,r))),"short dwell");
 const retained=minus(full,zeta),c=times(plus(times(P[2][0],g[0]),times(P[2][1],g[1])),pi[2]);
 let x=retained;
 for(let j=0;j<3;j++){
  const term=times(times(c,w[2]),over(pow(y,j),pow(L,j+1)));
  eq(term,times(times(minus(one,t),pow(t,j)),zeta),"exact first return order");
  x=plus(x,term);
  eq(x,minus(full,times(pow(t,j+1),zeta)),"cancellation of signed terms");
 }
}
console.log(checks+" exact checks");