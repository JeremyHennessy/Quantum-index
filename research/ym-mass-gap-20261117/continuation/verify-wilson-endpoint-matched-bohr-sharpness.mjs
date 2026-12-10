import assert from 'node:assert/strict';
const rat=(a,b)=>{const gcd=(x,y)=>y?gcd(y,x%y):x<0n?-x:x;const g=gcd(a,b);return [a/g,b/g]};
const [num,den]=rat(9n*16n,64n*145n);
assert.deepEqual([num,den],[9n,580n]);
for (let k=0n;k<=1024n;k++) {
  const n=1024n;
  const pp=3n*k*k-2n*k*n; // p'(u)/s at u/s=k/n
  assert(pp>=-n*n&&pp<=n*n);
  const ppp=6n*k-2n*n; // p''(u)
  assert(ppp>=-2n*n&&ppp<=4n*n);
  if(k===0n||k===n) assert.equal(k*k*(k-n),0n);
  if(k===0n) assert.equal(pp,0n);
  if(k===n) assert.equal(pp,n*n);
}
let comparisons=0;
for(const beta of [2,3,7,11,30,100]) for(const q of [0,1,2,2.5,3,4,6]) {
  const t=beta**-7, g=Math.sqrt(145)/4;
  const rays=[[0.37*t,-0.91*t],[0.02*t,0.11*t]];
  const x=[[3/Math.sqrt(580),-0.39],[0.71,0.15]];
  const w=[[0.11,0.04],[0.09,0.17]];
  let pair=0,expect=0;
  for(let i=0;i<2;i++)for(let j=0;j<2;j++) {
    const d=w[i][j]*(g*t*(1+0.01*(i+j)/beta))**-q;
    const a=rays[i][j],b=t*x[i][j];
    pair+=d*((a+b)**2+(a-b)**2); expect+=2*d*(a*a+b*b);
  }
  assert(Math.abs(pair/expect-1)<1e-13);
  assert(Math.abs((t*t*(g*t)**-q)/(t**(2-q)*g**-q)-1)<1e-12);
  comparisons++;
}
console.log('1,025 exact polynomial checks; commutator quotient 9/580; '+comparisons+' guarded weighted power checks');
