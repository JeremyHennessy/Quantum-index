// Exact integer arithmetic for rational cosines; no dependencies.
let checks=0;
function check(c,l){checks++;if(!c)throw Error(l)}
function abs(x){return x<0n?-x:x}
for(const q of [17n,43n,97n,257n]){
 for(let p=-q;p<=q;p++){
  // U_n(p/q) q^n (characters) and T_n(p/q) q^n (cosines).
  const u=[1n,2n*p],t=[1n,p],q2=q*q;
  for(let n=2;n<=122;n++){u[n]=2n*p*u[n-1]-q2*u[n-2];t[n]=2n*p*t[n-1]-q2*t[n-2]}
  let power=1n;
  for(let n=1;n<=120;n++){
   power*=q;const N=BigInt(n),den=(N+1n)*power*q2, phi=u[n]*q2, cosine=(N+1n)*t[n+2];
   const d=(N+3n)*phi-(N+1n)*u[n+2];
   check(d===2n*(phi-cosine),'same-parity exact identity');
   check(abs(phi)<=den,'unit character bound');
   check(abs(phi-cosine)<=25n*(den-abs(phi)),'linear debit controls absolute character');
   if(p===q||p===-q)check(phi===cosine,'center parity');
  }
 }
}
let seed=40877n;const q=251n;
const next=()=>{seed=(1103515245n*seed+12345n)%2147483648n;return seed%(q+1n)};
for(let m=1;m<=150;m++)for(let k=0;k<35;k++){
 const xs=Array.from({length:m},next);
 if(k===0)xs.fill(q);if(k===1){xs.fill(q);xs[0]=0n}
 if(k===2){xs.fill(q);if(m>1){xs[0]=0n;xs[1]=0n}}
 let p=[1n],r=[1n];for(const x of xs)p.push(x*p.at(-1));
 for(const x of xs.slice().reverse())r.push(x*r.at(-1));
 const upper=q**BigInt(m),sum=xs.reduce((acc,x,i)=>acc+(q-x)*p[i]*r[m-i-1],0n);
 check(sum>=0n&&sum<=upper,'unchanged correlated inputs: deterministic coefficient');
 if(k===1)check(sum===upper,'sharp one-defect deterministic factor');
 if(k===2&&m>1)check(sum===0n,'two certain defects');
}
console.log(JSON.stringify({checks,passed:true}));
