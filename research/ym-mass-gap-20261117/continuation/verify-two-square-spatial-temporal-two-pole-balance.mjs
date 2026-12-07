let n=0;const ok=(b,s)=>{if(!b)throw Error(s);n++};
const near=(a,b,t=1e-9)=>Math.abs(a-b)<t*Math.max(1,Math.abs(a),Math.abs(b));
for(let z=1;z<=100;z++){
 const q=2/(2+z+Math.sqrt(z*(z+4))), v=z*q/(1-q*q), X=v;
 // Generate the normalized two-slice precision directly; tilt the action by h.
 const A=1/(v*(1-q*q)),B=-q*A;
 function v0(h,kind){
  const a=A+h*(kind==="S"?.5:1/z), b=B-(kind==="S"?0:h/z);
  return a/(a*a-b*b);
 }
 const step=1e-5;
 const ds=(v0(-step,"S")-v0(step,"S"))/(2*step);
 const dt=(v0(-step,"T")-v0(step,"T"))/(2*step);
 ok(near(v0(0,"S"),X),"direct precision covariance");
 ok(near(ds,v*v*(1+q*q)/2),"spatial derivative");
 ok(near(dt,v*v*(1-q)**2/z),"temporal derivative");
 ok(near(dt,2*ds/(2+z)),"temporal/spatial ratio by independent tilt");
 for(let k=1;k<=30;k++){
  // Rational q=p/b defines z=(b-p)^2/(p*b); cross-multiply the ratio exactly.
  const p=BigInt(k), b=BigInt(k+z+1), Z=(b-p)**2n, D=p*b;
  const leftN=2n*Z*D, leftD=Z*(b*b+p*p);
  const rightN=2n*D, rightD=2n*D+Z;
  ok(leftN*rightD===leftD*rightN,"exact rational Mehler ratio");
 }
}
const rx=2/(5+Math.sqrt(21)),ry=2/(7+Math.sqrt(45));
ok(rx*rx>ry*ry&&ry*ry>rx**4,"two leading centered even modes");
ok(near(1-(5/2)*(2/7),2/7),"residual after tuning");
ok(near(1-2/5,3/5),"uniform subtraction retains first pole");
console.log({checks:n,relativeEven:rx*rx,commonEven:ry*ry,balancedRelative:3/5,tunedCommon:2/7});
