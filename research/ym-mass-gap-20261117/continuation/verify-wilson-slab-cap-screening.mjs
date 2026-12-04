// Node 18+. Rational inequalities in the slab transport proof; Gaussian model checks are numerical.
function ok(a,m){if(!a)throw Error(m);}
let exact=0, model=0;
for(let K=2n;K<=500n;K++){
 const s=K*K;
 const qN=10n*s+1n,qD=60n*s; // q=(1+1/(10 K²))/6
 // Cap Jacobian <= 1/(1-1/(400K²)); axial/Haar lower >=6[1-1/(40K²)].
 ok(400n*s*40n*s*qD < (400n*s-1n)*(40n*s-1n)*6n*qN,"kernel q");
 // 1-cos >=2/K²; cosh(1/K)-1 <=.55/K², giving 6−2.9/K².
 ok(qN*(60n*s-29n)<qD*10n*s,"lateral superharmonic");
 // For h=z(K-z), (I-Q)h>=2q-(6q-1)K²/4 > .30.
 ok(100n*(8n*qN-(6n*qN-qD)*s)>30n*4n*qD,"parabolic barrier");
 exact+=3;
 let k=Number(K), theta=Math.acosh(2-Math.cos(Math.PI/k));
 ok(theta*k>2.6&&theta*k<Math.PI,"Gaussian slab theta");
 for(let z=1;z<k;z+=Math.max(1,Math.floor(k/8))){
   let w=Math.sin(Math.PI*z/k);
   const residual=(2*Math.cosh(theta)+2)*w+Math.sin(Math.PI*(z-1)/k)+Math.sin(Math.PI*(z+1)/k)-6*w;
   ok(Math.abs(residual)<1e-12,"Gaussian lattice harmonicity");model++;
 }
}
console.log(`${exact} exact inequalities, ${model} Gaussian-mode numerical residuals passed`);
