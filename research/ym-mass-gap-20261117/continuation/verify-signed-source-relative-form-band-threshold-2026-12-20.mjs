let checks=0;
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const F=(a,b=1n)=>{if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const n=(a,b=1)=>F(BigInt(a),BigInt(b)), add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]);
const sq=a=>mul(a,a),sum=x=>x.reduce(add,n(0)),dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i])));
const eq=(a,b,m)=>{if(a[0]*b[1]!==b[0]*a[1])throw Error(m);checks++},le=(a,b,m)=>{if(a[0]*b[1]>b[0]*a[1])throw Error(m);checks++};
const u=[1,1,1,1].map(x=>n(x,2)),g=[1,1,-1,-1].map(x=>n(x,2)),f=[1,-1,1,-1].map(x=>n(x,2)),k=[1,-1,-1,1].map(x=>n(x,2));
const addv=(a,b)=>a.map((x,i)=>add(x,b[i])),times=(a,c)=>a.map(x=>mul(x,c));
const mat=(v,l)=>u.map((_,i)=>u.map((_,j)=>sum(v.map((b,jj)=>mul(l[jj],mul(b[i],b[j]))))));
const mv=(a,v)=>a.map(row=>dot(row,v));
for(let a=2;a<=80;a++){
 const root=F(1n,2n**BigInt(a)),lam=sq(root);
 for(const D of [16,24,32,48,64]){
  const t=div(sq(lam),n(D)),den=add(n(1),sq(t)),s=div(mul(n(2),t),den),c=div(sub(n(1),sq(t)),den);
  const G=addv(times(g,c),times(f,s)),H=addv(times(g,sub(n(0),s)),times(f,c));
  const U=[u,G,H,k],W=[u,g,f,k],l=[n(0),lam,n(1),n(1)],x=mat(U,l),y=mat(W,l);
  eq(add(sq(s),sq(c)),n(1),"rotation unit");
  for(let i=0;i<4;i++){
   eq(sum(x[i]),n(0),"valid row sum");eq(sum(y[i]),n(0),"reference row sum");
   const z=mv(x,U[i]); for(let j=0;j<4;j++){eq(z[j],mul(l[i],U[i][j]),"isospectral"); if(i!==j)le(x[i][j],n(0),"Markov offdiagonal");}
  }
  eq(sq(dot(G,f)),sq(s),"unchanged source soft weight");eq(dot(g,f),n(0),"reference source dark");
  le(div(sq(s),pow(lam,4)),n(1),"bounded inverse fourth");
  le(div(n(1),mul(n(D*D),lam)),div(sq(s),pow(lam,5)),"inverse fifth growth");
  const dgg=div(dot(g,mv(x,g).map((z,i)=>sub(z,mv(y,g)[i]))),lam);
  const dgf=div(dot(g,mv(x,f).map((z,i)=>sub(z,mv(y,f)[i]))),root);
  eq(dgg,div(mul(sub(n(1),lam),sq(s)),lam),"relative top diagonal");
  eq(sq(dgf),sq(div(mul(sub(n(1),lam),mul(s,c)),root)),"relative offdiagonal magnitude");
  le(sq(s),mul(n(4),mul(lam,sq(dgf))),"sharp relative bound at low band");
 }
}
function pow(a,j){return F(a[0]**BigInt(j),a[1]**BigInt(j))}
console.log(checks+" exact checks");