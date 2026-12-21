
let checks=0;const ck=(v,m)=>{if(!v)throw Error(m);checks++;};
// Exact polynomial after numerator clearing for z=i/1024.
const D=1024n;for(let i=-D;i<=D;i++){
 const U=(D*D-i*i)*(2n*D+i), Uz=D*D-4n*i*D-3n*i*i, Uzz=-4n*D-6n*i;
 const lap=(D*D-i*i)*Uzz-3n*i*Uz;
 ck(U>=0n&&lap<=40n*D**3n&&lap>=-40n*D**3n,'potential positive after shift');
 if(2n*(i<0n?-i:i)<=D)ck(U>=D**3n,'plateau transition lies high');
 if(64n*i>=63n*D&&128n*i<=127n*D){
  ck(8n*U<=D**3n,'rare cap height');ck(Uz<-5n*D*D,'rare cap nonzero slope');
 }
 if(i===D||i===-D)ck(U===0n&&lap===(i===D?18n:6n)*D**3n,'Hessian trace');
}
const F=z=>(1-z*z)*(2+z), fp=z=>1-4*z-3*z*z, lap=z=>(1-z*z)*(-4-6*z)-3*z*fp(z);
function q(f,a,b,n=16384){let x=f(a)+f(b);for(let i=1;i<n;i++)x+=(i%2?4:2)*f(a+(b-a)*i/n);return x*(b-a)/(3*n);}
for(const k of [16,32,64,128,256,512]){
 const w=t=>Math.sin(t)**2*Math.exp(-2*k*F(Math.cos(t)));
 const V=t=>{const z=Math.cos(t);return (k/2)*(1-z*z)*fp(z)**2-lap(z)/2+20};
 const Z1=q(w,0,Math.PI/2),Z2=q(w,Math.PI/2,Math.PI);
 const first=q(t=>V(t)*w(t),0,Math.PI/2)/Z1,second=q(t=>V(t)*w(t),Math.PI/2,Math.PI)/Z2;
 ck(first<second,'actual potential side contrast');
 if(k>=128){ck(Math.abs(first-15.5)<.11,'positive well limit');ck(Math.abs(second-18.5)<.11,'negative well limit');ck(Math.abs(Z1/(Z1+Z2)-1/(1+Math.sqrt(27)))<.015,'true Haar weighting');}
}
console.log(checks+' exact geometry and independent quadrature checks passed');
