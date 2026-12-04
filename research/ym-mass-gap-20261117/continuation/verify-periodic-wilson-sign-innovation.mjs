// Node 18+. Integer sign-law and periodic geometry verification.
const ok=(x,s)=>{if(!x)throw Error(s);};
const mul=(a,b)=>[a[0]*b[0],a[1]*b[1]];
const sub=(a,b)=>[a[0]*b[1]-b[0]*a[1],a[1]*b[1]];
const div=(a,b)=>[a[0]*b[1],a[1]*b[0]];
const sq=x=>mul(x,x); const eq=(a,b)=>a[0]*b[1]===b[0]*a[1];
let seed=12;const next=()=>((seed=Math.imul(seed,1664525)+1013904223|0)>>>0);
const n=5;let checks=0;
for(let j=0;j<1024;j++){
 const w=Array.from({length:n},()=>[1n+BigInt(next()%19),1n+BigInt(next()%7)]);
 const rows=Array.from({length:1<<n},(_,m)=>{
  const s=w.map((_,i)=>m>>i&1?-1n:1n),wt=s.reduce((a,b,i)=>a*w[i][b===1n?0:1],1n);
  const a=s[0]*s[1],b=s[2]*s[3],c=s[4];
  return {wt,a,b,c,even:a*b*c===1n,F:3n*s[0]-7n*a+s[1],G:5n*b+2n*s[2]+s[3]};
 });
 const e=(f,even=false)=>rows.reduce(([a,b],r)=>even&&!r.even?[a,b]:[a+r.wt*f(r),b+r.wt],[0n,0n]);
 const cv=(f,g,even=false)=>sub(e(r=>f(r)*g(r),even),mul(e(f,even),e(g,even)));
 const a=r=>r.a,b=r=>r.b,c=r=>r.c,f=r=>r.F,g=r=>r.G;
 const abc=mul(mul(e(a),e(b)),e(c));
 const oneplus=[abc[0]+abc[1],abc[1]];
 const formula=div(mul(e(c),mul(cv(f,a),cv(g,b))),sq(oneplus));
 ok(eq(formula,cv(f,g,true)),"conditional parity identity");checks++;
}
const sx=2,sy=3,M=sx*sy;
const E=(x,y,k)=>2*(y*sx+x)+k;
const bit=(m,k)=>m>>k&1;
const counts=Array(1<<M).fill(0);
for(let m=0;m<(1<<(2*M));m++){
 let p=0;
 for(let x=0;x<sx;x++)for(let y=0;y<sy;y++){
 const parity=bit(m,E(x,y,0))^bit(m,E((x+1)%sx,y,1))^bit(m,E(x,(y+1)%sy,0))^bit(m,E(x,y,1));
 p|=parity<<(y*sx+x);
 }counts[p]++;
}
for(let p=0;p<counts.length;p++){
 let parity=0;for(let i=0;i<M;i++)parity^=bit(p,i);
 ok(counts[p]===(parity?0:128),"even image and equal fibers");
}
console.log(`${checks} exact five-face covariance laws; 4096 torus sign assignments verified`);
