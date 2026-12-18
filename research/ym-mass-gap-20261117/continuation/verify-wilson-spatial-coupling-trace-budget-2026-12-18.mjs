// Rational hyperbolic parametrization of the decoupled two-level control.
let n=0;
for(let a=1n;a<=20n;a++)for(let b=1n;b<=20n;b++){
 const C=a*a+b*b,S=a*a-b*b,D=2n*a*b;
 if(C*C-S*S!==D*D)throw Error('hyperbolic identity');
 for(let x=1n;x<=12n;x++)for(let y=x;y<=15n;y++){
  // d, d-prime share denominator yD; signs/orientation retained exactly.
  const dx=2n*x*C,dz=-2n*y*S,px=2n*x*S,pz=-2n*y*C;
  const cross=dx*pz-dz*px;
  if(cross!==-4n*x*y*D*D)throw Error('avoided crossing determinant');
  const d2=dx*dx+dz*dz,A=y*y*S*S+x*x*C*C;
  if(d2!==4n*A || cross*cross!==16n*x*x*y*y*D**4n)throw Error('spectral weights');
  n+=3;
 }
}
console.log(n+' exact hyperbolic, component and squared-matrix checks');
