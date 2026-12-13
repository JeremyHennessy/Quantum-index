// Standalone Node check: compact kernel signs, exact stopped glue with a
// retained seam, and distinct rational algebra of the true-frequency identity.
const ck=(b,w)=>{if(!b)throw Error(w)};
let compact=0,negative=0;
const char=(j,t)=>t===0?j+1:t===Math.PI?(j%2?-j-1:j+1):Math.sin((j+1)*t)/Math.sin(t);
const K=(r,t)=>1+Array.from({length:20},(_,i)=>{
 const j=i+1;return(j+1)*Math.exp(-r*j*(j+2)/2)*char(j,t);
}).reduce((a,b)=>a+b,0);
for(const ell of [12,16,24])for(let u=0;u<=24;u++){
 const t=Math.PI*u/24,free=K(2*ell,t),limit=K(2*ell,0)/free;
 ck(free>0&&Math.abs(free-1)<=5*Math.exp(-3*ell)+Number.EPSILON,"compact heat envelope");
 for(const j of [1,2,3,4]){
  const inside=(j+1)*Math.exp(-ell*j*(j+2))*char(j,t)/free;
  ck(Math.abs(inside)<=limit,"operator insertion heat-ratio bound");
  if(inside<0)negative++;compact++;
 }
}
const sum=x=>x.reduce((a,b)=>a+b,0n);
const make=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const product=(A,B)=>make(A.length,(i,j)=>sum(A[i].map((v,k)=>v*B[k][j])));
const lens=[0,1],M=[3,1,2,4];
const H=(t,x,y,z,w)=>BigInt((x===z?3:1)*(y===w?4:2)*(1+(t+2*x+3*y+4*z+M[t]*w)%5));
const F0=[[2n,-1n],[4n,1n]],F1=[[0n,3n],[-2n,1n]],id=[[1n,0n],[0n,1n]];
const T=Array.from({length:4},(_,t)=>make(4,(i,j)=>H(t,i>>1,i&1,j>>1,j&1)));
const lift=F=>make(4,(i,j)=>(i&1)===(j&1)?F[i>>1][j>>1]:0n);
function direct(A,B){
 const D=[T[0],lift(A),T[1],T[2],lift(B),T[3]].reduce(product);
 return sum(lens.flatMap(g=>Array.from({length:4},(_,i)=>D[i][g?i^3:i])));
}
let glue=0,nontrivial=0,totals=[];
for(const [A,B] of [[id,id],[F0,id],[id,F1],[F0,F1]]){
 let total=0n;
 for(const g of lens)for(const x0 of lens)for(const x2 of lens)for(const y0 of lens)for(const y1 of lens)for(const y2 of lens)for(const y3 of lens){
  const x4=x0^g,y4=y0^g;
  const a=(x,z,F)=>H(0,x0,y0,x,y1)*F[x][z]*H(1,z,y1,x2,y2);
  const b=(x,z,F)=>H(2,x2,y2,x,y3)*F[x][z]*H(3,z,y3,x4,y4);
  const D0=sum(lens.map(x=>a(x,x,id))),D1=sum(lens.map(x=>b(x,x,id)));
  const N0=sum(lens.flatMap(x=>lens.map(z=>a(x,z,A)))),N1=sum(lens.flatMap(x=>lens.map(z=>b(x,z,B))));
  ck(D0>0n&&D1>0n,"actual unmarked stopped denominators positive");
  // Exact ratio product under the common exterior marginal D0*D1.
  ck((D0*D1*N0*N1)%(D0*D1)===0n,"exact ratio product cancellation");
  total+=(D0*D1*N0*N1)/(D0*D1);glue++;if(N0*N1<0)nontrivial++;
 }
 ck(total===direct(A,B),"exact direct matrix trace with retained seam");
 totals.push(total);
}
ck(totals[0]*totals[3]!==totals[1]*totals[2],"surviving exterior contribution");
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;};
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const d=gcd(a,b);return[a/d,b/d];}
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const zm=(A,B)=>make(A.length,(i,j)=>A[i].reduce((x,v,k)=>plus(x,mul(v,B[k][j])),Q(0)));
const mplus=(A,B)=>make(A.length,(i,j)=>plus(A[i][j],B[i][j]));
const mscale=(q,A)=>make(A.length,(i,j)=>mul(q,A[i][j]));
const cm=(A,B)=>mplus(zm(A,B),mscale(Q(-1),zm(B,A)));
let debit=0;
for(let k=1;k<=7;k++){
 const levels=[0,k,k,2*k+1,4*k],n=levels.length;
 const K0=make(n,(i,j)=>Q(i===j?levels[i]:0));
 const V=make(n,(i,j)=>Q((i+j+i*j+k)%7-3,1+(i+j)%3));
 const g=Q(k,37+k),H=mplus(K0,mscale(g,V));
 const A=make(n,(i,j)=>Q((5*i+3*j+i*j+k)%13-6,1+(i+j+k)%5));
 const gamma=B=>make(n,(i,j)=>levels[i]===levels[j]?Q(0):mul(Q(1,levels[i]-levels[j]),B[i][j]));
 const ex=(W,n)=>{while(n--)W=cm(H,W);return W;};
 const pol=[A];for(let j=1;j<=5;j++)pol.push(gamma(pol.at(-1)));
 const target=cm(K0,pol[1]);
 for(let L=1;L<=5;L++){
  let rhs=ex(pol[L],L);
  for(let j=1;j<=L;j++)rhs=mplus(rhs,mscale(neg(g),ex(cm(V,pol[j]),j-1)));
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   ck(String(rhs[i][j])===String(target[i][j]),"exact operator charge telescope");debit++;
  }
 }
}
let spatialChecks=0;
for(const l of [4,5,6,9,12])for(const r of [2,4,6])for(const M of [4,6,8,20,64]){
 const q=1/8,r0=q**(1/8),t=Math.max(0,M/2-4);let v=0;
 for(let i=0;i<l;i++)for(let j=0;j<l;j++)for(let k=0;k<l;k++){
  const d=Math.min(i,l-i)+Math.min(j,l-j)+Math.min(k,l-k);
  v+=q**Math.max(t,Math.max(0,d-2*r)/4);
 }
 ck(v<=q**(t/2)*r0**(-2*r)*((1+r0)/(1-r0))**3*(1+1e-13),"uniform spatial row sum");
 spatialChecks++;
}
ck(compact===300&&negative>0&&glue===512&&debit===875,"declared complete checks");
console.log(JSON.stringify({compact,negative,glue,nontrivial,debit,spatialChecks,exactTraces:totals.map(String)}));
