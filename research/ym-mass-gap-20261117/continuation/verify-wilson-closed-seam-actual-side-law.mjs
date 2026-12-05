// Checks the strict rational exponent margin and a noncommuting private-face factorization.
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const I=[1,0,0,0], prod=(...x)=>x.reduce(mul,I);
const q=[I,...[1,2,3].map(i=>I.map((_,j)=>Number(i===j)))].flatMap(x=>[x,x.map(f=>-f)]);
let cases=0, seed=41;
for(let i=0;i<10000;i++){
 const [a,b,c,d,e,f,g]=Array.from({length:7},()=>q[(seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>29]);
 // Adjacent oriented squares share b and b^-1.
 const left=prod(a,b,c,d), right=prod(e,f,g,inv(b));
 const rooted=prod(a,right,inv(a),left), outer=prod(a,e,f,g,c,d);
 if(rooted.some((x,j)=>x!==outer[j])) throw Error("shared-edge cancellation");
 cases++;
}
// Denominator 1200: cap-tail exponent is 13/1200, free-energy cost 9/1200,
// and the compact kernel ceiling scales in the exponential at 3/1200.
if(1200/48-4*(1200/400)!==13 || 3*(1200/400)!==9 || 13<=9) throw Error("strict exponent test");
console.log(JSON.stringify({exactQuaternionFaceGlueChecks:cases,tailExponent:"13/1200",normalizationExponent:"9/1200"}));
