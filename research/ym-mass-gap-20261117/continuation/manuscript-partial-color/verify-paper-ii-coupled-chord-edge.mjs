// Exact finite modular checks; theorem uses the analytic boundary sign.
const P=65521, mod=x=>((x%P)+P)%P, ok=(u,m)=>{if(!u)throw Error(m)};
const pow=(x,e)=>{let a=1;for(x=mod(x);e;e>>=1,x=mod(x*x))if(e&1)a=mod(a*x);return a;};
const inv=x=>{ok(mod(x)!==0,"unit required");return pow(x,P-2);};
const F=[1];for(let j=1;j<1500;j++)F.push(mod(F[j-1]*j));
const I=F.map(inv),mul=(a,b)=>mod(a*b),sg=j=>j%2?-1:1;
const c=(n,j)=>j<0||j>n?0:mul(mul(F[n],I[j]),I[n-j]);
const beta=(x,y)=>mul(mul(F[x],F[y]),I[x+y+1]);
const counts={boundaryBlocks:0,relaxedTerminalMultiplicities:0,exactEdgeBlocks:0,subcriticalEnvelopeBlocks:0,closedEnvelopeChecks:0,analyticSigns:0,jacobiMoments:0};
function matrixRank(M){
 const A=M.map(r=>Int32Array.from(r,mod));let z=0;
 for(let j=0;j<(A[0]?.length??0);j++){
  let i=z;while(i<A.length&&!A[i][j])i++;
  if(i===A.length)continue;
  [A[z],A[i]]=[A[i],A[z]];
  const u=inv(A[z][j]);
  for(let k=z+1;k<A.length;k++)if(A[k][j]){
   const v=mul(A[k][j],u);A[k][j]=0;
   for(let l=j+1;l<A[k].length;l++)A[k][l]=mod(A[k][l]-v*A[z][l]);
  }
  z++;
 }
 return z;
}
function table(q,g,k){
 const B=3*q+2,d=2*q-g,R=[];
 for(let r=0;r<=2*g;r++){
  const t=k-r;if(t<0||t>d)continue;
  const h=B+q+g-2*r;
  for(let i=0;i<=Math.min(g,r);i++){
   const D=[Array.from({length:g+1},(_,v)=>mod(sg(r-i+v)*c(i,v)))];
   for(let j=0;j<t;j++)D.push(D[j].map((x,v)=>mod((B-r-j+v)*x+(v>0?(g-v+1)*D[j][v-1]:0))));
   R.push({r,i,t,h,D});
  }
 }
 return R;
}
function entry({t,h,D},v,u){
 const j=t-u;
 if(j<0)return 0;
 return mod(sg(j)*mul(mul(c(t,j),mul(I[h],F[h-j])),D[j][v]));
}
// Expand beta moment before any integrations by parts; q>=2g here.
function directMoment(q,g,r,e,i){
 const m=2*q+1-g,d=q-r,A=3*q+2-r;let v=0;
 for(let j=0;j<=e;j++)if(e-j<=i)
    v=mod(v+sg(j+i)*mul(mul(c(m,j),c(i,e-j)),beta(d+i+j,A+e-j)));
 return v;
}
function block(q,g,k,edge=false){
 const R=table(q,g,k),d=2*q-g,a=2*q+1,m=a-g,z=q-g,rows=[];
 for(let v=0;v<=g;v++)for(let u=0;u<z-v;u++)rows.push(R.map(x=>entry(x,v,u)));
 for(let r=g+1;r<=2*g;r++)if(k>=r&&k-r<=d)
  for(let e=0;e<r-g;e++)rows.push(R.map(x=>x.r===r?directMoment(q,g,r,e,x.i):0));
 if(edge) {
  const factor=v=>mul(mul(c(a,m+v),c(d,z-v)),mul(F[q+v],I[v]));
  for(let v=1;v<=g;v++)rows.push(R.map(x=>mod(factor(0)*entry(x,v,z-v)-factor(v)*entry(x,0,z))));
 }
 return R.length-matrixRank(rows);
}
const pos=x=>Math.max(0,x);
const envelope=(q,g,k,v)=>pos(pos(Math.min(2*g-v,k)-Math.max(v,k-(2*q-g))+1)-pos(q-g-v));
for(let g=1;g<=6;g++){
 const q=3*g,d=2*q-g;
 for(let k=0;k<=d+2*g;k++){
  const lax=block(q,g,k,false),strong=block(q,g,k,true);
  ok(lax===Number(2*g<=k&&k<=5*g),"the weakened initial-jet system has one terminal slot at sampled critical weights");
  ok(strong===0,"first full pair edge removes every tested residual");
  counts.boundaryBlocks++;counts.relaxedTerminalMultiplicities+=lax;counts.exactEdgeBlocks++;
 }
}
for(let g=1;g<=4;g++)for(let h=1;h<=g;h++){
 const q=3*g-h;
 for(let k=0;k<=2*q+g;k++){
  let e=0;for(let v=0;v<=g;v++)e+=envelope(q,g,k,v);
  ok(block(q,g,k,false)<=e,"sampled local defect upper");
  counts.subcriticalEnvelopeBlocks++;
 }
}
for(let g=1;g<=99;g++)for(let h=0;h<=g;h++){
 const q=3*g-h;
 let e=0;
 for(let v=0;v<=g;v++)for(let k=v;k<=2*q+g-v;k++)e+=envelope(q,g,k,v);
 ok(e===(q+1)*(h+2)*(h+1)/2+(h+2)*(h+1)*h/6,"defect envelope convolution");
 counts.closedEnvelopeChecks++;
}
for(let g=1;g<=40;g++){
 const A=7*g+2,B=g,lambda=g*(g+A+B+1);
 // Compute Jacobi polynomial via its ODE in z-1, without using endpoint vertex formula.
 const a=[1];
 for(let j=0;j<g;j++)a.push(mul(mul(a[j],lambda-j*(j+A+B+1)),inv((j+1)*(j+A+1))));
 for(let e=0;e<g;e++){
  const v=a.reduce((s,x,j)=>mod(s+sg(j)*mul(x,beta(B+e,A+j))),0);
  ok(v===0,"Jacobi orthogonality against all lower monomials");counts.jacobiMoments++;
 }
 for(const k of [2*g,3*g,5*g]){
  const xi=r=>(k-r)*(13*g+3-k-r);
  const P0=g*k,P1=mod(g*(k-2*g)-(7*g+3)*a[1]);
  ok(mod((P0-P1)*2)===mod(xi(0)-xi(2*g)),"barycentric edge slope is 1/2");
  const m=5*g+1,d=5*g,n=6*g+1;
  const ratio=mul(mul(mul(c(n,m+1),c(d,2*g-1)),3*g+1),inv(mul(c(n,m),c(d,2*g))));
  ok(ratio===mul(2*g*g,inv(5*g+2))&&ratio!==mod(-g),"physical first pair edge and forced adjacent jet differ");
  counts.analyticSigns++;
 }
}
console.log(JSON.stringify(counts));
