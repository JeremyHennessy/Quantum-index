// Exact sign algebra and independent compact SU(2) character-moment checks.
let signs=0,edgeCases=0,triangleCases=0,haarCases=0;
const check=(x,m)=>{if(!x)throw Error(m)};
function parity(edges,n,k){
  const a=edges.map((_,i)=>BigInt(11+k+3*i)),b=edges.map((_,i)=>BigInt(i+1));
  let lhs=0n,rhs=0n;
  for(let mask=0;mask<(1<<n);mask++){
    let p=1n;for(let j=0;j<edges.length;j++){
     const [u,v]=edges[j];p*=a[j]+(((mask>>u)^(mask>>v))&1?-b[j]:b[j]);
    }lhs+=p;
  }
  for(let S=0;S<(1<<edges.length);S++){
   let odd=0,p=1n;
   for(let j=0;j<edges.length;j++){
    if((S>>j)&1){const [u,v]=edges[j];odd^=(1<<u)|(1<<v);p*=b[j]}else p*=a[j]
   }
   if(!odd)rhs+=p;
  }
  check(lhs===rhs*BigInt(1<<n),"exact even subgraph sum");
  if(edges.length===n-1)check(rhs===a.reduce((p,x)=>p*x,1n),"tree signs factorize");
}
for(let n=2;n<=7;n++){
 const line=Array.from({length:n-1},(_,j)=>[j,j+1]),star=line.map((_,j)=>[0,j+1]);
 for(let k=0;k<20;k++){parity(line,n,k);parity(star,n,k);signs+=2}
}
for(const g of [[[0,1],[1,2],[2,0]],[[0,1],[1,2],[2,3],[3,0]],[[0,1],[1,2],[2,0],[2,3],[3,1]],[[0,1],[1,2],[2,3],[3,4],[4,0]]])
  for(let k=0;k<20;k++){parity(g,1+Math.max(...g.flat()),k);signs++;}
function mul(P,Q){const R=Array(P.length+Q.length-1).fill(0);
 for(let i=0;i<P.length;i++)for(let j=0;j<Q.length;j++)R[i+j]+=P[i]*Q[j];return R;
}
const N=10,U=[[1],[0,1]];
for(let k=1;k<N;k++){let p=[0,...U[k]];for(let i=0;i<U[k-1].length;i++)p[i]-=U[k-1][i];U.push(p);}
const C=[1];
for(let k=1;k<=22;k++)C.push(C[k-1]*(4*k-2)/(k+1));
const integral=P=>P.reduce((s,x,i)=>s+(i%2?0:x*C[i/2]),0);
const G=[[],[]],adj=[-1,0,1];
for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){
 const p=mul(U[i],U[j]);G[0].push(integral(p));G[1].push(integral(mul(p,adj)));
 check(integral(p)===(i===j?1:0),"character Haar normalization");haarCases++;
}
const gm=(i,j,mark)=>G[mark][i*(N+1)+j];
function In(n,t){
 let a=1;for(let j=1;j<=n;j++)a*=t/(2*j);
 let s=a;for(let k=1;k<=45;k++){a*=t*t/(4*k*(n+k));s+=a;}return s;
}
function ker(faces,kap=1){return U.map((_,k)=>(In(k+1,kap)/In(1,kap))**faces);}
function pair(W,V){
 const raw=(m,n)=>{let s=0;
  for(let i=0;i<=N;i++)for(let j=0;j<=N;j++)s+=W[i]*V[j]*gm(i,j,m)*gm(i,j,n);return s;};
 const Z=raw(0,0),a=raw(1,0)/Z,b=raw(0,1)/Z;
 return raw(1,1)/Z-a*b;
}
const One=U.map((_,i)=>+(i===0));
for(const ka of [1,1.4,2])for(const n of [5,6,8,10]){
 const W=ker(n,ka),V=ker(n+1,ka),eta=W[2]+V[2]+W[1]*V[1];
 const t=pair(W,One),s=pair(W,V);
 check(Math.abs(t/W[2]-1)<1e-10,"one annulus exact covariance u");
 check(Math.abs(s/eta-1)<.035,"two annuli neutral covariance relative estimate");
 edgeCases+=2;
}
function triple(W,evenOnly=false){
 const raw=(m,n,o)=>{let s=0;
  for(let i=0;i<=N;i++)for(let j=0;j<=N;j++)for(let k=0;k<=N;k++)
    if(!evenOnly||((i|j|k)&1)===0) s+=W[i]*W[j]*W[k]*gm(i,k,m)*gm(i,j,n)*gm(j,k,o);
  return s;};
 const Z=raw(0,0,0),a=raw(1,0,0)/Z;
 return raw(1,1,1)/Z-3*a*raw(1,1,0)/Z+2*a**3;
}
for(const n of [4,5,6,7,8,9,10,11,12]){
 const W=ker(n),w=W[1],u=W[2];
 check(u<w*w,"fundamental-pair dominance over direct adjoint");
 check(Math.abs(triple(W)/w**3-1)<.085,"connected triangle has leading odd-cycle neutral third cumulant");
 check(Math.abs(triple(W,true)/w**3)<.085,"edgewise sign projection misses the triangle term");
 triangleCases+=3;
}
console.log(JSON.stringify({signs,haarCases,edgeCases,triangleCases,triangle6:triple(ker(6))/ker(6)[1]**3}));
