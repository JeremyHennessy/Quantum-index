// Exact small-spin Haar norm fixture for the conical six-spin coherent family.
const assert=require("node:assert/strict");
const unit=new Map([["0,0,0,0",[1n,0n]]]);
function plus(out,key,re,im){let c=out.get(key)||[0n,0n];out.set(key,[c[0]+re,c[1]+im]);}
function mono(exp,re,im=0n){return new Map([[exp.join(","),[re,im]]]);}
function mul(A,B){
 const C=new Map();
 for(const [ak,[ar,ai]] of A)for(const [bk,[br,bi]] of B){
  const a=ak.split(",").map(Number), b=bk.split(",").map(Number);
  const factor=a[1]%2&&b[1]%2?2n:1n; // odd x powers carry one sqrt(2)
  plus(C,a.map((x,i)=>x+b[i]).join(","),factor*(ar*br-ai*bi),factor*(ar*bi+ai*br));
 }
 return new Map([...C].filter(([,c])=>c.some(v=>v!==0n)));
}
function combine(...p){const t=new Map();for(const a of p)for(const [k,[r,i]] of a)plus(t,k,r,i);return t;}
const t=mono([1,0,0,0],1n), z=mono([0,0,0,1],0n,1n);
const top=combine(t,z), low=combine(t,mono([0,0,0,1],0n,-1n)), v=combine(mono([1,0,0,0],3n),z);
const cone=combine(mul(mul(v,v),v),
 mul(v,combine(mono([0,2,0,0],6n),mono([0,0,2,0],6n))),
 mono([0,3,0,0],0n,-4n), mono([0,1,2,0],0n,12n));
const base=mul(mul(top,mul(low,low)),cone); // denominator 27
function df(n){let p=1n;while(n>0){p*=BigInt(n);n-=2;}return p;}
let power=unit, norms=[];
for(let n=1;n<=10;n++){
 power=mul(power,base);
 let a=0n,b=0n;
 for(const [key,[r,i]] of power){
  const e=key.split(",").map(Number);
  if(e.some(x=>x%2))continue;
  const w=e.reduce((s,j)=>s*df(j-1),1n);
  a+=w*r;b+=w*i;
 }
 assert.equal(b,0n);assert(a>0n);
 const d=df(6*n+2)*27n**BigInt(n);
 norms.push(Number(a)/Number(d));
}
const vectors=[
 [0,0,1],[Math.sqrt(8/9),0,1/3],[-Math.sqrt(8/9)/2,Math.sqrt(2/3),1/3],
 [0,0,-1],[0,0,-1],[-Math.sqrt(8/9)/2,-Math.sqrt(2/3),1/3]
];
const ds=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]];
const inner=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0), close=(u,v)=>assert(Math.abs(u-v)<1e-12);
for(let i=0;i<3;i++){
 close(vectors.reduce((s,v)=>s+v[i],0),0);
 for(let j=0;j<3;j++)close(vectors.reduce((s,v)=>s+v[i]*v[j],0),i===j?[4/3,4/3,10/3][i]:0);
}
let antipodes=0;for(const [i,j] of ds){let v=inner(vectors[i],vectors[j]);if(v===-1)antipodes++;else assert(v>=-1/3-1e-12)}
assert.equal(antipodes,2);
console.log({exactHaarGrades:norms.length,first:norms[0],lastScaled:norms.at(-1)*10**1.5,antipodes});
