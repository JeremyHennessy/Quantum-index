// Positive angular factor and fixed-time boosted comparison, stable near the null strip.
let checked=0;
for(const r of [1,1.2,1.6,2])for(const s of [1,1e-1,1e-5,1e-10])for(const t of [1,2,8,64,1000]){
 const E=Math.hypot(r,Math.sqrt(s)),d=s/(E+r),A=-Math.expm1(-2*t*r)*Math.exp(-t*d)/(2*t*r);
 if(!(A*t>=Math.exp(-t*s/2)*(-Math.expm1(-2))/4-1e-15&&A*t<=Math.exp(-t*s/(2+Math.sqrt(5)))/2+1e-15))throw Error("angular range");
 for(const u of [-1,-.2,0,.5,1]){
  const l=d+r*(1-u),b=l*t+(E+u*r)/t,lo=l*t,hi=lo+(2+Math.sqrt(5))/t;
  if(!(b>=lo-1e-12&&b<=hi+1e-12))throw Error("boost window");
 }
 checked++;
}
console.log(JSON.stringify({checked}));