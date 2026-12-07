const edge=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)edge.push([i,j]);const ee=edge.map(([i,j])=>[i,j+4]);
const cuts=edge.concat(Array.from({length:5},(_,i)=>Array.from({length:4-i},(_,j)=>[0,i+1,i+j+2])).flat());
// inequalities are used when choosing augmenting paths.
function flow(os,J){
 const cap=Array.from({length:12},()=>Array(12).fill(0)),cost=Array.from({length:12},()=>Array(12).fill(0));
 const n=os[0], S=10,T=11;
 function edge(a,b,c,w){cap[a][b]=c;cost[a][b]=w;cost[b][a]=-w;}
 for(let i=0;i<5;i++)edge(S,i,os[i],0);
 for(let i=1;i<6;i++)edge(4+i,T,n-os[i],0);
 for(const [i,j] of ee)edge(i,j,6*n,+((J.includes(i))!==(J.includes(j-4))));
 let v=0,all=0;
 while(all<3*n){
  const d=Array(12).fill(Infinity), pred=Array(12).fill(-1);d[S]=0;
  for(let k=0;k<11;k++)for(let i=0;i<12;i++)for(let j=0;j<12;j++)if(cap[i][j]>0&&d[i]+cost[i][j]<d[j]){d[j]=d[i]+cost[i][j];pred[j]=i;}
  if(!Number.isFinite(d[T]))throw Error("infeasible primal fixture");
  let w=3*n-all;for(let j=T;j!==S;j=pred[j])w=Math.min(w,cap[pred[j]][j]);
  for(let j=T;j!==S;j=pred[j]){cap[pred[j]][j]-=w;cap[j][pred[j]]+=w;}
  all+=w;v+=w*d[T];
 }
 return v;
}
const ix=(x,y)=>edge.findIndex(([i,j])=>i===x&&j===y);
const crosses=cuts.map(J=>edge.map(([i,j])=>+(J.includes(i)!==J.includes(j))));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);

let exact=0;
function ok(x,m){if(!x)throw Error(m);exact++;}
function choose(n,k){if(k>n)return 0n;let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n-j+1)/BigInt(j);return x;}
function det(a){
 a=a.map(r=>r.slice());let last=1n,sign=1n;
 for(let i=0;i<a.length-1;i++){
  if(a[i][i]===0n){const k=a.findIndex((r,j)=>j>i&&r[i]);if(k<0)return 0n;[a[i],a[k]]=[a[k],a[i]];sign=-sign;}
  for(let r=i+1;r<a.length;r++)for(let c=i+1;c<a.length;c++){
   const v=a[r][c]*a[i][i]-a[r][i]*a[i][c];if(v%last)throw Error("Bareiss division");a[r][c]=v/last;
  }
  last=a[i][i];
 }return sign*a.at(-1).at(-1);
}
const A=[ix(0,2),ix(1,3)],B=[ix(0,3),ix(1,2)],C=[ix(0,1),ix(2,3)];
const profiles=crosses.map(w=>[w[A[0]]+w[A[1]],w[B[0]]+w[B[1]],w[C[0]]+w[C[1]]]);
for(let t=1;t<=16;t++){
 const n=32*t,m=26*t,K=8*t,rr=Array(15).fill(0);
 for(const [x,y,w] of [[1,2,3],[1,3,3],[2,4,3],[3,5,3],[0,4,3],[0,5,3],[4,5,26]])rr[ix(x,y)]=w*t;
 const costs=crosses.map(w=>dot(rr,w));
 const admitted=[];
 for(let u=0;u<=m;u++){
  const good=profiles.some(([a,b,c],i)=>costs[i]+a*u+b*(m-u)<=K);
  ok(good===(u<=t||u>=m-t),"exact two tails");if(good)admitted.push(u);
 }
 const D=admitted.length;
 const v=admitted.reduce((r,u,i)=>admitted.slice(0,i).reduce((s,e)=>s*BigInt(u-e),r),1n);
 let fac=1n,prod=1n;
 for(let i=1;i<D;i++){fac*=BigInt(i);prod*=fac;}
 const d=det(Array.from({length:D},(_,j)=>admitted.map(u=>choose(u,j))));
 ok(d*prod===v&&d>0n,"nonzero exact jets");
 for(let k=0;k<D;k++){
   const g=rr.slice();for(const i of C)g[i]+=k;for(const i of B)g[i]+=m-k;
   const os=Array(6).fill(0);edge.forEach(([a,b],i)=>os[a]+=g[i]);
   ok(flow(os,[0,3])<=K,"global single-product region catches this example");
 }
}
console.log(JSON.stringify({exact}));

