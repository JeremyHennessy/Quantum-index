import assert from 'node:assert/strict';
const sub=(a,b)=>a.map((v,i)=>v-b[i]),add=(a,b)=>a.map((v,i)=>v+b[i]);
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
let seed=773,shift=0,wick=0;
const r=()=>(((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%53)-26)/26;
const inner=(x,y)=>x.reduce((s,w,i)=>s+w*y[i],0);
const L=Array.from({length:4},()=>[0,0,0,0]);
for(let i=0;i<4;i++){L[i][(i+1)%4]=-1;L[(i+1)%4][i]=1;}
for(let j=0;j<3600;j++){
 const q=Array.from({length:4},()=>[r(),r(),r()]),a=[r(),r(),r()],v=[r(),r(),r()];
 const current=g=>g.reduce((s,x,i)=>s+inner(a,cross(x,g[(i+1)%4])),0);
 assert(Math.abs(current(q)-current(q.map(x=>sub(x,v))))<1e-13);shift++;
 const C=Array.from({length:4},()=>[r(),r(),r(),r()]);
 let trace=0,wickCross=0;
 for(let s=0;s<4;s++)for(let t=0;t<4;t++)for(let u=0;u<4;u++)for(let v=0;v<4;v++){
  trace+=L[s][t]*C[t][u]*L[u][v]*C[s][v];
  if(t===(s+1)%4&&v===(u+1)%4)wickCross+=2*(C[s][u]*C[t][v]-C[s][v]*C[t][u]);
 }
 assert(Math.abs(trace+wickCross)<1e-13);wick++;
}
console.log({rootOffsetCancellationChecks:shift,WickCrossSignChecks:wick});
