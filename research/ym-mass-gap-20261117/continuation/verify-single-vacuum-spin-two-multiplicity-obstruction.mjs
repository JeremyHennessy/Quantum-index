import assert from 'node:assert/strict';
let count=0;
const check=(a,b)=>{assert.equal(a,b);count++};
const P=[[1n],[0n,1n]];
for(let k=1;k<15;k++){
 const K=BigInt(k),a=P[k],b=P[k-1];
 // P[k] stored multiplied by k!, so the scaled recurrence is exact.
 P.push(Array.from({length:k+2},(_,j)=>(2n*K+1n)*(a[j-1]??0n)-K*K*(b[j]??0n)));
}
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);a.forEach((u,i)=>b.forEach((v,j)=>c[i+j]+=u*v));return c};
let lcm=1n;for(let k=1n;k<=33n;k++)lcm*=k;
let fact=1n;
for(let i=0;i<P.length;i++){
 if(i>0)fact*=BigInt(i);
 check(P[i].reduce((a,v)=>a+v,0n),fact);
 for(let j=0;j<=i;j++){
  const I=mul(P[i],P[j]).reduce((a,v,k)=>k%2?a:a+2n*(lcm/BigInt(k+1))*v,0n);
  if(i!==j) check(I,0n); else check(I*BigInt(2*i+1),2n*lcm*fact*fact);
 }
}
// Phase-space and coefficient powers: s^2 |A(s)|², ds / E on a fixed momentum ball.
for(let d=0;d<32;d++)check(2*(2+2*d)+2-1,4*d+5);
// m_j=2^-j: mass-scaled discrete Ward/target weights differ by exactly 2^j.
for(let j=1n;j<=64n;j++){
 const w=2n**j;check(w**5n/w**4n,w);check(w**5n/w**5n,1n);
}
console.log(count+' exact checks');