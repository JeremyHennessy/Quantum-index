let checks=0;
const F=(n,d=1n)=>{if(d<0n){n=-n;d=-d}let a=n<0n?-n:n,b=d;while(b){const q=a%b;a=b;b=q}return[n/a,d/a]};
const Z=F(0n),I=F(1n),T=F(2n),neg=x=>[-x[0],x[1]];
const A=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),M=(x,y)=>F(x[0]*y[0],x[1]*y[1]),S=(x,y)=>A(x,neg(y)),D=(x,y)=>F(x[0]*y[1],x[1]*y[0]);
const P=(x,k)=>k<0?D(I,P(x,-k)):F(x[0]**BigInt(k),x[1]**BigInt(k));
function eq(x,y){checks++;if(x[0]!==y[0]||x[1]!==y[1])throw Error(x+" vs "+y)}
for(let q=2;q<=14;q++)for(let u=1;u<q;u++){
 const r=F(BigInt(u),BigInt(q)),cos=k=>D(A(P(r,k),P(r,-k)),T),sin=k=>D(S(P(r,-k),P(r,k)),T),v=D(I,M(T,sin(1)));
 for(let L=2;L<=12;L++){
  const c=(i,j)=>D(M(cos(Math.min(i,j)),cos(L-Math.max(i,j))),M(sin(1),sin(L)));
  const k=i=>D(sin(L-i),sin(L));
  const v0=D(cos(L),M(sin(1),sin(L))),v1=D(I,M(sin(1),sin(L)));
  // Solve the full free endpoint and interior precision equations.
  for(let i=0;i<=L;i++)for(let j=0;j<=L;j++){
   const diag=M(M(i===0||i===L?I:T,cos(1)),c(i,j));
   eq(A(diag,A(i===0?Z:neg(c(i-1,j)),i===L?Z:neg(c(i+1,j)))),i===j?I:Z);
   const stat=M(v,P(r,Math.abs(i-j)));
   const conditioned=D(M(sin(Math.min(i,j)),sin(L-Math.max(i,j))),M(sin(1),sin(L)));
   const mean=A(M(v0,A(M(k(i),k(j)),M(k(L-i),k(L-j)))),M(v1,A(M(k(i),k(L-j)),M(k(L-i),k(j)))));
   eq(A(conditioned,mean),c(i,j));
   eq(S(c(i,j),stat),D(M(v,A(A(P(r,i+j),P(r,2*L-i-j)),A(P(r,2*L+i-j),P(r,2*L+j-i)))),S(I,P(r,2*L))));
  }
  // Read off endpoint marginal directly from its Schur complement inverse.
  eq(c(0,0),v0);eq(c(0,L),v1);
  const diag=M(sin(1),D(cos(L),sin(L))),off=neg(D(sin(1),sin(L)));
  eq(A(M(diag,v0),M(off,v1)),I);eq(A(M(diag,v1),M(off,v0)),Z);
 }
}
console.log(checks+" exact rational identities");
