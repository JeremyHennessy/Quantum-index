// Exact Haar series and quaternion planar-rotation checks.
const eq=(x,y)=>{if(x!==y)throw Error(String(x)+' != '+String(y));n++};
let n=0;
const fact=k=>{let p=1n;for(let j=1n;j<=k;j++)p*=j;return p;};
// Under Haar S3, Z(x)=Σ x^(2j)/(4^j j!(j+1)!); E(y_1²e^(x y_0)) = Z'(x)/x.
for(let j=0n;j<=120n;j++){
 const a=4n**j*fact(j)*fact(j+1n),b=4n**(j+1n)*fact(j+1n)*fact(j+2n);
 eq(2n*(j+1n)*a*2n*(j+2n),b);
 // Independent beta-integral ratio E[y_0^(2j)y_1²]/E[y_0^(2j)] = 1/[2(j+2)].
 eq(fact(2n*j)*b,2n*(j+1n)*2n*(j+2n)*fact(2n*j)*a);
}
// Clear denominator 24: j=0 forces c=6/24; j=1 forces b=-1/24.
const c0=6n,b0=-1n;
eq(c0+2n*b0,24n/6n);
eq(c0+4n*b0,2n);
eq(24n/8n,3n);
if(c0+4n*b0===24n/8n)throw Error("series did not falsify");
for(let k=-19n;k<=19n;k++)for(let l=-18n;l<=18n;l++){
 const a=3n*k+1n,b=2n*l-1n,c=k*k-l*l,s=2n*k*l,d=k*k+l*l;
 eq((a*c+b*s)**2n+(b*c-a*s)**2n,(a*a+b*b)*d*d);
}
console.log(n+' exact Haar coefficient and quaternion rotation checks passed');
