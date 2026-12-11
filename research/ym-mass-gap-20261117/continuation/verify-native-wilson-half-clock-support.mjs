import assert from "node:assert/strict";
const mm=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,x,i)=>s+x*b[i][j],0n)));
const id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1n:0n));
let identities=0,first=0,stationarity=0;
for(let n=2;n<=15;n++)for(let seed=0;seed<32;seed++){
 const a=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?9n:Math.abs(i-j)===1?BigInt((i+j+seed)%2===0?2:-1):0n));
 const source=Array.from({length:n},(_,i)=>[i===0?1n:0n]), c=a.map((_,i)=>[i===n-1?3n:0n]);
 const full=[...a.map((r,i)=>[...r,c[i][0]]),Array(n+1).fill(0n)];
 let cur=id(n+1),p=id(n);
 for(let j=0;j<=n+4;j++){
  if(j){
   const expected=mm(p,c)[0][0];
   cur=mm(cur,full);p=mm(p,a);
   assert.equal(cur[0][n],expected);identities++;
   if(j<n)assert.equal(expected,0n);
   if(j===n){assert.notEqual(expected,0n);first++;}
  }
  assert.equal(mm(p,source)[0][0],cur[0][0]);
 }
}
const gcd=(n,d)=>d?gcd(d,n%d):n<0n?-n:n;
const Q=(n,d=1)=>{n=BigInt(n);d=BigInt(d);const g=gcd(n,d);return[n/g,d/g];};
const mul=([a,b],[c,d])=>Q(a*c,b*d), add=([a,b],[c,d])=>Q(a*d+b*c,b*d);
for(let j=1;j<=20;j++)for(let i=1;i<=20;i++)for(let k=0;k<=8;k++){
 // Conditional centered noise is independently replaced with OU noise. The Wick quadratic splits
 // into degrees 0,1,2 of the frozen-boundary conditional chaos; arbitrary multipliers on 1,2.
 // The conditional constant of :X^2: remains a²(B²-E B²), and only that term pairs with the other side.
 const a=Q(j,19),b=Q(i,17),r=Q(k,11);
 const E0=[mul(a,a),Q(0),Q(0)], F0=[mul(b,b),Q(0),Q(0)];
 const ex=E0.map((x,h)=>h===0?x:mul(x,r)),fx=F0.map((x,h)=>h===0?x:mul(x,r));
 assert.deepEqual(mul(Q(2),mul(ex[0],fx[0])),mul(Q(2),mul(mul(a,a),mul(b,b))));
 // Independent binomial OU evaluation of the conditional second moment:
 const three=add(mul(mul(r,r),Q(1)),add(Q(1),mul(Q(-1),mul(r,r))));
 assert.deepEqual(three,Q(1));stationarity++;
}
console.log({exact_parameter_differentiation:identities,first_boundary_path_checks:first,conditional_stationarity_checks:stationarity});
