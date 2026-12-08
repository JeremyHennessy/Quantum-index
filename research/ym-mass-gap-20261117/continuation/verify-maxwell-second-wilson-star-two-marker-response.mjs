// Direct Wick matchings with exact rational-direction numerators, no use of Laplacians.
const I=[0,1,2,3],pairs=I.flatMap(i=>I.filter(j=>j>i).map(j=>[i,j]));
const dual=[[0,5,1],[1,4,-1],[2,3,1]];
const polyS=[],polyF=[];
for(let i=0;i<6;i++)for(let j=0;j<6;j++)polyS.push([i,i,j,j,-1n]);
for(const [i,j,s] of dual)for(const [k,l,t] of dual)polyS.push([i,j,k,l,BigInt(s*t)]);
for(const a of I){let s=[];pairs.forEach(([i,j],k)=>{if(i===a||j===a)s.push(k)});for(const i of s)for(const j of s)polyF.push([i,i,j,j,-1n]);}
function house(v){
 const n=v.reduce((a,b)=>a+b*b,0n),M=I.map(i=>I.map(j=>(i===j?n:0n)-2n*v[i]*v[j]));
 return {n,C:pairs.map(([i,j])=>pairs.map(([k,l])=>M[i][k]*M[j][l]-M[i][l]*M[j][k]))};
}
const ds=[[1,0,0,0],[0,1,1,0],[1,2,3,4],[2,-3,5,1],[-2,1,1,1],[1,1,1,1]].map(v=>house(v.map(BigInt)));
let cases=0;const ok=x=>{if(!x)throw Error("assertion "+cases);cases++};
function direct(poly,ma,mb){
 let s=0n;
 // choose which two of the four distinguishable slots at z contract to x.
 // The two marked slots at each end give 2! × 2! assignments.
 for(const term of poly)for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){
  const [c,d]=I.filter(k=>k!==a&&k!==b);
  for(let x=0;x<6;x++)for(let y=0;y<6;y++)
   s+=4n*term[4]*ma[term[a]][x]*ma[term[b]][x]*mb[term[c]][y]*mb[term[d]][y];
 }
 return s;
}
for(const {n,C} of ds)for(let i=0;i<6;i++)for(let j=0;j<6;j++)
 ok(C[i].reduce((s,x,k)=>s+x*C[j][k],0n)===(i===j?n**4n:0n));
for(const A of ds)for(const B of ds){
 const factor=A.n**4n*B.n**4n;
 ok(direct(polyS,A.C,B.C)===-360n*factor);
 ok(direct(polyF,A.C,B.C)===-480n*factor);
}
console.log(cases+" exact checks");
