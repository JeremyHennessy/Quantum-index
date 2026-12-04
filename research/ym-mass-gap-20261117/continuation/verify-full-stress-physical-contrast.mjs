import assert from 'node:assert/strict';
let count=0;
const check=x=>{assert.ok(x);count++};
for(let s=0n;s<=20n;s++)for(let r=0n;r<=50n;r++){
 // Radial bound r^4/(s+r²)^2 <= 1; an elementary domination suffices.
 const E2=s+r*r;
 check(r**4n <= E2**2n);
 // If s>0, the scalar estimate obtained from the stronger tensor envelope.
 if(s>0n) check(s*s <= E2*E2);
}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function mul([a,b],[c,d]){let x=a*c,y=b*d,g=gcd(x,y);return [x/g,y/g]}
function eq(u,v){check(u[0]*v[1]===v[0]*u[1])}
// A(p,q)=∫sin(theta)^p cos(theta)^q dtheta / pi on [0,pi/2].
// A(0,0)=1/2, A(0,2)=1/4, A(0,4)=3/16; use integration by parts.
const A04=[3n,16n], A24=mul([1n,6n],A04), A42=mul([1n,6n],A04);
eq(A24,[1n,32n]);eq(A42,[1n,32n]); // t²/(1+t²)^4 and t⁴/(1+t²)^4
eq(mul([2n,1n],A24),[1n,16n]); // factor 4 pi / 2, hence pi²/16
for(let u=-10n;u<=10n;u++)for(let v=-10n;v<=10n;v++){
 // Antipodal cancellation of the linear term in the norm square.
 const f=(a,b)=>a*a+b*b;
 const t=3n,w=-2n;
 check(f(t+u,w+v)+f(t-u,w-v)-2n*f(t,w)===2n*f(u,v));
}
// A split at 2/R evaluates ∫_0^eps min(4,R²r²)/r² dr.
for(let R=1n;R<=64n;R++)for(let e=1n;e<=64n;e++){
 const den=64n, q=R*e;
 if(q<=2n*den){ check(R*R*e<=2n*R*den); }
 else {
  // Integral 4R−4/eps, positive, and ≤4 times both R and R² eps.
  const val=4n*R*e-4n*den;
  check(val>=0n);check(val<=4n*R*e);check(val*den<=4n*R*R*e*e);
 }
}
console.log(count+" exact radial, angular and shell-prefactor assertions passed.");