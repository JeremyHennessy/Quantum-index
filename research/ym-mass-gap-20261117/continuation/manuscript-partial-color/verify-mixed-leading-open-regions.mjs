import assert from 'node:assert/strict';
const V=[0,1,2,3,4,5],P=V.flatMap(i=>V.filter(j=>j>i).map(j=>[i,j]));
const intervals=[...V.map(i=>[i,(i+1)%6]),[0,1,2],[1,2,3],[2,3,4]];
const max=V.map(x=>x);
function graph(n,o,reserved,lifo){
 const G=V.map(()=>V.map(()=>0)),s=[...o],a=o.map(x=>n-x);
 if(reserved){const [i,j,k]=reserved;s[i]-=k;a[j]-=k;G[i][j]+=k;}
 for(const j of V){
  while(a[j]){
   const candidates=V.filter(i=>i<j&&s[i]>0),i=lifo?candidates.at(-1):candidates[0];
   assert(i!==undefined);
   const k=Math.min(s[i],a[j]);s[i]-=k;a[j]-=k;G[i][j]+=k;
  }
 }
 assert(s.every(x=>!x));
 return G;
}
const crossing=(G,S)=>P.reduce((x,[i,j])=>x+((S.includes(i)!==S.includes(j))?G[i][j]:0),0);
let leadingChecks=0,certs=[];
for(const n of [32,64,96,128,160,192]){
 const a=n/8, seen=new Set;
 for(let i=1;i<a;i++)for(let j=1;j<a;j++)for(let k=1;k<3*a-i;k++){
  if(i+j+k<=a)continue;
  const x=7*a+i,z=j,w=a+k,y=2*n-x-z-w, o=[n,x,y,z,w,0];
  const r=[...o].reverse().map(v=>n-v);
  for(const [v,S] of [[o,[0,3]],[r,[2,5]]]){
   const g=graph(n,v,[...S,7*a],false);
   assert(crossing(g,S)<=n/4);
   for(const c of intervals)assert(crossing(graph(n,v,null,true),c)>n/4);
   assert(!seen.has(v.join()));seen.add(v.join());leadingChecks++;
  }
 }
 const formula=2*((a-1)**2*(5*a/2-1)-a*(a-1)*(a-2)/6);
 assert.equal(seen.size,formula);
 certs.push([n,seen.size]);
}
console.log({leadingChecks,certs});

