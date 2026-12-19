import assert from "node:assert/strict";
let checks=0;
const W=8, E=3*W**3, list=n=>[...Array(n).keys()];
const id=(x,y,z,i)=>(((z+W)%W*W+(y+W)%W)*W+(x+W)%W)*3+i;
const xyz=j=>[(j%W),Math.floor(j/W)%W,Math.floor(j/(W*W))%W];
const up=(a,k)=>a.map((v,i)=>v+(k===i?1:0));
const at=(arr,x,i)=>arr[id(...x,i)];
const p=(arr,x,i,j)=>at(arr,x,i)^at(arr,up(x,i),j)^at(arr,up(x,j),i)^at(arr,x,j);
let seed=93007;const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>16};
for(let sample=0;sample<64;sample++){
 const input=list(E).map(()=>Number((rng()&15)<[1,2,5,8][sample%4]));
 const dsu=list(W**3), faces=[];
 function root(x){while(dsu[x]!==x)x=dsu[x];return x}
 const cube=x=>id(...x,0)/3;
 for(const x of list(W**3).map(xyz)){
  let sum=0;
  for(const [i,j,k] of [[0,1,2],[0,2,1],[1,2,0]]){
   const bit=p(input,x,i,j);sum^=bit^p(input,up(x,k),i,j);
   if(bit){const y=x.map((u,j)=>u-(j===k?1:0));const u=cube(x),v=cube(y);
     dsu[root(u)]=root(v);faces.push(u);
   }
  }
  assert.equal(sum,0);++checks;
 }
 const counts={};for(const i of faces){const r=root(i);counts[r]=(counts[r]??0)+1;}
 for(const m of Object.values(counts)){assert(m>=4);++checks;}
}
// Exact reduced stochastic-memory check on 2 retained x 2 hidden classes.
const L=list(4), bins=[[0,1],[2,3]], dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0n);
const abs=a=>a<0n?-a:a, mul=(A,x)=>A.map(row=>dot(row,x));
const E2=x=>x.map((_,i)=>x[2*(i>>1)]+x[2*(i>>1)+1]);
for(let trial=0;trial<382;trial++){
 const P=L.map(()=>L.map(()=>0n)), D=16n;
 for(const i of L)for(const j of L)if(i<j)P[i][j]=P[j][i]=BigInt(rng()%5);
 for(const i of L)P[i][i]=D-P[i].reduce((a,b)=>a+b,0n);
 assert(P.flat().every(x=>x>=0n));
 const f=L.map(()=>BigInt(rng()%11-5)), g=L.map(()=>BigInt(rng()%11-5));
 const B=5n, deltaNumerator=2n; // independent conditional copies have different labels with probability 2/4
 for(let t=1;t<=6;t++){
  let x=g, y=E2(g);for(let j=0;j<t;j++){x=mul(P,x);y=E2(mul(P,y));}
  const d=D**BigInt(t), e=2n**BigInt(t+1);
  const full=dot(f,x), reduced=dot(E2(f),y);
  // Full paired with P^t uses 4*d. Reduced uses 8*d*e with endpoint E2 factors.
  const numerator=abs(full*2n*e-reduced);
  const denom=8n*d*e;
  assert(4n*numerator<=2n*BigInt(t+1)*B*B*deltaNumerator*denom);
  ++checks;
 }
}
console.log(JSON.stringify({checks}));
