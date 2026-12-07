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

let count=0,mixed=0,tt=0,pp=0,hit=0,seed=983;
const rng=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return ((seed>>>8) % n)};
const ok=(p,s)=>{count++;if(!p)throw Error(s)};
const ix2=(a,b)=>ix(Math.min(a,b),Math.max(a,b));
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++)for(let l=k+1;l<6;l++){
 const q=[i,j,k,l],rest=[0,1,2,3,4,5].filter(x=>!q.includes(x));
 const A=[ix2(i,k),ix2(j,l)], B=[ix2(i,l),ix2(j,k)];
 const favored=(good,bad)=>cuts.map((J,z)=>({J,z})).filter(({z})=>dot(good.map(x=>crosses[z][x]),[1,1])===0&&dot(bad.map(x=>crosses[z][x]),[1,1])===2);
 const aa=favored(A,B),bb=favored(B,A);
 for(let rep=0;rep<1200;rep++){
  const n=4+rng(53),m=1+rng(n),d=n-m,g=Array(15).fill(0);g[A[0]]=g[A[1]]=d;g[ix2(...rest)]=n;
  for(let u=0;u<14;u++){
    const nz=g.map((v,z)=>v?z:-1).filter(z=>z!==-1),a=nz[rng(nz.length)],b=nz[rng(nz.length)];
    let [t,u]=edge[a],[v,w]=edge[b];if(new Set([t,u,v,w]).size!==4)continue;
    if(rng(2))[v,w]=[w,v];const c=ix2(t,v),ee=ix2(u,w),f=1+rng(Math.min(g[a],g[b]));
    g[a]-=f;g[b]-=f;g[c]+=f;g[ee]+=f;
  }
  const ds=Array(6).fill(0);edge.forEach(([a,b],z)=>{ds[a]+=g[z];ds[b]+=g[z]});
  ok(ds.every((v,z)=>v===(q.includes(z)?d:n)),'residual graph');
  for(const a of aa)for(const b of bb){
   const za=dot(g,crosses[a.z]),zb=dot(g,crosses[b.z]),K=Math.floor(n/4);
   if(a.J.length!==b.J.length){ok(za+zb>=n,'pair triple floor');mixed++}
   else{
    ok(za+zb>=2*d,'same type floor');
    if(a.J.length===3){ok(za>=n-2*d&&zb>=n-2*d,'triple excess');tt++}else pp++;
   }
   if(za<=K&&zb<=K){ok(a.J.length===2&&b.J.length===2&&m>=n-K,'quarter type and exponent');hit++}
  }
 }
}
console.log({count,mixed,tt,pp,hit});
