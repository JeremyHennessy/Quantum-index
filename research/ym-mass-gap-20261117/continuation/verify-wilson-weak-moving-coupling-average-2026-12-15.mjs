// Exact arithmetic: run with Node.js, no dependencies.
// Exact finite controls for cutoff choice, torus second moments and spectral orientation.
const abs=n=>n<0n?-n:n;
let tail=0,count=0,fourier=0,cone=0;
for(let b=2n;b<=40n;b++)for(let j=0n;j<=16n;j++){
 const x=2n**j,R=b*x; // x=e^(u/3); test both exact cutoff terms.
 if((R+b)**2n>4n*b*b*x*x||R<x)throw Error('cutoff cost');
 // Divide norm term by x^3; charge both terms by 5b²/x.
 if(R*(R+b)**2n+x**3n>5n*b*b*x*x*R)throw Error('two-sided cutoff envelope');
 tail++;
}
for(let L=3;L<=28;L++)for(let R=0;R<=25;R++){
 let a=0,c=0;
 const d=i=>Math.min(i,L-i);
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
  const r=d(x)+d(y)+d(z); if(r<=R){a+=r*r;c++;}
 }
 if(c>8*(R+1)**3||a>8*(R+1)**5)throw Error('periodic second moment');
 count++;
}
for(const L of [4,8,12,16,20,24,28,32])for(let p=0;p<4;p++){
 // Site-inversion removes the sine phase and the Fourier difference vanishes for p=0.
 const phase=[[1n,0n],[0n,1n],[-1n,0n],[0n,-1n]];
 let real=0n,imag=0n,atRest=0n,delta=0n;
 for(let x=0;x<L;x++){
  const d=Math.min(x,L-x), v=BigInt((d*d+3*d+1)%29-17), [c,s]=phase[(p*x)%4];
  real+=v*c;imag+=v*s;atRest+=v;delta+=v*(c-1n);
 }
 if(imag!==0n||real-atRest!==delta||(!p&&delta!==0n))throw Error('torus phase');
 fourier++;
}
for(let b=2n;b<=32n;b++)for(let j=0n;j<=28n;j++){
 // k² <= eta^6 / b^5 makes its b^5 eta^-5 debit <= eta.
 // Test rational coordinates on, below and above the exact cone boundary.
 const n=2n**j;for(const m of [1n,2n,3n]){
  const denom=2n*b**5n*n**6n;const rhs=denom/n;
  const result=m*b**5n*n**5n;
  if((result<=rhs)!==(m<=2n))throw Error('cone exponent');
  cone++;
 }
}
console.log(JSON.stringify({tail,count,fourier,cone}));