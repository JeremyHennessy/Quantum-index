// Run with Node: node verify-paper-i-wilson-square-root-obstruction.mjs
// Integer/interval checks only; no simulated thermal law or SU(6) quadrature.
const check = (p,why)=>{if(!p)throw Error(why);};
const add = ([a,b],[c,d])=>[a+c,b+d];
const mul = ([a,b],[c,d])=>[a*c-b*d,a*d+b*c+b*d];  // z^2=z-1, z=e^(i pi/3)
const scale = ([a,b],c)=>[c*a,c*b];
const omega=Array.from({length:6}).reduce((A,_)=>(A.push(mul(A.at(-1),[0n,1n])),A),[[1n,0n]]);
check(omega[6][0]===1n&&omega[6][1]===0n,"primitive sixth root relation");
const weights=[1296n,216n,6n,1n,6n,216n], Z=1741n;
const desired=[1741n,1505n,1075n,875n,1075n,1505n];
let fourier=0;
for(let j=0;j<6;j++){
 const [a,b]=weights.reduce((s,w,k)=>add(s,scale(omega[(j*k)%6],w)),[0n,0n]);
 check(a===desired[j]&&b===0n,"exact DFT");
 fourier++;
}
let shifted=0;
for(let j=0;j<6;j++){
 const [a,b]=mul([desired[3],0n],omega[(3*j)%6]);
 check(b===0n&&a===(j%2?-875n:875n),"real order-two alternating shift");
 shifted++;
}
// Rational outward brackets of sqrt with denominator 100.
const lows=[4172n,3879n,3278n,2958n], highs=[4173n,3880n,3279n,2959n];
for(let i=0;i<4;i++)check(lows[i]**2n<10000n*desired[i]&&highs[i]**2n>10000n*desired[i],"outward radicals");
function coeff(j,n){
 const [a,b]=omega[(j*n)%6];
 return (n===3?1n:2n)*(2n*a+b)/2n;
}
const negative=[];
for(let mask=0;mask<8;mask++){
 const s=[1n,...[0,1,2].map(i=>mask&(1<<i)?-1n:1n)];
 const upper=j=>highs[0]+[1,2,3].reduce((u,k)=>{
   const c=s[k]*coeff(j,k);
   return u+c*(c<0n?lows[k]:highs[k]);
 },0n);
 const certified=[0,1,2,3,4,5].find(j=>upper(j)<0n);
 check(certified!==undefined,"probability square root sign escaped");
 negative.push([mask,certified,String(upper(certified))]);
}
const golden=highs[0]-lows[1]-lows[2]+highs[3];
check(golden===-25n,"principal upper numerator -1/4");
check(42n*42n>Z && 1100n>4n*6n*42n,"principal mass strictly below -1/1100");
let interpolation=0;
for (let t=0;t<6;t++)for(let j=0;j<6;j++){
 const [a,b]=Array.from({length:6},(_,k)=>omega[((j-t+6)*k)%6]).reduce(add,[0n,0n]);
 check(a===(j===t?6n:0n)&&b===0n,"central interpolation polynomial");
 interpolation++;
}
console.log(JSON.stringify({fourier,shifted,sign_patterns:negative.length,interpolation,principal_numerator_bound:golden.toString()+"/100",negative}));
