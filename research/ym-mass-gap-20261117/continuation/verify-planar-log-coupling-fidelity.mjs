// Run with: node verify-planar-log-coupling-fidelity.mjs
// Checks analytic Gaussian formulas, not the compact comparison theorem.
const assert=(ok,m)=>{if(!ok)throw Error(m);};
let amplitudes=0, integrals=0, meshes=0;
for(let j=1;j<=240;j++){
  const k=10**(-8+10*j/240), v=Math.sqrt(k/(k+4));
  const r=(1-v)/(1+v), m=v*(1+r*r)/(2*Math.SQRT2), e=v*r/Math.SQRT2;
  const d=1-r*r;
  for(const [s,t] of [[1,1],[-1,1],[1,0],[0,1],[3,-4],[-5,-2]]){
    const divided=-(s*m+t*e)/d;
    const closed=-((s+t)+(s-t)*v*v)/(4*Math.SQRT2);
    assert(Math.abs(divided-closed)<2e-12,"marked derivative"); amplitudes++;
  }
}
let m0=0,m1=0,m2=0,m4=0;
const n=16000,h=16/n;
for(let j=0;j<=n;j++){
  const x=-8+j*h,w=(j===0||j===n?1:j%2?4:2)*h/3*Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
  const f=(1-x*x)/4;
  m0+=w;m1+=w*f;m2+=w*f*f;m4+=w*f*(x*x-1)/Math.SQRT2;
}
for(const [a,b] of [[m0,1],[m1,0],[m2,1/8],[m4,-1/(2*Math.SQRT2)]]){
  assert(Math.abs(a-b)<3e-12,"fixed-coordinate dilation quadrature");integrals++;
}
for(const b of [32,64,128,256,512,1024])for(let p=1;p<=5;p++)for(let q=1;q<=5;q++){
  const a=Math.PI**2*(p*p+q*q);
  const k=4*(Math.sin(Math.PI*p/(2*(b+1)))**2+Math.sin(Math.PI*q/(2*(b+1)))**2);
  const v=Math.sqrt(k/(k+4)), r=(1-v)/(1+v);
  const err=4/b+1.2*a/b**2;
  assert(Math.abs((b**4*3*v**4/8)/(3*a*a/128)-1)<err,"opposite-log b^4 derivative");
  assert(Math.abs((b*b*3*v*v*(1+r)**4/8)/(3*a/2)-1)<8*Math.sqrt(a)/b+8/b,"common-log b^4 mark");
  assert(Math.abs(2*b*(-Math.log(r))/(2*Math.sqrt(a))-1)<2/b+a/b**2,"energy clock");meshes++;
}
console.log(JSON.stringify({amplitudes,integrals,meshes,meshAssertions:3*meshes}));
