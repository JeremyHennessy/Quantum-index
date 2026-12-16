// Geometric fixture for the actual nearest linked first-shell D2 stencil.
const permutations=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const one=i=>[0,1,2].map(j=>+(i===j));
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const key=(x,j)=>x.join(",")+":"+j;
const edges=(x,missing)=>{const [i,j]=[0,1,2].filter(s=>s!==missing);return [key(x,i),key(x,j),key(add(x,one(j)),i),key(add(x,one(i)),j)];};
const offsets=Array.from({length:27},(_,n)=>[n%3-1,Math.floor(n/3)%3-1,Math.floor(n/9)-1]);
const list=Array.from({length:3},(_,a)=>Array.from({length:3},(_,b)=>offsets.filter(d=>{
 if(a===b&&d.every(x=>x===0))return false;
 return edges(d,b).some(e=>edges([0,0,0],a).includes(e));
})));
let checks=0;
const req=(a,msg)=>{if(!a)throw Error(msg);checks++;};
for(let a=0;a<3;a++){
 req(list[a].flat().length===12,"12 adjacent faces");
 for(let b=0;b<3;b++)for(const d of list[a][b]){
  req(list[b][a].some(e=>e.every((x,i)=>x===-d[i])),"self-adjoint stencil");
  for(const p of permutations){
   const dp=[0,0,0];for(let i=0;i<3;i++)dp[p[i]]=d[i];
   req(list[p[a]][p[b]].some(e=>e.every((x,i)=>x===dp[i])),"literal spatial permutation");
  }
 }
}
const dot=(p,d)=>p.reduce((s,x,i)=>s+x*d[i],0);
const symbol=p=>list.map(row=>row.map(ds=>[0,1].map(i=>ds.reduce((s,d)=>s+(i?Math.sin(dot(p,d)):Math.cos(dot(p,d))),0)/(-168))));
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const lambdas=x=>[x[0][0][0]+2*x[0][1][0],x[0][0][0]-x[0][1][0]]; // scalar onsite omitted
for(const L of [20,32,64,127]){
 for(let t=0;t<L;t++){const p=2*Math.PI*t/L,x=symbol([p,p,p]);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   req(dist(x[i][j],x[0][+(i!==j)])<1e-13,"identical off-diagonal and diagonal entries");
   req(Math.abs(x[i][j][1])<1e-13,"real eigenvalues and scalar off diagonals");
  }
  const next=lambdas(symbol([p+2*Math.PI/L,p+2*Math.PI/L,p+2*Math.PI/L]));
  lambdas(x).forEach((v,i)=>req(Math.abs(v-next[i])<=36/168*2*Math.PI/L+1e-13,"uniform branch slope"));
 }
}
const off=symbol([.35,.77,1.26]);
req(dist(off[0][1],off[0][2])>1e-4,"generic momentum is not protected");
console.log(JSON.stringify({checks}));
