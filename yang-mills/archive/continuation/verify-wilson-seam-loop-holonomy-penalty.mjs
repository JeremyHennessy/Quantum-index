import assert from 'node:assert/strict';
function pairings(a){
 if(!a.length)return [[]];
 return a.slice(1).flatMap((v,j)=>pairings(a.slice(1).filter((_,k)=>k!==j)).map(x=>[[a[0],v],...x]));
}
const loops=(p,q)=>{
 const adj=Array.from({length:6},()=>[]);
 for(const [a,b] of [...p,...q]){adj[a].push(b);adj[b].push(a);}
 let n=0,s=new Set();
 for(let i=0;i<6;i++)if(!s.has(i)){const u=[i];s.add(i);n++;for(let j=0;j<u.length;j++)for(const k of adj[u[j]])if(!s.has(k)){s.add(k);u.push(k);}}
 return n;
};
const all=pairings([0,1,2,3,4,5]);let switches=0,traces=0;
for(const P of all)for(const Q of all)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const [a,b]=P[i],[c,d]=P[j],newP=P.map((x,k)=>k===i?[a,c]:k===j?[b,d]:x);
 assert(Math.abs(loops(P,Q)-loops(newP,Q))<=1);switches++;
}
const mul=([a,b,c,d],[x,y,z,w])=>[a*x-b*y-c*z-d*w,a*y+b*x+c*w-d*z,a*z-b*w+c*x+d*y,a*w+b*z-c*y+d*x];
let seed=993;
const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%307)-153;
const q=()=>{const p=[r(),r(),r(),r()],n=Math.hypot(...p);return p.map(x=>x/n);};
for(let k=0;k<3000;k++){
 const a=q(),b=q(),bc=[b[0],...b.slice(1).map(a=>-a)];
 let trace=0;
 for(let i=0;i<4;i++){const e=[0,0,0,0];e[i]=1;trace+=mul(mul(a,e),bc)[i];}
 assert(Math.abs(trace-4*a[0]*b[0])<1e-14);traces++;
}
console.log({pairingSwitchChecks:switches,rightLeftTraceChecks:traces});
