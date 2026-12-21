import assert from 'node:assert/strict';
let checks=0;const ok=(v)=>{assert(v);checks++;};
const frac=(j)=>{let a=1n;while(j>0)a*=BigInt(j--+1);return a};
function best(m,n){
 let least=null;
 const rec=(i,k,d)=>{if(i===1){const a=d*frac(k);if(!least||a<least)least=a;return}for(let j=0;j<=k;j++)rec(i-1,k-j,d*frac(j));};
 rec(m,n,1n);return least;
}
const decom=(a,b)=>Array.from({length:Math.min(a,b)+1},(_,i)=>Math.abs(a-b)+2*i);
function weights(ns){let cur=new Set([0]);for(const n of ns)cur=new Set([...cur].flatMap(m=>decom(m,n)));return cur;}
for(let m=1;m<6;m++)for(let n=1;n<=24;n++){
 const q=Math.floor(n/m),d=n-m*q;
 ok(best(m,n)===frac(q)**BigInt(m-d)*frac(q+1)**BigInt(d));
 const labels=Array.from({length:m},(_,i)=>q+(i<d?1:0)),c=6-m,p=Math.floor(n/c),r=n-c*p;
 const other=Array.from({length:c},(_,i)=>p+(i<r?1:0));
 ok(weights(labels).has(n)&&weights(other).has(n)&&decom(n,n).includes(0));
}
for(let i=0;i<5**6;i++){
 let j=i;const spins=Array.from({length:6},()=>{const n=j%5;j=Math.floor(j/5);return n;});
 for(let m=1;m<6;m++){
  const a=weights(spins.slice(0,m)),b=weights(spins.slice(m));
  for(const n of a)if(b.has(n))ok(n<=spins.slice(0,m).reduce((x,y)=>x+y,0)&&n<=spins.slice(m).reduce((x,y)=>x+y,0));
 }
}
for(const L of [5,6,7,8,9]){
 const N=L**3, id=(x,y,z)=>(z*L+y)*L+x;
 function step(s,d,k=1){const c=[s%L,Math.floor(s/L)%L,Math.floor(s/L/L)];c[d]=(c[d]+L+k)%L;return id(...c);}
 const incidence=Array.from({length:3*N},()=>[]);
 let f=0;
 for(let s=0;s<N;s++)for(let d=0;d<3;d++)for(let e=d+1;e<3;e++){
  for(const k of [3*s+d,3*s+e,3*step(s,d)+e,3*step(s,e)+d])incidence[k].push(f);f++;
 }
 for(let s=0;s<N;s++)ok(new Set([0,1,2].flatMap(d=>[3*s+d,3*step(s,d,-1)+d]).flatMap(x=>incidence[x])).size===12);
}
for(let k=50;k<2000;k++){
 const beta=k/50,n=Math.ceil(12*beta);
 for(let m=1;m<6;m++)ok(12*beta+n*Math.log(Math.E**2*m*(6-m)*beta**2/(4*n*n))<=-12*beta);
}
console.log(checks+' checks');
