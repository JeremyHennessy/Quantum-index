let cases=0,checks=0;
function assert(ok){if(!ok)throw Error("failed "+checks);checks++}
for(let q=11;q<=120;q++)for(let h=0;h<8;h++){
 const n=8*q+h,r=q+1,E=n-3*r,b=E-r;
 for(let t=Math.max(0,6-h);t<=2*q+1;t++){
  const c=6*q+4-2*t,K=q-2*t-h+6;
  for(let k=Math.max(0,K+1);k<=q;k++){
   const La=b+c-2*k;
   const lo=Math.abs(q-t-k), cap=2*q+h+t+k-5;
   const hi=Math.min(E,9*q+h-t-k,cap);
   assert(lo===Math.abs(n-La)/2);
   assert(hi-lo>=2*q+1);
   for(let z of [lo,hi]){
    const D=(n+b+c)/2-z,l0=Math.max(0,D-n+2*r),d=Math.max(0,D-c);
    assert(d+k-l0>=r);
   }
   assert(Math.floor((hi-lo+1)/2)>=q+1);cases++;
  }
  let cap=0;
  for(let k=0;k<=K;k++){
   const La=b+c-2*k,low=Math.max(3*r,Math.abs(E-La)),high=Math.min(3*r+2*q,E+La);
   const count=Math.max(0,1+Math.floor((high-low)/2));
   assert(count<=t+k+1);cap+=t+k+1;
  }
  assert(cap===(K>=0?(K+1)*(t+1)+K*(K+1)/2:0));
 }
}
console.log(JSON.stringify({checks,cases,scope:"exact endpoints and capacity q=11..120, analytic monotonicity proves intermediate z"}));
