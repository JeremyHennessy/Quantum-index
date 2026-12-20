// Finite exact checks only, not Wilson sampling.
let checks=0,good=0,ambiguous=0,three=0;
function ok(x){if(!x)throw Error('check '+checks);checks++}
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n);
function det(a){if(a.length===1)return a[0][0];return a[0].reduce((s,v,i)=>s+((-1n)**BigInt(i))*v*det(a.slice(1).map(r=>r.filter((_,j)=>i!==j))),0n)}
const A=[[2n,1n,0n,1n],[1n,2n,1n,0n],[1n,0n,2n,1n],[0n,1n,1n,3n]];
const d=det(A);ok(d!==0n);
function calc(y){return A.map((_,j)=>det(A.map((r,i)=>r.map((a,k)=>k===j?y[i]:a))))}
const normal=A[0].map((_,j)=>((-1n)**BigInt(j))*det(A.slice(0,3).map(r=>r.filter((_,k)=>k!==j))));
ok(dot(normal,normal)>0n); for(const row of A.slice(0,3))ok(dot(row,normal)===0n);
for(let m=1;m<15;m++){if(m===0||m===15)continue;ok(A.some((row,i)=>A.some((other,j)=>Boolean(m&(1<<i))!==Boolean(m&(1<<j))&&dot(row,other)!==0n)))}
for(let a=-5n;a<=5n;a++)for(let b=-5n;b<=5n;b++)for(let c=-5n;c<=5n;c++)for(let e=-5n;e<=5n;e++){
 const u=[a,b,c,e],n=dot(u,u);if(n===0n)continue;
 const y=A.map(r=>dot(r,u)); const abs=y.map(x=>x<0n?-x:x);
 const candidates=new Set();
 for(let m=0;m<16;m++){
   const w=calc(abs.map((v,i)=>m&(1<<i)?-v:v));
   if(dot(w,w)===n*d*d){
     const first=w.find(v=>v!==0n); const norm=w.map(v=>first<0n?-v:v).join(',');
     candidates.add(norm);
   }
 }
 const w=u.map(v=>v*d),f=w.find(v=>v!==0n);ok(candidates.has(w.map(v=>f<0n?-v:v).join(',')));
 if(candidates.size===1)good++;else ambiguous++;
 const r=dot(normal,normal),p=dot(u,normal),v=u.map((x,i)=>r*x-2n*p*normal[i]);
 ok(dot(v,v)===r*r*n);for(let i=0;i<3;i++)ok(dot(A[i],v)===r*y[i]);
 if(p!==0n&&u.some((x,i)=>v[i]!==-r*x)){ok(u.some((x,i)=>v[i]!==r*x));three++}
}
ok(good>0&&ambiguous>0&&three>0);
// Rational S^3: q=(4,3,0,0)/5 and q^{-1} share flat readout but q*q gives 7/25; q*q^{-1} gives 1.
ok(4n*4n-3n*3n===7n);ok(4n*4n+3n*3n===25n);
console.log(JSON.stringify({checks,good,ambiguous,three}));
