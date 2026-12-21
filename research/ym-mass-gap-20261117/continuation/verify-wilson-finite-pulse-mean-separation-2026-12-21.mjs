
import assert from 'node:assert/strict';
let n=0;
for(let a=-10n;a<=10n;a++)for(let b=-10n;b<=10n;b++)for(let t=1n;t<=20n;t++){
// Three times the integral of squared linear primitive on the two unit arcs.
const raw=a*a+a*b+b*b+b*b+b*(-a)+a*a;
const translated=(a+t)**2n+(a+t)*(b+t)+(b+t)**2n+(b+t)**2n+(b+t)*(-a+t)+(-a+t)**2n;
assert.equal(translated-raw,6n*t*b+6n*t*t);n++;
}
for(let j=1n;j<=80n;j++)for(let k=1n;k<=80n;k++)for(let r=1n;r<=10n;r++){
const z=j*j,H=z+k*k,q=z+k*k+r; // z increases at fixed denominator offset under a separate comparison
assert(z<H);assert(z*q>=z*H);assert((z+1n)*H>=z*(H+1n));n+=3;
}
for(let z=1n;z<=50n;z++)for(let r=2n;r<=35n;r++){
const den=r*r+z;assert(z<den);assert((z+1n)*den>z*(den+1n));n+=2;
}
console.log(n);
