import assert from 'node:assert/strict';
let n=0;const ok=x=>{assert.ok(x);n++};
// Positive inputs p=a^2, q=b^2, with integer source matrix entries.
for(let a=1n;a<=53n;a++)for(let b=1n;b<=53n;b++)for(const x of [-7n,-1n,0n,2n,9n]){
 ok(2n*a*b*x*x<=(a*a+b*b)*x*x);
}
// Compare fine cells without using floating point, then check the midpoint multiplier exactly.
for(let h=1;h<=14;h++)for(let w=h;w<=35;w++)for(let i=-70;i<=70;i++){
 const b=Math.floor(i/h), ds=new Set();
 for(let j=i+w;j<=i+2*w;j++){
   const c=Math.floor(j/h);ds.add(c);const x=i+j-2*(b*h+c*h)/2;
   ok(x>=0&&x<=2*(h-1));
   for(let k=Math.floor((i+j)/2)-h;k<=Math.ceil((i+j)/2)+h;k++){
    if(Math.abs(i+j-2*k)<=2*h)ok(Math.abs(2*k-(b+c)*h)<=4*h);
   }
 }
 ok(ds.size<=2+Math.ceil(w/h));
}
// Dyadic exponent checks: η=2^-j, r=η^4, η^-5 η^2 r=η.
for(let j=1n;j<=390n;j++)ok(-5n*j+2n*j+4n*j===j);
console.log({checks:n});
