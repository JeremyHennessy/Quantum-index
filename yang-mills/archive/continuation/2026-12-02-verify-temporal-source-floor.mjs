import assert from "node:assert/strict";
const Bessel=(n,b)=>{let t=1;for(let i=1;i<=n;i++)t*=b/(2*i);let a=t;for(let k=1;k<=700;k++){t*=b*b/(4*k*(n+k));a+=t;if(t<1e-16*a)break;}return a;};
let checks=0;
for(const b of [6,15,37,72,100,160,260]){
 const max=Math.min(180,Math.ceil(7*Math.sqrt(b)));
 const ratio=n=>Bessel(n+1,b)/Bessel(n,b);
 const d=n=>n+b*(ratio(n+1)-ratio(1));
 for(let n=1;n<=max;n++){
  const S=n*(n+2)/(b+n+1);
  assert.ok(d(n)>=S/4 && d(n)<=4*S);
  assert.ok(d(n)-d(n-1)>=(2*n+1)/(2*b+2*n+1)-1e-11);
  checks+=2;
 }
 for(const eps of [1e-4,.001,.009,.07,.5]){
  let end=0;
  for(let m=0;m<=max;m++){
   end=Math.max(end,m);
   while(end<max&&d(end+1)-d(m)<=eps)end++;
   assert.ok(end-m<=Math.sqrt(eps*(2*b+2*max+3))+1e-10);checks++;
  }
 }
}
console.log(checks+" ratio/degree window arithmetic checks passed; no interacting simulation");
