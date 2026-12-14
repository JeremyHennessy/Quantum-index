// Node >= 18, no dependencies. Full finite matrices versus rank-local Green formula.
const assert=(b,m)=>{if(!b)throw Error(m);};
const arr=(n,m,f)=>Array.from({length:n},(_,i)=>Float64Array.from({length:m},(_,j)=>f(i,j)));
const transpose=a=>arr(a[0].length,a.length,(i,j)=>a[j][i]);
const mul=(a,b)=>arr(a.length,b[0].length,(i,j)=>a[i].reduce((s,v,k)=>s+v*b[k][j],0));
const I=n=>arr(n,n,(i,j)=>+(i===j));
const plus=(a,b,scale=1)=>arr(a.length,a[0].length,(i,j)=>a[i][j]+scale*b[i][j]);
function logCholesky(a){const n=a.length;let l=a.map(x=>Float64Array.from(x)),s=0;
 for(let i=0;i<n;i++){for(let j=0;j<=i;j++){
    let r=l[i][j];for(let k=0;k<j;k++)r-=l[i][k]*l[j][k];
    if(i===j){assert(r>0,"connection positivity");l[i][i]=Math.sqrt(r);s+=Math.log(r)}else l[i][j]=r/l[j][j];
 }}return s;}
function determinant(a){const n=a.length,M=a.map(x=>Float64Array.from(x));let d=1;
 for(let i=0;i<n;i++){let u=i;for(let j=i+1;j<n;j++)if(Math.abs(M[j][i])>Math.abs(M[u][i]))u=j;
  if(i!==u){[M[i],M[u]]=[M[u],M[i]];d=-d;}let p=M[i][i];assert(Math.abs(p)>1e-14,"nonzero pivot");d*=p;
  for(let j=i+1;j<n;j++){let c=M[j][i]/p;for(let k=i+1;k<n;k++)M[j][k]-=c*M[i][k];}
 }return d;
}
function inv(a){const n=a.length,M=arr(n,2*n,(i,j)=>j<n?a[i][j]:+(j===i+n));
 for(let i=0;i<n;i++){let u=i;for(let j=i+1;j<n;j++)if(Math.abs(M[j][i])>Math.abs(M[u][i]))u=j;
  [M[i],M[u]]=[M[u],M[i]];let p=M[i][i];assert(Math.abs(p)>1e-14,"inverse pivot");
  for(let j=0;j<2*n;j++)M[i][j]/=p;
  for(let j=0;j<n;j++)if(j!==i){let c=M[j][i];for(let k=0;k<2*n;k++)M[j][k]-=c*M[i][k];}
 }return M.map(x=>x.slice(n));}
const sub=(a,b)=>a.map((v,j)=>v-b[j]);
const twists=[[0,1,0],[1,0,0],[1,1,0]];
const one=[0,0,0], x=[1,0,0];
function green(L,b){
 const terms=[],n=L**3;
 for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let k=0;k<L;k++){
  const p=[i,j,k].map((v,a)=>(2*v+b[a])*Math.PI/L);
  terms.push([p,1/(n*(6-2*p.reduce((s,q)=>s+Math.cos(q),0)))]);
 }
 return d=>terms.reduce((s,[p,w])=>s+w*Math.cos(p.reduce((r,q,a)=>r+q*d[a],0)),0);
}
function full(L,b,flips){
 const N=L**3,a=arr(N,N,(i,j)=>i===j?6:0),ix=p=>(p[0]*L+p[1])*L+p[2], keys=new Set(flips.map(p=>p.join()));
 for(let u=0;u<L;u++)for(let v=0;v<L;v++)for(let w=0;w<L;w++){
  const p=[u,v,w],i=ix(p);
  for(let d=0;d<3;d++){let q=[...p];q[d]=(p[d]+1)%L;let j=ix(q);
   const seam=!!b[d]&&q[d]===0,flipped=d===0&&keys.has(p.join());
   const s=seam!==flipped?1:-1;a[i][j]+=s;a[j][i]+=s;
  }
 }return logCholesky(a);
}
function small(L,b,flips){
 const g=green(L,b),p=flips.flatMap(u=>[u,[u[0]+1,u[1],u[2]]]), n=p.length;
 if(n===0)return 0;
 const G=arr(n,n,(i,j)=>g(sub(p[i],p[j]))),V=arr(n,n,(i,j)=>(i^1)===j?2:0);
 return Math.log(determinant(plus(I(n),mul(G,V))));
}
let matrixChecks=0,maxErr=0,three=[];
for(const L of [4,8]){
 const e=[1,0,0],f=[1,L===4?2:3,L===4?0:1],base=twists.map(b=>full(L,b,[]));
 for(let c=0;c<3;c++)for(const fs of [[e],[f],[e,f]]){
  let y=full(L,twists[c],fs)-base[c],p=small(L,twists[c],fs);
  maxErr=Math.max(maxErr,Math.abs(y-p));assert(Math.abs(y-p)<2e-8,"actual covariant Laplacian differs from finite rank");matrixChecks++;
 }
 for(const [ax,bx] of [[0,0],[0,1],[2,1]]){let ratio=0;
  for(let c=0;c<3;c++)if(c!==ax&&c!==bx)
    ratio-=.5*(small(L,twists[c],[e,f])-small(L,twists[c],[e])-small(L,twists[c],[f]));
  assert(Number.isFinite(ratio),"cross odds");three.push(+ratio.toFixed(8));
 }
}
// Independent dense six-dimensional calculation of zero-momentum local block.
function rotation(a,q){
 const [u,v,w]=a,c=Math.cos(q),s=Math.sin(q),K=[[0,-w,v],[w,0,-u],[-v,u,0]];
 return arr(3,3,(i,j)=>c*+(i===j)+(1-c)*a[i]*a[j]+s*K[i][j]);
}
const axes=[[0,0,1],[0,1,0],[1,1,1].map(x=>x/Math.sqrt(3)),[2,1,3].map(x=>x/Math.sqrt(14))];
let angleChecks=0;
for(const a of axes)for(const th of [0,.01,.27,1.28,Math.PI/2,2.63,Math.PI])for(const gp of [.27,.35,.74]){
 const g0=(gp+1/6)/2,g1=(gp-1/6)/2;
 const G=arr(6,6,(i,j)=>i%3!==j%3?0:(i<3)===(j<3)?g0:g1);
 const O=rotation(a,th),B=plus(I(3),O,-1),V=arr(6,6,(i,j)=>i<3&&j>=3?B[i][j-3]:j<3&&i>=3?B[j][i-3]:0);
 const Z=mul(V,inv(plus(I(6),mul(G,V)))),C=arr(3,3,(i,j)=>Z[i][j]+Z[i+3][j]+Z[i][j+3]+Z[i+3][j+3]);
 const b=1-Math.cos(th),alpha=8*b/(6-b+4*gp*b);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)assert(Math.abs(C[i][j]-alpha*(+(i===j)-a[i]*a[j]))<1e-12,"rotation scattering");
 const d=(6-b+4*gp*b)/6;assert(Math.abs(determinant(plus(I(6),mul(G,V)))-d*d)<1e-12,"conditional weight determinant");angleChecks++;
}

function mixedFull(L,defects){
 const q=L**3,n=q*3,A=arr(n,n,(i,j)=>i===j?6:0), ix=p=>(p[0]*L+p[1])*L+p[2];
 for(let u=0;u<L;u++)for(let v=0;v<L;v++)for(let w=0;w<L;w++){
  const p=[u,v,w],i=ix(p);
  for(let d=0;d<3;d++){
   let t=[...p];t[d]=(p[d]+1)%L;let j=ix(t);
   const B=d===0?defects.find(x=>x[0].join()===p.join())?.[1]:null;
   for(let c=0;c<3;c++)for(let b=0;b<3;b++){
    const v=B?B[c][b]:c===b?(t[d]===0&&twists[c][d]?-1:1):0;
    A[3*i+c][3*j+b]-=v;A[3*j+b][3*i+c]-=v;
   }
  }
 }return logCholesky(A);
}
function mixedPair(L,p,q,R,V){
 const gs=twists.map(b=>green(L,b)),ends=p=>[p,[p[0]+1,p[1],p[2]]];
 const block=(p,q)=>{const P=ends(p),Q=ends(q);return arr(6,6,(i,j)=>i%3===j%3?gs[i%3](sub(P[Math.floor(i/3)],Q[Math.floor(j/3)])):0);};
 function T(p,R){const B=plus(I(3),R,-1),v=arr(6,6,(i,j)=>i<3&&j>=3?B[i][j-3]:j<3&&i>=3?B[j][i-3]:0);return mul(v,inv(plus(I(6),mul(block(p,p),v))));}
 const cross=block(p,q);
 return -.5*Math.log(determinant(plus(I(6),mul(mul(mul(transpose(cross),T(p,R)),cross),T(q,V)),-1)));
}
const mixed=[];
for(const [ai,bi,t,u] of [[0,2,.38,1.79],[3,0,2.09,1.31],[1,3,Math.PI,.78],[2,1,2.23,2.4]]){
 const p=[1,0,0],q=[1,2,1],R=rotation(axes[ai],t),V=rotation(axes[bi],u);
 const direct=-.5*(mixedFull(4,[[p,R],[q,V]])+mixedFull(4,[])-mixedFull(4,[[p,R]])-mixedFull(4,[[q,V]]));
 const pair=mixedPair(4,p,q,R,V);
 assert(Math.abs(direct-pair)<2e-9,"actual noncommuting pair Schur complement");
 mixed.push([+direct.toFixed(10),Math.abs(direct-pair)]);
}

// Numeric diagnostic independent from torus sums: integrate one Fourier
// coordinate exactly and the other two by open-midpoint quadrature.
let M=1400,modes=[0,4,8,16,24,32],g=Array(modes.length).fill(0), gp=0;
for(let j=0;j<M;j++){
 const y=(2*j+1-M)*Math.PI/M,cos=modes.map(r=>Math.cos(r*y));let sy=0,syp=0;
 for(let k=0;k<M;k++){
  const z=(2*k+1-M)*Math.PI/M,A=6-2*Math.cos(y)-2*Math.cos(z);
  const a=1/Math.sqrt((A-2)*(A+2));sy+=a;syp+=a*(1+A/2)-.5;
 }
 for(let i=0;i<modes.length;i++)g[i]+=sy*cos[i]/(M*M);
 gp+=syp/(M*M);
}
const tail=modes.slice(1).map((m,i)=>+(4*Math.PI*m*g[i+1]).toFixed(6));
const lapResidual=Math.abs(gp-(2*g[0]-1/6)); assert(lapResidual<2e-8,"analytic nearest-neighbor scalar check");
assert(tail.every(y=>y>.90&&y<1.04),"separate Fourier tail diagnostic");
let sourceChecks=[],zList=[0,.01,.15,.7,2.1],n=2400;
for(const z of zList){
 let N=0,W=0,H=0,WH=0,ux=0,usq=0;
 for(let k=0;k<n;k++){let th=(k+.5)*Math.PI/n,u=Math.cos(th),b=2*(1-u*u),d=(6-b+4*gp*b)/6,
  w=Math.sin(th)**2*Math.exp(4*z*u)/d,h=8*b/(6-b+4*gp*b)*(16/(4+8*gp))*4/3;
  N+=w;W+=w*(1-u);H+=w*h;WH+=w*(1-u)*h;ux+=w*u*u;usq+=w*u*u*h;
 }
 const Cov=WH/N-(W/N)*(H/N),Even=4*(usq/N-(ux/N)*(H/N));
 assert(z===0?Math.abs(Cov)<1e-12:Cov>1e-5,"original source responds only at interacting z");
 assert(Even<-.01,"even source secondary check");
 sourceChecks.push({z,witness:+Cov.toFixed(8),square:+Even.toFixed(8)});
}
console.log(JSON.stringify({matrixChecks,maxErr,angleChecks,mixed,finiteTwistCrossOdds:three,g0:g[0],gp,lapResidual,tail,sourceChecks}));

