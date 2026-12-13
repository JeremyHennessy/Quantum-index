import assert from "node:assert/strict";
const ok=(x,msg)=>assert.ok(x,msg);
let reps=0,degree=0,budget=0,poisson=0,chernoff=0,bessel=0,ratios=0;
for(let n=0;n<=25;n++)for(let d=0;d<=9;d++){
 let z=new Map([[n,1n]]);
 for(let i=0;i<d;i++){
  const t=new Map();
  for(const [j,c] of z)for(const s of (j?[j-1,j+1]:[1]))t.set(s,(t.get(s)||0n)+c);
  z=t;
 }
 ok([...z.keys()].every(w=>w<=n+d&&(w-n-d)%2===0),"tensor highest weight");
 ok([...z].reduce((s,[k,c])=>s+BigInt(k+1)*c,0n)===BigInt(n+1)*2n**BigInt(d),"dimension completeness");
 reps++;
}
for(const b of [1,2,7,50,1000])for(let k=1;k<=60;k++)for(const n of [0,1,3,10,40,500,100000]){
 const a=Math.sqrt(k*(b+k));
 ok(2*k*Math.log1p(n/a)<=2*n+1e-10,"rare Taylor derivative absorbed by existing local cost");
 budget++;
}
// Exact Laurent algebra for a genuine two-rotation trace on noncommuting SU(2) axes.
// Tr(diag(z,z^-1) [[cos y,i sin y],[i sin y,cos y]])/2 has four joint modes.
const product=(a,b)=>{
 const out=new Map();
 for(const [k,w] of a)for(const [l,v] of b){
  const kx=k.split(",").map(Number),lx=l.split(",").map(Number),q=kx.map((x,i)=>x+lx[i]).join(",");
  out.set(q,(out.get(q)||0n)+w*v);
 }return out;
};
const face=new Map([["1,1",1n],["1,-1",1n],["-1,1",1n],["-1,-1",1n]]);
let u=new Map([["0,0",1n]]);
for(let m=1;m<=30;m++){
 u=product(u,face);
 ok(u.size===(m+1)**2,"simultaneous two-axis support");
 ok([...u.keys()].every(k=>k.split(",").map(Number).every(x=>Math.abs(x)<=m && (x-m)%2===0)),"no cut outside actual tensor demand");
 ok(u.get([m,m].join(","))===1n&&u.get([m,m-2].join(","))===BigInt(m),"both cuts use same face factor");
 degree++;
}
function poissonSum(graph,targets,b,scale=36){
 let bound=0,actual=0;
 const eta=targets.map((r,j)=>0.2+0.11*(j+1));
 const e=graph.map(f=>Math.exp(f.reduce((s,j)=>s+eta[j],0)));
 function go(i,x,term){
  if(i===graph.length){if(x.every((r,j)=>r>=targets[j]))actual+=term;return}
  let v=term;
  for(let n=0;n<=scale;n++){
   if(n)v*=b/n;
   const next=x.slice();for(const j of graph[i])next[j]+=n;
   go(i+1,next,v);
  }
 }
 go(0,targets.map(()=>0),1);
 bound=Math.exp(b*e.reduce((s,x)=>s+x,0)-eta.reduce((s,x,j)=>s+x*targets[j],0));
 ok(actual>0&&actual<=bound*(1+1e-10),"direct positive shared-face tail versus exponential tilt");
 poisson++;
}
for(const graph of [[[0,1]],[[0],[0,1],[1]],[[0,1,2],[0,2],[1,2]]]){
 const m=1+Math.max(...graph.flat());
 for(const b of [0.45,1,2.5])for(const t of [1,2,4]){
  poissonSum(graph,Array.from({length:m},(_,i)=>t+2*i),b);
 }
}
for(const b of [1,3,20,1000])for(const scales of [[1],[1,8],[3,1,4],[100,1,8,2]]){
 const H=scales.length,deg=H, C=3, support=2, K=1000,R=100000;
 const r=scales.map(x=>R*b*x),eta=r.map(x=>Math.log(x/(K*b))/deg);
 const faceMax=Math.exp(eta.reduce((s,x)=>s+x,0));
 const separate=eta.reduce((s,x)=>s+Math.exp(deg*x),0);
 ok(faceMax<=separate*(1+1e-12),"convex shared factor allocation");
 const penalty=r.reduce((s,x,i)=>s+x*eta[i]/support,0);
 const cost=C*b*separate+2*b*H;
 ok(cost-penalty<=-r.reduce((s,x)=>s+x*Math.log1p(x/b)/(4*support*deg),0),"independent far radius Chernoff");
 chernoff++;
}
function logI(n,x){
 let log= n*Math.log(x/2);for(let j=1;j<=n;j++)log-=Math.log(j);
 let term=1,sum=1;for(let j=1;j<400;j++){term*=x*x/(4*j*(n+j));sum+=term;if(term<sum*1e-16)break}
 return log+Math.log(sum);
}
for(const b of [0.9,1.4,3.3])for(let n=0;n<=8;n++){
 let a=0,d=0;
 for(let i=0;i<512;i++){
  const x=Math.PI*(i+0.5)/512,w=Math.exp(b*Math.cos(x));
  a+=w*Math.sin((n+1)*x)*Math.sin(x)/(n+1);
  d+=w*Math.sin(x)**2;
 }
 const v=Math.exp(logI(n+1,b)-logI(1,b));
 ok(Math.abs(a/d-v)<1e-12,"actual shared SU(2) character comparison");
 bessel++;
}
for(const b of [1,5,20,60])for(const n of [400,1000,3000]){
 let a=logI(1,b)-logI(n+1,b),p=n*Math.log1p(n/b);
 ok(a/p>0.5&&a/p<1.8,"known factorial order is neither a Gaussian nor a bare exponential");
 ratios++;
}
console.log(JSON.stringify({reps,degree,budget,poisson,chernoff,bessel,ratios}));
