// Finite native bond mean and positive soft-pair transfer checks.
let n=0;
for(const c of [.03,.25,.7])for(const tau of [.42,.49,.55]){
 const z=((1-c)**2-(1-tau)**2-tau*tau)/(2*tau*(1-tau));
 const theta=Math.acos(z),R=1-tau+tau*Math.cos(theta),I=tau*Math.sin(theta),s=Math.hypot(R,I);
 if(Math.abs(s-(1-c))>3e-15||Math.abs(Math.hypot(R/s-R,I/s-I)-c)>3e-15)
   throw Error("fundamental switch");
 n+=2;
}
for(const a of [.1,.02,.005,.001])for(const P of [16,32,64])for(const alpha of [8.25,8.5,8.75]){
 const eps=a*a,m=1,r=8,s=1,ga=eps**((alpha-2)/2),Z=1+Math.exp(-P*eps)+Math.exp(-P*m);
 const t12=(-Math.expm1(-a*m))/2-(-Math.expm1(-a*eps))/6,t13=-Math.expm1(-a*eps)/3;
 const w=Math.exp(-(r-2*s)*eps)*Math.expm1(-r*eps)**2*Math.exp(-2*s*eps)*ga**2/(3*Z);
 if(!(t12>0&&t13>0&&w/eps**alpha>5&&w/eps**alpha<23))throw Error("soft pair normalization");
 n+=3;
}
console.log(n+" bond-jump and finite transfer checks passed.");
