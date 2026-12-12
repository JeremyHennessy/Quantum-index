// Deterministic weak-coupling scale and physical margin fixtures.
const ok=(x,s)=>{if(!x)throw Error(s)};
let scale=0,margin=0,mixed=0;
for(const b of [2,3,5,10,100,10**4])for(const ell of [.7,.3,.02,.001,1e-5])for(const v of [.1,.7,1,3]){
 const kappa=b*ell/v,gamma=b*v/ell,r=Math.sqrt(b);
 ok(Math.abs(ell*Math.sqrt(gamma/kappa)/v-1)<1e-12,"speed units");
 for(const U of [1,1.5,2,4,19,100]){
  const R=Math.ceil(r*U),leftCap=ell*(1+R)**4/kappa,
    initial=(ell*(1+R)**2/kappa+ell*gamma), prefactor=(leftCap*b+ell*gamma)*initial;
  ok(prefactor<=256*v*v*b**3*(1+U)**6,"capped cell polynomial");scale++;
 }
}
for(const b of [2,4,16,256,4096])for(const z of [.01,.1,.7,2,8,16,64,128,256]){
 const U=1+z;const cap=6*Math.log(1+U)-3*z;
 ok(cap<=13-z,"absorb cap polynomial");
 const tail=Math.log(2)-(U/32);
 ok(tail<=1-z/32&&tail<=3*Math.log(b)+1-z/32,"tail envelope");margin++;
}
for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)for(let c=1;c<=5;c++){
 const A=a/3,B=b/4,err=c/10;
 ok(((A+err)*B+A*(B+err))<=2*A*B+err*(A+B)+1e-14,"two-factor budget");mixed++;
}
console.log(JSON.stringify({scaleChecks:scale,marginChecks:margin,twoFactorChecks:mixed}));
