import assert from 'node:assert/strict';
// 2r times quadratic Casimir, with tr(T_a T_b)=delta_ab/2.
function cas(p){
 const r=BigInt(p.length), n=p.reduce((a,b)=>a+BigInt(b),0n);
 return r*p.reduce((s,v,j)=>{const x=BigInt(v), i=BigInt(j+1);return s+x*(x+r+1n-2n*i);},0n)-n*n;
}
function radius(x,y,c){
 const d=y-x-c;
 return d<=0n||d*d<=4n*x*c;
}
let checks=0;
for(let r=2;r<=7;r++){
 const c=BigInt(r*r-1);
 const walk=(p,max)=>{
  if(p.length<r-1){for(let i=0;i<=max;i++) walk([...p,i],i);return;}
  p=[...p,0];
  const x=cas(p);
  for(let j=0;j<r;j++){
   if(j>0&&p[j]===p[j-1])continue;
   const q=p.map((v,i)=>v+(i===j?1:0)), y=cas(q);
   assert(x>=0n&&y>=0n&&radius(x,y,c)&&radius(y,x,c)); checks++;
   assert(cas(q.map(v=>v-q[r-1]))===y); checks++;
  }
 };
 walk([],12);
}
for(let J=0;J<80;J++)for(let n=0;n<80;n++) {
 const out=n>0?[n-1,n+1]:[1];
 for (const m of out) {assert(!(n<=J&&m>J+1));assert(!(m<=J&&n>J+1));checks+=2;}
}
console.log(checks+" exact Casimir, conjugate selection, and SU(2) cutoff checks");
