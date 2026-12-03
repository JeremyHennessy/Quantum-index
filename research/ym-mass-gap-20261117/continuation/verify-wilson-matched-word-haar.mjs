// Exact Q8 convolution and Haar benchmark checks; not SU2 simulation.
const table=[[1,2,3,4],[2,-1,4,-3],[3,-4,-1,2],[4,3,-2,-1]];
const G=[1,-1,2,-2,3,-3,4,-4];
const mul=(x,y)=>Math.sign(x*y)*table[Math.abs(x)-1][Math.abs(y)-1];
const inv=x=>Math.abs(x)===1?x:-x;
const real=x=>Math.abs(x)===1?x:0;
const key=x=>G.indexOf(x);
let moment=0, product=0, different=0;
for(const v of G)for(const w of G){
 const a=G.reduce((s,g)=>s+real(mul(v,g))*real(mul(w,g)),0);
 if(a!==2*real(mul(v,inv(w))))throw Error("Haar mixed fundamental");
 moment++;
}
for(let i=0;i<84;i++){
 const F=G.map(g=>1+((i+1)*(Math.abs(g)+2))%7+(g===-1?3:0));
 const H=G.map(g=>1+((i+3)*(Math.abs(g)+1))%5+(g===1?2:0));
 const a=G[i%8],b=G[(i+3)%8],c=G[(i+5)%8];
 const f=G.map(g=>F[key(inv(g))]), raw=new Array(8).fill(0), pred=new Array(8).fill(0);
 for(const u of G)for(const v of G){
  raw[key(mul(mul(mul(mul(a,inv(u)),b),v),c))]+=F[key(u)]*H[key(v)];
  pred[key(mul(mul(a,mul(u,v)),mul(b,c)))]+=f[key(u)]*H[key(v)];
 }
 if(raw.some((x,j)=>x!==pred[j]))throw Error("central increment removal");
 product++;
 const V=G[i%8],W=G[(i+2)%8];
 const q=G.reduce((s,g)=>s+Math.abs(real(mul(V,g))*real(mul(W,g))),0);
 if(q===0)different++;
}
console.log(JSON.stringify({moment,product,distinct_mixed_support_cases:different}));
