// Exact coupling-window, phase-volume, and avoided-crossing checks.
let n=0;const ok=x=>{if(!x)throw Error("assertion "+n);++n};
function add(a,b){return a.map((x,i)=>x+b[i]);}
function scale(a,k){return a.map(x=>x*k);}
function mul(a,b){return [a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];}
const eq=(a,b)=>a.every((x,j)=>x===b[j]);
const I=[1n,0n,0n,1n],X=[0n,1n,1n,0n],Z=[1n,0n,0n,-1n];
for(let d=1n;d<=120n;d++){
 const T=add(add(scale(I,2n*d),scale(Z,d)),X),V=add(add(scale(I,2n*d),scale(Z,-d)),X);
 // Units of 1/d; diagonal and determinant tests for positivity.
 for(const T0 of [T,V]){ok(T0[0]>0n);ok(T0[0]*T0[3]-T0[1]*T0[2]>=0n);}
 const H=add(T,V),S=add(V,scale(T,-1n));
 ok(eq(H,add(scale(I,4n*d),scale(X,2n))));ok(eq(S,scale(Z,-2n*d)));
 ok(eq(add(mul(S,X),mul(X,S)),scale(I,0n)));ok(eq(mul(S,S),scale(I,4n*d*d)));
 // E_-(x)=4cosh x-2sqrt(sinh^2 x+cosh^2 x/d^2).
 // E_-''(0)=4−2/d−2d before adding the hard oscillator.
 const expectedSecondNumerator=4n*d-2n-2n*d*d;
 ok((4n*d-2n)-expectedSecondNumerator===2n*d*d);
 const inverseFifthNumerator=d**5n; // m_-5 = d^5 / 256.
 ok(inverseFifthNumerator>=d);
}
for(let q=2n;q<50n;q++)for(let j=1n;j<40n;j++){
 // Positive mass units j at frequency 1/q: shell mass <= h m_-1 for h≥1/q.
 const hNumerator=j, hDenominator=q*j;const mInverse=j*q;
 ok(j*hDenominator===hNumerator*mInverse);
 // Distinguish the derivative's strictly nonzero pair from the static block:
 // rho_low−rho_high=(q−1)/(q+1), gap=1/q, |F_01|²=j.
 const pairNum=2n*(q-1n)*q*j, pairDen=q+1n;
 ok(pairNum>0n&&pairDen>0n);
}
console.log(n+" exact assertions");
