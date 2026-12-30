// Discrete exact sign/lift algebra supporting continuous-path analytic proof.
// Trace values scaled by 2; integration weights positive integers.
let checks=0,cases=0;
function assert(x){if(!x)throw Error("failure "+checks);checks++}
for(let n=1;n<=7;n++){
 const w=Array.from({length:n},(_,i)=>1+(i%3));
 const W=w.reduce((a,b)=>a+b,0);
 for(let k=0;k<5**n;k++){
  let h=k,a=[];for(let i=0;i<n;i++){a.push(h%5-2);h=Math.floor(h/5)}
  const I=a.reduce((s,x,i)=>s+x*w[i],0);
  for(let sign of [-1,1]){
   const lift=a.map(x=>sign*x),J=sign*I;
   const selected=(J<0?-1:1),b=lift.map(x=>selected*x);
   assert(b.reduce((s,x,i)=>s+x*w[i],0)>=0);
   if(I>0)assert(b.every((x,i)=>x===a[i]));
   if(I<0)assert(b.every((x,i)=>x===-a[i]));
   let deficit=2*W-I;
   assert((I<=0)===(deficit>=2*W));
   for(let i=0;i<n;i++){
    assert(Math.abs(b[i]-a[i])<=4*(I<=0?1:0));
    if(I!==0)assert(b[i]===(I>0?a[i]:-a[i]));
   }
   if(I===0)assert(b.every((x,i)=>x===lift[i]));
   cases++;
  }
 }
}
console.log(JSON.stringify({cases,checks,scope:"integer sampled sign-selection, tie and error envelope; analytic path lifting and pressure supplied separately"}));
