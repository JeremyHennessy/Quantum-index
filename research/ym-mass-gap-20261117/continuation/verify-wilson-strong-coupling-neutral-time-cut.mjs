import assert from 'node:assert/strict';
let checks=0;
function ok(p){assert.ok(p);checks++}
// 5x5 planar slice in the cubic cylinder. Exhaust all supports of sizes 1..3
// and every 4-edge support on this small slice; test gauge-cut obstruction.
const N=5, edges=[];
for(let y=0;y<N;y++)for(let x=0;x<N;x++){
 const v=y*N+x;
 edges.push([v,y*N+(x+1)%N],[v,((y+1)%N)*N+x]);
}
const deg=new Int8Array(N*N);
let surviving=0;
function subsets(first,depth,K){
 if(depth===K){
   const hole=deg.includes(1);
   if(K<4)ok(hole);
   else if(!hole){ok(deg.reduce((t,x)=>t+(x>0),0)===4);surviving++}
   return;
 }
 for(let j=first;j<=edges.length-(K-depth);j++){
  const [a,b]=edges[j];deg[a]++;deg[b]++;
  subsets(j+1,depth+1,K);
  deg[a]--;deg[b]--;
 }
}
for(let K=1;K<=4;K++)subsets(0,0,K);
ok(surviving===N*N);
for(let mask=0;mask<4096;mask++){
 let reach=1,hits=0;
 for(let t=0;t<12;t++)if(mask&(1<<t))hits++;
 for(let round=0;round<12;round++)for(let t=0;t<12;t++)if(mask&(1<<t)){
  const group=(1<<t)|(1<<((t+1)%12));
  if(reach&group)reach|=group;
 }
 for(let t=1;t<12;t++)if(reach&(1<<t))ok(hits>=Math.min(t,12-t));
}
ok(400n<2500n);
ok(2n*6n<2500n-400n); // 6/2500 /(1−400/2500) < 1/2
console.log(checks+" exact incidence, shortest-cut and majorant assertions passed; "+surviving+" square witnesses.");
