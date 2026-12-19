const edges=["XY","Xa","Xb","Xc","Xd","Ya","Yb","Yc","Yd","ab","ac"];
const V="XYabcd";
const id=Object.fromEntries([...V].map((v,i)=>[v,1<<i]));
const em=edges.map(e=>id[e[0]]|id[e[1]]);
const subsets=(s)=>Array.from({length:64},(_,x)=>x).filter(x=>(x&s)===x);
let good=0, issues=[],ranks=[],checks=0;
const primeRank=(M,p)=>{
 const A=M.filter(r=>r.some(Boolean)).map(r=>r.map(a=>(a+p)%p));let r=0;
 for(let c=0;c<(A[0]?.length??0)&&r<A.length;c++){
  const z=A.findIndex((a,i)=>i>=r&&a[c]!==0);if(z<0)continue;
  [A[r],A[z]]=[A[z],A[r]];
  const inv=Array.from({length:p-1},(_,i)=>i+1).find(a=>(A[r][c]*a)%p===1);
  for(let i=r+1;i<A.length;i++){const b=A[i][c]*inv%p;if(b===0)continue;
   for(let k=c;k<A[i].length;k++)A[i][k]=(A[i][k]-b*A[r][k]+p*p)%p;
  }
  r++;
 }
 return r;
};

for(let S=0;S<64;S++){
 const pairs=[];
 let tris=0;
 for(let i=0;i<11;i++)for(let j=i+1;j<11;j++)if(!(em[i]&em[j])&&((em[i]|em[j])&S)===(em[i]|em[j])){
  for(let k=j+1;k<11;k++)if(!((em[i]|em[j])&em[k])&&((em[k]&S)===em[k]))tris++;
  for(const x of subsets(S^(em[i]|em[j])))pairs.push([i,j,x]);
 }
 const rows=Array.from({length:11*64},()=>Array(pairs.length).fill(0));
 pairs.forEach(([i,j,x],c)=>{
  // Encode an entry in U_i using the free monomial after dividing by its own bracket.
  rows[i*64+(x|id[edges[j][1]])][c]+=1;
  rows[i*64+(x|id[edges[j][0]])][c]-=1;
  rows[j*64+(x|id[edges[i][1]])][c]-=1;
  rows[j*64+(x|id[edges[i][0]])][c]+=1;
 });
 const modular=[2,3,5,7,11,31].map(p=>primeRank(rows,p));
 let r=0;
 while(r<pairs.length){
  const i=rows.findIndex((row,z)=>z>=r&&row.slice(r).some(x=>Math.abs(x)===1));
  if(i<0)break;
  [rows[r],rows[i]]=[rows[i],rows[r]];
  const j=rows[r].findIndex((x,z)=>z>=r&&Math.abs(x)===1);
  for(const a of rows)[a[r],a[j]]=[a[j],a[r]];
  for(let z=r+1;z<rows.length;z++)if(rows[z][r]!==0){
   const f=rows[z][r]*rows[r][r];
   for(let c=r;c<pairs.length;c++){rows[z][c]-=f*rows[r][c];if(!Number.isSafeInteger(rows[z][c]))throw Error("integer overflow");}
  }
  r++;
 }
 const xtra=rows.slice(r).some(row=>row.slice(r).some(x=>x!==0));
 if(xtra||r!==pairs.length-tris-(S===63?1:0)||modular.some(a=>a!==r))throw Error(JSON.stringify({S,r,modular,tris,xtra}));
 if(!rows.slice(r).every(row=>row.every(a=>a===0)))throw Error("nonzero residual");
 checks+=9;good++;
 if(S===63)ranks=[r,pairs.length,tris];
}
console.log(JSON.stringify({good,checks,full:{rank:ranks[0],columns:ranks[1],triples:ranks[2]}}));
