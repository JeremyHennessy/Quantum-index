import assert from 'node:assert/strict';
const abs=x=>x<0n?-x:x;
const pow=(x,n)=>x**BigInt(n);
const fall=(n,r)=>{let v=1n;for(let k=0;k<r;k++)v*=BigInt(n-k);return v};
const mul=(p,a,d)=>Array.from({length:p.length+1},(_,i)=>-a*(p[i]??0n)+d*(p[i-1]??0n));
function evaluateDerivative(p,a,d,r){
 const n=p.length-1;
 return p.slice(r).reduce((total,c,j)=>total+c*fall(j+r,r)*pow(a,j)*pow(d,n-r-j),0n);
}
let patterns=0, constraints=0, tracePairs=0;
for(let n=1;n<=5;n++)for(let seed=1;seed<=31;seed++){
 const beta=Array.from({length:n},(_,j)=>[1n,BigInt(2+j+seed),1+((seed+j)%3)]);
 const roots=[[1n,1n,1],...beta];
 let p=[1n], l1=1n, c0=1n;
 for(const [a,d,m] of roots)for(let j=0;j<m;j++){
   p=mul(p,a,d);l1*=a+d;c0*=a;
 }
 assert.equal(abs(p[0]),c0);assert.equal(p.reduce((q,x)=>q+abs(x),0n),l1);
 const pos=p.map(x=>x>0n?x:0n), neg=p.map(x=>x<0n?-x:0n);
 assert.equal(pos.reduce((a,b)=>a+b,0n)*2n,l1);
 assert.equal(neg.reduce((a,b)=>a+b,0n)*2n,l1);
 assert.equal([pos[0],neg[0]].filter(x=>x>0n).length,1);
 for(const [a,d,m] of roots){
   for(let r=0;r<m;r++){assert.equal(evaluateDerivative(p,a,d,r),0n);constraints++;}
   assert.notEqual(evaluateDerivative(p,a,d,m),0n);
   // An independent literal ordered trace calculation. R is exp(-B omega);
   // U is exp(-t omega). Their exact rational surrogates exercise both directions.
   for(const [Rnum,Rden,Unum,Uden] of [[1n,3n,1n,2n],[2n,7n,3n,5n],[1n,9n,7n,11n]]){
     const f=(weights)=>weights.reduce((A,w,j)=>{
       const lower=pow(a,j)*pow(d,weights.length-1-j);
       const traceUp=w*lower*Rden*Unum*Unum;
       const traceDown=w*lower*Rnum*Uden*Uden;
       return A+traceUp+traceDown;
     },0n);
     assert.equal(f(pos),f(neg));tracePairs++;
   }
 }
 patterns++;
}
console.log(JSON.stringify({patterns,constraints,tracePairs}));
