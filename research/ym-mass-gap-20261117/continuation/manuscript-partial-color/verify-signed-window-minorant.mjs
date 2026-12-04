// Node 18+. Exact arithmetic checks for odd-period signed minorants.
function check(x,m){if(!x)throw Error(m);}
function cycmul(a,b){ // circulant coefficient products
 return a.map((_,i)=>a.reduce((s,x,j)=>s+x*b[(i-j+a.length)%a.length],0n));
}
function trpow(a,p){
 let v=a.map((_,i)=>i===0?1n:0n);
 for(let n=0;n<p;n++)v=cycmul(v,a);
 return BigInt(a.length)*v[0];
}
let odd=0,smooth=0;
for(let p=3;p<=25;p+=2)for(let m=p+2;m<=p+12;m+=2){
 // d=2−1/m², since 2−2cos(pi/m)>=4/m², so d>2cos(pi/m).
 let D=BigInt(m*m),a=Array(m).fill(0n);a[0]=2n*D-1n;a[1]=a[m-1]=D;
 let k=a.map((x,i)=>i===0?x:-x);
 check(trpow(a,p)===trpow(k,p),"odd trace equality");
 let signedAbs=trpow(k,p)+2n*(2n*D-a[0])**BigInt(p);
 check(signedAbs>trpow(a,p),"odd Schatten failure");odd++;
}
const scale=100000n, a=[175000n,scale,0n,0n,scale],k=a.map((v,i)=>i===0?v:-v);
const signed=trpow(k,3)+2n*(2n*scale-a[0])**3n;
for(let e=1n;e<=10n;e++){
 let plus=a.map(v=>v+e);
 check(signed>trpow(plus,3),"strictly positive envelope failure");
 smooth++;
}
// A=diag(1,2^-s repeated 2^(3s)) at ell=1 => Z3=2;
// C3^6=(1+2^s)(1+2^-s)/4.
let thermal=0;
for(let s=1n;s<=64n;s++){
 const u=2n**s;check((u+1n)**2n>4n*u,"strict period inflation");thermal++;
}
console.log(`${odd} odd-cycle cases, ${smooth} positive-envelope cases, ${thermal} period checks passed`);
