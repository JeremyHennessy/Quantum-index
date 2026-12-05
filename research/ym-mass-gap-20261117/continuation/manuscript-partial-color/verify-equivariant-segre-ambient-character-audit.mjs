import assert from 'node:assert/strict';
const classes=[[1,1,1,1,1,1],[2,1,1,1,1],[2,2,1,1],[2,2,2],[3,1,1,1],[3,2,1],[3,3],[4,1,1],[4,2],[5,1],[6]];
function hm(n,c) {
 let a=Float64Array.of(1);
 for(const l of c){
  const b=new Float64Array(a.length+n*l);
  for(let r=0;r<l;r++){
   let s=0;
   for(let j=r;j<b.length;j+=l){s+=(a[j]??0)-(a[j-(n+1)*l]??0);b[j]=s;}
  }
  a=b;
 }
 return BigInt(a[3*n]-(a[3*n-1]??0));
}
function gcd(a,b){return b?gcd(b,a%b):a;}
function power(c,k){return c.flatMap(l=>Array(gcd(l,k)).fill(l/gcd(l,k)));}
function multiply(a,b){
 const c=Array(a.length+b.length-1).fill(0n);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];
 return c;
}
const phi={1:[1n,-1n],2:[1n,1n],3:[1n,1n,1n],4:[1n,0n,1n],5:[1n,1n,1n,1n,1n],6:[1n,-1n,1n]};
const factors=[
 [5,0,0,0,0,0],[3,2,0,0,0,0],[3,2,0,0,0,0],[1,4,0,0,0,0],
 [1,0,2,0,0,0],[1,0,1,0,0,1],[3,0,1,0,0,0],
 [1,2,0,1,0,0],[1,2,0,1,0,0],[1,0,0,0,1,0],[1,2,0,0,0,1]
];
const computed=[];
for(const c of classes){
 const q=[1n];
 for(let j=1;j<=5;j++){
  let val=0n;
  for(let k=1;k<=j;k++)val-=q[j-k]*hm(1,power(c,k));
  assert(val%BigInt(j)===0n);q.push(val/BigInt(j));
 }
 computed.push(q.map(Number));
}
console.log({computed});
let comparisons=0;
for(let i=0;i<classes.length;i++){
 const c=classes[i], sg=BigInt((-1)**(6-c.length)), q=computed[i].map(BigInt);
 let z=[1n];for(let j=1;j<=6;j++)for(let k=0;k<factors[i][j-1];k++)z=multiply(z,phi[j]);
 assert(z.length===6&&z.every((v,j)=>v===q[j]));
 const a=[];
 for(let n=0;n<=165;n++){
  a[n]=(n===0?1n:n===3?-sg:0n)-q.slice(1).reduce((s,x,j)=>s+x*(a[n-j-1]??0n),0n);
  assert(a[n]===hm(n,c));comparisons++;
 }
}
console.log({comparisons});
