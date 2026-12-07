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

function pair(o,[a,b],K){
 const n=o[0],m=n-Math.floor(K/2);if(o[a]<m||n-o[b]<m)return false;
 for(let j=a+1;j<b;j++){let z=0;for(let i=0;i<j;i++)z+=o[i];for(let i=0;i<=j;i++)z-=n-o[i];if(z<m)return false}return true;
}
let totals=0,miss=0,baseFail={},seen=0,newEntry=0,jets=0;
const qs=[];for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)for(let d=c+1;d<6;d++)qs.push([a,b,c,d]);
const i2=(x,y)=>ix(Math.min(x,y),Math.max(x,y));
for(const n of [8,16,24,32]) for(const Q of qs){
 const [a,b,c,d]=Q,e=Q.map((x,i)=>Q.slice(i+1).map(y=>[x,y])).flat(), rest=[0,1,2,3,4,5].filter(x=>!Q.includes(x)),K=n/4,k=Math.floor(K/2);
 const [[p1,p2],[q1,q2],C]=[[i2(a,c),i2(b,d)],[i2(a,d),i2(b,c)],[i2(a,b),i2(c,d)]];
 const g=Array(15).fill(0),rem=Array(6).fill(0);
 for(let delta=k+1;delta<=2*k;delta++){
  const m=n-delta;
  for(const u of Q)rem[u]=delta;
  function internal(i){
   if(i<6){const [x,y]=e[i],q=i2(x,y);for(let s=0;s<=Math.min(rem[x],rem[y]);s++){g[q]=s;rem[x]-=s;rem[y]-=s;internal(i+1);rem[x]+=s;rem[y]+=s;}return;}
   const p=Math.max(g[p1],g[p2]),q=Math.max(g[q1],g[q2]);
   const R=k-delta+q,L=k-delta+p;
   if(R<0||L<0)return;
   const r=R+L+1;
   const S=Q.reduce((s,x)=>s+rem[x],0)/2;
   function outside(j,k2){
    if(j<4){const x=Q[j];for(let o=0;o<=Math.min(k2,rem[x]);o++){
      g[i2(x,rest[0])]=o;g[i2(x,rest[1])]=rem[x]-o;outside(j+1,k2-o);
    }return;}
    if(k2)return;
    g[i2(...rest)]=n-S;
    totals++;
    if(C.some(z=>g[z]+m>=n-k))return;
    for(let j=0;j<=r;j++){jets++; const h=g.slice();h[C[0]]+=j;h[C[1]]+=j;h[q1]+=m-j;h[q2]+=m-j;
    const os=Array(6).fill(0);edge.forEach(([a,b],i)=>os[a]+=h[i]);
    if(pair(os,[a,d],K)||pair(os,[b,c],K)){seen++;continue}
    baseFail[Q]=1+(baseFail[Q]||0);
    if(edge.some(J=>pair(os,J,K)))continue;
    miss++;
    if(!cuts.slice(15).some(J=>flow(os,J)<=K)){if(!newEntry)console.log({n,Q,g,r,os,K});newEntry++;}}
   }
   outside(0,S);
  }
  internal(0);
 }
}
console.log({totals,miss,baseFail,seen,newEntry,jets});
if(totals!==497490||miss!==0||jets!==878670||newEntry!==0)throw Error('fixture count');

function pair2(o,a,b,K){
 const n=o[0],w=n-Math.floor(K/2);
 if(o[a]<w||n-o[b]<w)return false;
 for(let j=a+1;j<b;j++){let z=0;for(let i=0;i<j;i++)z+=2*o[i];z+=o[j]-(j+1)*n;if(z<w)return false}
 return true;
}
let scaleChecks=0;
for(let s=1;s<=32;s++){
 const q=[5,0,0,0,0,0,0,1,26,1,3,1,0,4,1].map(x=>s*x),n=32*s,m=27*s,K=8*s;
 const pure=q.slice();pure[ix(0,2)]+=m;pure[ix(3,4)]+=m;
 if(Math.min(...crosses.map(c=>dot(c,pure)))!==10*s)throw Error("pure exchange");
 scaleChecks++;
 for(let u=0;u<=m;u++){
  const g=q.slice();for(const i of [ix(0,3),ix(2,4)])g[i]+=u;
  for(const i of [ix(0,4),ix(2,3)])g[i]+=m-u;
  if(crosses.some(c=>dot(c,g)<=K)!==(u===0||u>=m-2*s))throw Error("admissible");
  scaleChecks++;
 }
 for(let r=1;r<=2*s+1;r++){
  const o=[32*s,27*s,32*s-r,4*s+r,s,0];
  if(pair2(o,0,4,K)||pair2(o,2,3,K)||!pair2(o,2,4,K)||!pair2(o,2,5,K))throw Error("flow");
  scaleChecks+=4;
 }
}
console.log({scaleChecks});

