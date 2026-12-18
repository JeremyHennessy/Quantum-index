import assert from "node:assert/strict";
let n=0;
const shift=(x,d,L,k=1)=>x.map((v,i)=>i===d?(v+k+L)%L:v);
function stencil(x,d,L){const t=new Set();for(let k=0;k<3;k++)if(k!==d)
 for(const u of [x,shift(x,k,L,-1)])for(const [y,i] of [[u,d],[u,k],[shift(u,d,L),k],[shift(u,k,L),d]])t.add(y.join(",")+":"+i);return t;}
for(const L of [16,17,18,23])for(let i=0;i<3;i++){
 const x=[0,0,0],p=new Set([...stencil(x,i,L),...stencil(x,(i+1)%3,L)]);
 for(let a=0;a<L;a++)for(let b=0;b<L;b++)for(let c=0;c<L;c++){
  const y=[a,b,c];if(y.reduce((s,v)=>s+Math.min(v,L-v),0)<9)continue;
  for(let j=0;j<3;j++){const q=new Set([...stencil(y,j,L),...stencil(y,(j+1)%3,L)]);assert([...q].every(z=>!p.has(z)));n++;}
 }}
for(let m=0;m<=15;m++)for(let a=0n;a<=7n;a++)for(let d=1n;d<=9n;d++){
 let sum=0n,bin=1n;for(let k=0;k<=m;k++){sum+=bin*a**BigInt(k)*d**BigInt(m-k);bin=bin*BigInt(m-k)/BigInt(k+1);}
 assert.equal(sum,(a+d)**BigInt(m));n++;
}
for(let m=1;m<=9;m++)for(let q=1;q<=8;q++){
 const p=Array.from({length:1<<m},(_,i)=>1+((i*19+q*23)%71));
 const bits=i=>i.toString(2).replaceAll("0","").length;
 const a=Math.exp(q/80),total=p.reduce((x,y)=>x+y,0);
 let direct=0,expanded=0;
 for(let i=0;i<p.length;i++)direct+=p[i]*a**bits(i)/total;
 for(let k=0;k<(1<<m);k++){
   let marked=0;for(let i=0;i<p.length;i++)if((i&k)===k)marked+=p[i]/total;
   expanded+=marked*(a-1)**bits(k);
 }
 assert(Math.abs(direct-expanded)<1e-10);n++;
}
console.log(JSON.stringify({checks:n,scope:"periodic support geometry, exact subset algebra, and correlated finite laws"}));
