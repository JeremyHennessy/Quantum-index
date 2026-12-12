// Structural checks only, not Hamiltonian simulations.
const ok=(x,m)=>{if(!x)throw Error(m)};
const I=[1,0,0,0],inv=a=>[a[0],-a[1],-a[2],-a[3]];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
let seed=47663;
const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const quat=()=>{const q=Array.from({length:4},()=>2*rnd()-1),r=Math.hypot(...q);return q.map(x=>x/r)};
const key=(d,x,y,z)=>[d,x,y,z].join(":");
let rec=0,counts=0,finiteTrees=0,heat=0,means=0;
for(const L of [3,4,5,7])for(let rep=0;rep<8;rep++){
 const q=new Map;
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let d=0;d<3;d++){
  if([x,y,z][d]===L-1)continue;
  q.set(key(d,x,y,z),d===2||d===1&&z===0||d===0&&y===0&&z===0?I:quat());
 }
 const r=new Map([...q].filter(([,x])=>x===I));ok(r.size===L**3-1,"tree count");
 function step(lo,hi){
  const F=mul(q.get(lo),inv(q.get(hi))),x=mul(inv(F),r.get(lo));
  ok(x.every((z,i)=>Math.abs(z-q.get(hi)[i])<5e-15),"noncommuting reconstruction");
  r.set(hi,x);rec++;
 }
 for(let x=0;x<L-1;x++)for(let y=1;y<L;y++)step(key(0,x,y-1,0),key(0,x,y,0));
 for(let d=0;d<2;d++)for(let z=1;z<L;z++)for(let x=0;x<L;x++)for(let y=0;y<L;y++){
  if([x,y][d]===L-1)continue;step(key(d,x,y,z-1),key(d,x,y,z));
 }
 ok(r.size===q.size&&q.size-(L**3-1)===2*L**3-3*L**2+1,"open rank");
 ok(3*L**3-q.size===3*L**2,"exact wrap count");counts++;
}
const G=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const comp=(a,b)=>b.map(i=>a[i]),inverse=a=>[a.indexOf(0),a.indexOf(1),a.indexOf(2)];
const weight=a=>[4,1.2,0.8,0.1,0.4,0.5][G.findIndex(x=>x.every((z,i)=>z===a[i]))]/(7/6);
for(const edges of [[[0,1],[0,2],[0,3],[3,4]],[[0,1],[1,2],[2,3],[3,4]],[[4,0],[4,1],[2,4],[3,2]]])for(let k=0;k<5;k++){
 const twists=edges.map((_,i)=>G[(k+i*3)%6]);let sum=0;
 for(const a of G)for(const b of G)for(const c of G)for(const d of G)for(const e of G){
  const g=[a,b,c,d,e];let p=1;
  for(const [i,[x,y]] of edges.entries())p*=weight(comp(comp(comp(g[x],twists[i]),inverse(g[y])),inverse(twists[i])));
  sum+=p;
 }
 ok(Math.abs(sum/(6**5)-1)<2e-12,"twisted tree normalization");finiteTrees++;
}
for(const b of [1,2,4,16,64,256,1024,4096,16384]){
 let sum=0;for(let j=0;j<=Math.ceil(16*Math.sqrt(b));j++)sum+=(j+1)**2*Math.exp(-j*(j+2)/(2*b));
 ok(sum/b**1.5<4&&sum/b**1.5>0.9,"SU(2) heat volume scale");heat++;
 for(const L of [3,5,19,97]){
  const q=2*L**3+1,qo=q-3*L**2;
  ok(Math.abs(q*(1.5*Math.log(b))+qo*(-1.5*Math.log(b))-4.5*L**2*Math.log(b))<1e-8,"bulk log cancellation");means++;
 }
}
console.log(JSON.stringify({quaternionReconstructions:rec,shapeCounts:counts,twistedTreeNormalizations:finiteTrees,heatScales:heat,entropyIdentities:means}));
