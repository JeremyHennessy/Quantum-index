import assert from 'node:assert/strict';
let exact=0,numeric=0;
for(let i=0n;i<=32n;i++)for(let j=0n;j<=32n;j++)for(let U=1n;U<=16n;U++){
 // Use common denominator on squared masses. The square of the comparison
 // to the dyadic shape lies between 17^-5 and 1.
 const big=1n<<((i>j?i:j)-(i<j?i:j));
 const den=i>=j ? big*big+U : 1n+U*big*big;
 assert.ok(den>=big*big && den<=17n*big*big);exact++;
 const num=(big*big)**5n,D=den**5n;
 assert.ok(num<=D && num*17n**5n>=D);exact++;
}
for(const alpha of [0.125,0.25,0.5,0.75]){
 for(const U of [1,4,9,16]){
  const sum=(bound)=>{
   let y=0;
   const lo=-20,h=.003;
   for(let t=lo+h/2;t<bound;t+=h){
    const exp=Math.exp(t);
    y+=Math.exp((alpha+4)*t)/Math.pow(1+exp*exp,2.5)*h;
   }
   return y;
  };
  const near=sum(Math.log(1e3/Math.sqrt(U)));
  const far=sum(Math.log(1e7/Math.sqrt(U)));
  const ref=sum(50);
  assert.ok(near>0&&near<far&&far<ref+1e-9);numeric++;
  assert.ok(ref-far<ref-near);numeric++;
 }
}
console.log(exact+" exact dyadic envelope checks and "+numeric+" numerical approach checks passed.");