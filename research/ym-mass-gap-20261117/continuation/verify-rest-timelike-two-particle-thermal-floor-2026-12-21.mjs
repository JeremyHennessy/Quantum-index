// Numerical checks, not proof of continuum phase-space bounds.
import assert from "node:assert/strict";
let checks=0;
function ck(a){assert.ok(a);checks++}
function S(f,a,b,n=700){let v=f(a)+f(b);for(let i=1;i<n;i++)v+=(i%2?4:2)*f(a+(b-a)*i/n);return v*(b-a)/(3*n)}
const m=1;
function coeff(B,w){return S(P=>{
 const p=P/Math.sqrt(B), E=Math.sqrt(4+p*p), diff=p*p/(E+2);
 return P*P*Math.exp(-B*diff)*S(u=>{
 const l=u/B,l2=l+w,F=l*(2*E+l),H=l2*(2*E+l2);
 return Math.exp(-u)*B*Math.sqrt(F*H/((4+F)*(4+H)));
 },0,42,400);
},0,22)}
const expected=2*Math.sqrt(Math.PI); // radial only: no 4pi angular factor
let prev=Infinity, coefficients=[];
for(const B of [8,16,32,64,128,256,512,1024]){
 const v=coeff(B,0);ck(Math.abs(v-expected)<prev);prev=Math.abs(v-expected);
 ck(coeff(B,1/(2*B))>v);ck(coeff(B,1/B)<2*v);coefficients.push([B,v])
}
ck(prev/expected<.004);
for(let W=1;W<=100;W++)for(let P=0;P<=500;P++){
 const w=W/1000,p=P/10,e=Math.hypot(p,m);const lhs=(e+w)**2-p*p;
 ck((lhs>=9)===(e>=(8-w*w)/(2*w)));
}
for(let j=8;j<=512;j++) {
 // Remove the canceling exp(-3 j log 2) by exact exponent algebra at alpha=3/2.
 let B=1.5*j*Math.LN2;
 ck(Math.abs((B**(-2.5)) /( (1.5*Math.LN2)**(-2.5)*j**(-2.5))-1)<1e-12);
}
console.log({checks,coefficients,expected});
