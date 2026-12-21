// Exact doubled-spin and integer lattice-star checks; no floating inference.
let checks=0; const ok=x=>{if(!x)throw Error("check "+checks);checks++};
const cm=n=>n*(n+2);
function fuse(list) {
 let reachable=new Set([0]);
 for(const x of list){const out=new Set;
  for(const y of reachable)for(let n=Math.abs(x-y);n<=x+y;n+=2)out.add(n);
  reachable=out;
 }
 return reachable;
}
const S=[],starPairs=[];
for(let mask=1;mask<63;mask++){
 const a=[0,1,2,3,4,5].filter(i=>(mask>>i)&1),b=[0,1,2,3,4,5].filter(i=>!((mask>>i)&1));S.push([a,b]);
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if((i>>1)!==(j>>1)&&mask===1)starPairs.push([i,j]);
}
ok(starPairs.length===12);
for(const [a,b] of S){
 const q=new Set(a);const crossed=starPairs.filter(([i,j])=>q.has(i)!==q.has(j));const left=starPairs.filter(([i,j])=>q.has(i)&&q.has(j));
 ok(crossed.length===4*a.length-2*left.length);
 ok(crossed.length<=12);
}
for(let u=0;u<6**6;u++){
 let x=u;const labels=Array.from({length:6},()=>{const y=x%6;x=Math.floor(x/6);return y});
 const total=labels.reduce((a,n)=>a+cm(n),0);
 for(let k=1;k<=3;k++){
  const A=labels.slice(0,k),B=labels.slice(k),r=fuse(B);
  for(const n of fuse(A))if(r.has(n)){
   ok(k*A.reduce((sum,i)=>sum+cm(i),0)>=cm(n));
   ok((6-k)*B.reduce((sum,i)=>sum+cm(i),0)>=cm(n));
   ok(k*(6-k)*total>=6*cm(n));
   for(const z of fuse([n,1]))ok(Math.abs(z-n)===1);
  }
 }
}
console.log(checks+" checks");
