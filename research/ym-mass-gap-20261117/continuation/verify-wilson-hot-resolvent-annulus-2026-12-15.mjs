// Verify the resolvent proof's scalar localization budgets with rational inequalities.
// This script does not compute a Wilson spectrum.
let tails=0,counter=0,windows=0,weights=0;
const assert=(x,m)=>{if(!x)throw Error(m)};
for(let d=1n;d<=16n;d++)for(let n=-10n*d;n<=10n*d;n++){
 if(n>d&&n<2n*d)continue;
 const x=2n*n-3n*d;
 assert(4n*(d*d+n*n)<=24n*x*x,'Poisson tail');tails++
}
for(let d=1n;d<=40n;d++)for(let n=d;n<=2n*d;n++){
 assert(d*d<=n*n&&n*n<=4n*d*d,'same Mark derivative shell');weights++
}
for(let b=1n;b<=60n;b++){
 let z= rational(1n, b*b*10000n), eta=rational(1n,100n*b);
 const r=ratdiv(z,ratmul(eta,eta));
 assert(r[0]===r[1],'scale pivot');windows++
}
for(let f=2n;f<=13n;f++) {
 // Unit broad response bound M=1 with a pure zero atom. The narrow
 // kernel centered at 3/2 accounts for no in-annulus mass.
 const k=rational(1n,BigInt(2**Number(f)));
 const Po=ratdiv(k,ratadd(rational(9n,4n),ratmul(k,k)));
 assert(2n*Po[0]*k[1]<=k[0]*Po[1],'zero rejection');counter++
}
function rational(a,b){return [a,b]}
function ratmul([a,b],[c,d]){return [a*c,b*d]}
function ratdiv([a,b],[c,d]){return [a*d,b*c]}
function ratadd([a,b],[c,d]){return [a*d+b*c,b*d]}
console.log(JSON.stringify({tails,weights,windows,counter}));
