import assert from "node:assert/strict";
let checks=0;
for(let i=1n;i<=32n;i++) for(let w=1n;w<=100n;w++){
 const x=w*w,y=i*i;
 const a=x+y,b=x+4n*y,c=x+9n*y;
 assert.equal(5n*b*c-8n*a*c+3n*a*b,120n*y*y); checks++;
 if(w>=i){assert(w**6n*100n>=a*b*c);checks++;}
 if(w>=i && a>0n){
  const z=4n*y;
  assert(3145n*w**6n>=(x+z)*(x+4n*z)*(x+9n*z));checks++;
 }
 if(w<i){assert(36n*x**3n*y**3n<=x**3n*a*b*c);checks++;}
}
for(let j=1;j<=256;j++){
 const z=j/64,h=Math.exp(-z);
 // H = e^-z (1-e^-z)(5-3e^-z)/120: positive time kernel.
 assert(Math.abs((h/24-h*h/15+h*h*h/40)-h*(1-h)*(5-3*h)/120)<1e-15);checks++;
}
// Disjoint near-degenerate thermal line and vacuum line on one Hamiltonian.
for(let j=4;j<=50;j++){
 const g=2**(-j), B=1,E=48,w=g,eta=2*Math.PI;
 const GibbsDiff=Math.exp(-B*E)*(-Math.expm1(-B*w));
 const kernel=w/((w*w+eta*eta)*(w*w+4*eta*eta)*(w*w+9*eta*eta));
 assert(GibbsDiff*g**4*kernel/(GibbsDiff*g**4*w**(-5))<=(w/eta)**6/36); checks++;
}
console.log(checks+" scalar checks passed");
