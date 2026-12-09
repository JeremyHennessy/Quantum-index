// Reproduce: node verify-two-triangle-soft-rank.mjs
// Ordinary affine coefficient constraints and modular elimination are separate from the proof.
const p=1009, mod=x=>(x%p+p)%p;
const inv=x=>{let n=p-2,y=1;for(;n;n>>=1,x=mod(x*x))if(n&1)y=mod(y*x);return y};
const c=(n,k)=>{if(k<0||k>n)return 0;let z=1;for(let j=1;j<=k;j++)z=z*(n-j+1)/j;return z};
function rref(a,N){
 a=a.map(row=>row.map(mod));let s=0,idx=[];
 for(let j=0;j<N&&s<a.length;j++){
  let t=s;while(t<a.length&&!a[t][j])t++;if(t===a.length)continue;
  [a[s],a[t]]=[a[t],a[s]];const h=inv(a[s][j]);
  for(let k=j;k<N;k++)a[s][k]=mod(a[s][k]*h);
  for(let t=0;t<a.length;t++)if(t!==s&&a[t][j]){
   const x=a[t][j];for(let k=j;k<N;k++)a[t][k]=mod(a[t][k]-x*a[s][k]);
  }
  idx.push(j);s++;
 }
 return {a,idx};
}
function nullspace(a,N){
 const q=rref(a,N), out=[];
 for(let j=0;j<N;j++)if(!q.idx.includes(j)){
  const f=Array(N).fill(0);f[j]=1;q.idx.forEach((i,h)=>f[i]=mod(-q.a[h][j]));out.push(f);
 }
 return out;
}
const check=(z,msg)=>{if(!z)throw Error(msg)};
const basisRow=(d,j)=>Array.from({length:d+1},(_,k)=>+(k===j));
// f = sum f_j u^j v^(d-j); test the raw individual degrees in z1,z2,z3.
// In z1, absent powers are directional derivatives at [1:1], represented here by jets of f(t,1).
const jet=(d,r)=>Array.from({length:d+1},(_,j)=>c(j,r));
function block(n,d,K){
 const caps=[];
 for(let j=0;j<=d;j++)if(j>n[1]||d-j>n[2])caps.push(basisRow(d,j));
 for(let r=0;r<Math.max(d-n[0],0);r++)caps.push(jet(d,r));
 const trueM=nullspace(caps,d+1).length;
 const powers=[[1,2],[0,2],[0,1]].map(([i,j],a)=>Math.max(0,Math.ceil((n[i]+n[j]-K[a])/2)));
 const ranges=powers.map((s,i)=>{
  const constraints=[...caps];
  for(let j=0;j<Math.min(s,d+1);j++)constraints.push(i===0?jet(d,j):basisRow(d,i===1?d-j:j));
  return nullspace(constraints,d+1);
 });
 const t=n.reduce((a,b)=>a+b)-2*d;
 const D=d-n.reduce((s,j)=>s+Math.max(0,d-j),0);
 const m=Math.max(0,D+1);
 const k=powers.map((s,i)=>Math.max(0,m-Math.max(0,s-Math.max(0,d-n[i]))));
 const ranks=[0,0,0];
 [[1,2],[0,2],[0,1]].forEach(([i,j],a)=>{
  for(let u=Math.abs(n[i]-n[j]);u<=n[i]+n[j];u+=2)
   if(t>=Math.abs(u-n[a])&&t<=u+n[a]&&(t-u-n[a])%2===0)ranks[a]+=+(u<=K[a]);
 });
 check(trueM===m && k.every((z,i)=>z===ranges[i].length&&z===ranks[i]),JSON.stringify({n,d,K,t,m,k,ranks}));
 const rank=rref(ranges.flat(),d+1).idx.length, sum=k.reduce((a,b)=>a+b,0);
 check(rank===Math.min(sum,m),JSON.stringify({n,d,K,m,k,rank}));
 return {m,rank,sum,ranges};
}
let triples=0,six=0,saturations=0;
for(let a=0;a<=7;a++)for(let b=0;b<=7;b++)for(let c=0;c<=7;c++)
 for(let d=0;d<=Math.floor((a+b+c)/2);d++)
  for(const K of [[-1,a,b],[1,2,3],[4,3,2],[a+b,b+c,c+a]]){
   const x=block([a,b,c],d,K);triples++;saturations+=+(x.sum>x.m&&x.rank>0);
  }
// Check the product union directly from columns (not from the overlap formula).
const tensor=(a,b)=>a.flatMap(x=>b.map(y=>mod(x*y)));
for(let n=1;n<=9;n++)for(let K=0;K<=n;K++){
 let M=0,P=0,Q=0;
 for(let d=0;d<=Math.floor(3*n/2);d++){
  const T=3*n-2*d,{m,rank,ranges}=block([n,n,n],d,[K,K,K]), N=d+1;
  const cap=Array.from({length:Math.max(0,d-n)},(_,r)=>jet(d,r));
  for(let j=0;j<=d;j++)if(j>n||d-j>n)cap.push(basisRow(d,j));
  const b=nullspace(cap,N), x=ranges.flat(), h=[];
  for(const i of x)for(const j of b)h.push(tensor(i,j),tensor(j,i));
  const rr=rref(h,N*N).idx.length;
  check(rr===m*m-(m-rank)**2,"six-block");
  M+=m*m;P+=rr;Q+=T<=K?m*m:rr;
  six++;
 }
 const j=Math.floor(K/2),R=(n+1)*(j+1)**2-j*(j+1)*(j+2)/2,J=(j+1)*(2*j*j+4*j+3)/3;
 let Rc=0;for(let T=n%2;T<=K;T+=2)Rc+=(T+1)**2;
 check(2*M===(n+1)**3+n+1,"full dimension");
 if(n>=3*j+2)check(P===6*R-9*J,"six quarter identity");
 if(n>=3*j+2&&2*K<n)check(Q===6*R-9*J+Rc,"seven separated cut identity");
}
// Exact finite and asymptotic adversarial controls; the numerical quadrature below only sanity checks the proof's closed polynomial.
check(block([3,3,3],3,[2,2,2]).rank===4,"non-pairwise relation");
let integrals=0;
for(const t of [1/8,1/4,1/3,3/8,7/16,49/100]){
 let s=0,z=0,N=200000;for(let i=0;i<N;i++){
  const x=(i+0.5)*t/N,r=3*(t-x),m1=1-x,m2=1-2*x;
  s+=m1*m1-Math.max(0,m1-r)**2+m2*m2-Math.max(0,m2-r)**2;
  const y=0.5-t+(i+0.5)*t/N;
  z+=Math.max(0,1-2*y-3*Math.max(0,t-y))**2;
 }
 check(Math.abs(2*t*s/N-(12*t*t-18*t*t*t+Math.max(0,3*t-1)**3))<1e-9,"asymptotic polynomial");
 const add=t<=1/4?8*t**3/3:(1-2*t)**3-2*Math.max(0,1.5-4*t)**3/3;
 check(Math.abs(2*t*z/N-add)<1e-9,"asymptotic triple correction");
 integrals++;
}
console.log(JSON.stringify({triples,six,saturations,integrals}));
