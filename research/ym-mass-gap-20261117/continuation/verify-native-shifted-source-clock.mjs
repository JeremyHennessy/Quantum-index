// Integer clocks, exact shift convexity, physical derivative and odd-clock envelope. Run with node.
"use strict";
const ok=(x,m)=>{if(!x)throw Error(m)};
let clocks=0,odd=0,convex=0,endpoint=0,derivative=0,nonuniform=0;
for(let L=9;L<=29;L++)for(let h=8;h<=112;h++){
 const N=L*h,g=Math.floor(h/4),l=h-2*g,c0=-Math.floor(N/4),k=Math.floor(N/2);
 for(const j of [0,1]){
  const short=2*g-j, e2=N-2*h+j+2*g;
  const a=k-2*h+j+2*g, b=N-k-2*h+j+2*g;
  ok(short>0&&e2>0&&a>0&&b>0,"nonoverlapping physical packets");
  ok(2*l+short+e2===N&&4*l+2*short+a+b===N,"whole and original Wilson clock");clocks+=2;
  ok(2*l+short+a===k&&a+b===N-4*h+2*j+4*g&&b-a===N%2,"actual cluster placement at floor(N/2)");clocks++;
  const starts=[c0,c0+h-j,c0+k,c0+k+h-j];
  ok(starts[0]>-N/2&&starts[3]+h<N/2&&starts.slice(1).every((x,i)=>x-starts[i]>2*h/3),"common separated compact support away from wrap");clocks++;
  if(N%2){for(const [x,y] of [[1n,2n],[2n,5n],[7n,4n],[9n,9n]]){
   // Choose eigenvalues which are squares, so the half-integer powers are exact.
   const lhs=2n*x**BigInt(2*a+1)*y**BigInt(2*a+1),rhs=x**BigInt(2*a)*y**BigInt(2*b)+x**BigInt(2*b)*y**BigInt(2*a);
   ok(lhs<=rhs,"odd-clock symmetrized positive trace inequality");odd++;
  }}
 }
}
for(let h=8;h<=165;h++)for(let M=4;M<=12;M++)for(let t=2;t<=6;t++){
 const N=h*M,g=Math.floor(h/4),q=BigInt(t);
 // u=1/q. Multiply every source weight by q^(N-2h+g), common across shifts.
 const C=r=>q**BigInt(N-2*h+g+r)+q**BigInt(g-r);
 const d=C(1)-C(0);
 ok(d>=0n&&BigInt(g)*d<=C(g)-C(0),"exact shorter arc nonnegative shift and fixed guard secant");convex++;
 for(let r=1;r<g;r++){
  ok(C(r+1)-2n*C(r)+C(r-1)>=0n,"exact positive Bose/Bohr clock convexity");convex++;
 }
 const high=(n,q)=>1n+q**BigInt(n);
 ok(high(h,q)>q**BigInt(h)&&C(g)>=C(0),"preserved positive spectral total");endpoint++;
}
// Smooth moving-test checks, independent of the transfer identities.
for(const t of [-.1875,-.125,-.03125,.0625,.125,.1875]){
 const f=x=>Math.abs(x)<.25?Math.exp(-1/(1-16*x*x)):0;
 const df=x=>f(x)*(-32*x)/(1-16*x*x)**2;
 for(let k=10;k<=18;k++){
  const a=2**(-k), actual=(f(t+a)-f(t))/a;
  ok(Math.abs(actual-df(t))<16*a,"first variation of shifted smooth profile on fixed compact set");derivative++;
 }
}
// This family is a negative control about ordering, not a Wilson model.
for(let p=2;p<=50;p++){
 const log4=(a,p)=>a>=1/p**2?p/a:0;
 ok(log4(1/p**3,p)===0&&log4(1/p,p)/p===p,"mesh-first is strictly weaker than diagonal control");nonuniform++;
}
console.log(JSON.stringify({clocks,odd,convex,endpoint,derivative,nonuniform}));
