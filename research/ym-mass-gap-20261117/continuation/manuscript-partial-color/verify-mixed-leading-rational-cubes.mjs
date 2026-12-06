function count(N){
let m=0, direct=0, cert=Array(15).fill(0), interior=0;const pairs=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)pairs.push([i,j]);
const o=(x,z,w)=>[N,x,2*N-x-z-w,z,w,0];
const avail=v=>{let r=0;return v.map(t=>{r-=N-t;const a=r;r+=t;return a})};
const triple=(v,a)=>{let n=0,fs=[];for(let j=a;j<a+3;j++)n+=2*v[j]-N;let t=0;for(let j=a;j<a+3;j++){fs.push(n+2*(N-v[j]-t));t+=2*v[j]-N}return fs};
for(let i=0;i<N;i++)for(let j=0;j<N;j++)for(let k=0;k<N;k++){
const vs=Array.from({length:8},(_,s)=>o(i+(s&1),j+((s>>1)&1),k+((s>>2)&1)));
if(!vs.every(v=>v.every(t=>t>=0&&t<=N)&&avail(v).every(t=>t>=0)))continue;
interior++;
const ss=vs.map(avail);
if(![0,1,2,3,4].every(l=>vs.every(v=>v[l]<7*N/8)||vs.every(v=>N-v[l+1]<7*N/8)))continue;
if(![1,2,3,4].some(l=>ss.every(v=>v[l]<7*N/8)))continue;
if(![0,1,2].every(l=>[0,1,2].some(u=>vs.every(v=>triple(v,l)[u]>N/4))))continue;
let chosen=pairs.findIndex(([l,u])=>vs.every((v,idx)=>v[l]>=7*N/8&&N-v[u]>=7*N/8&&ss[idx].slice(l+1,u).every(t=>t>=7*N/8)));
if(chosen<0)continue;
m++;cert[chosen]++;
const n=2*N, v=o(i+.5,j+.5,k+.5).map(x=>2*x);
const [a,b]=pairs[chosen], reservation=7*n/8;
const make=(res)=>{
 const open=[...v], close=v.map(x=>n-x), edges=Array.from({length:6},()=>Array(6).fill(0));
 if(res){open[a]-=reservation;close[b]-=reservation;edges[a][b]=reservation;}
 for(let l=1;l<6;l++){
   let need=close[l];
   for(let u=l-1;u>=0;u--){const x=Math.min(need,open[u]);need-=x;open[u]-=x;edges[u][l]+=x;}
   if(need)throw Error("greedy failure");
 }
 if(open.some(x=>x!==0))throw Error("unmatched openings");
 return edges;
};
const cut=(e,J)=>pairs.reduce((s,[a,b])=>s+(J.includes(a)!==J.includes(b)?e[a][b]:0),0);
const old=make(false), got=make(true);
const cyclic=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,1,2],[1,2,3],[2,3,4]];
if(cyclic.some(J=>cut(old,J)<=n/4)||cut(got,[a,b])>n/4)throw Error("bad exact midpoint certificate");
direct++;
}
return {N,m,direct,cert,interior,upper:53/64-2*m/N**3};
}
const got=count(64);
if(got.m!==3568||got.direct!==3568||got.interior!==125984||got.upper!==6561/8192)throw Error(JSON.stringify(got));
console.log(got);
