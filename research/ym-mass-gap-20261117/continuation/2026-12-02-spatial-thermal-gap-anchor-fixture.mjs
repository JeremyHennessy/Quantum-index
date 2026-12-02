// Physical buffer exponent and truncated low-difference comparability checks.
let n=0, lo=Infinity, hi=0;
for(const s of [1,2])for(const r of [8,20,48])for(const P of [4*r,6*r])for(const x of [.01,.22,1.25])for(const d of [1e-5,.12,.8]){
 const u=r/2-s,v=P/2-3*r/2-s, y=x+d;
 const lhs=Math.expm1(-r*d)**2*Math.exp(-2*r*x)*(Math.exp(-2*v*x-2*u*y)+Math.exp(-2*v*y-2*u*x));
 const rhs=Math.exp(-(P-4*s)*x)*Math.expm1(-r*d)**2*(Math.exp(-(r-2*s)*d)+Math.exp(-(P-3*r-2*s)*d));
 if(Math.abs(lhs/rhs-1)>3e-12)throw Error("thermal factorization");
 n++;
}
const r0=8;
for(const R of [16,32,256,1024])for(const d of [1e-6,.002,.013,.08,.23,.64,1]){
 const an=-Math.expm1(-r0*d);let z=0;
 for(let r=r0;r<=R;r+=2)z+=r**6*Math.exp(-(r-r0)*d)*((-Math.expm1(-r*d))/an)**2;
 const q=z/(Math.min(R,1/d)**9);
 if(!(q>1e-6&&q<1e9))throw Error("truncated anchor envelope");
 lo=Math.min(lo,q);hi=Math.max(hi,q);n++;
}
console.log(n+" thermal factorization and low-difference checks; scaled range "+lo+" to "+hi+".");
