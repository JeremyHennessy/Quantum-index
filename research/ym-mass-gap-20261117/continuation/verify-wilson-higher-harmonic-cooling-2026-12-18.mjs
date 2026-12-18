// Exact partial fractions and cancellation checks. Run with Node.
let cnum=0;const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
class Q {
 constructor(a,b=1n){if(b<0n){a=-a;b=-b}const d=gcd(a,b);this.a=a/d;this.b=b/d}
 add(t){return new Q(this.a*t.b+t.a*this.b,this.b*t.b)}
 mul(t){return new Q(this.a*t.a,this.b*t.b)}
}
const Z=new Q(0n);
function ck(a,b){if(a.a!==b.a||a.b!==b.b)throw Error('rational mismatch');cnum++}
for(let m=3n;m<=12n;m++){
 const c=[];
 for(let l=1n;l<=m;l++){let d=1n;for(let r=1n;r<=m;r++)if(r!==l)d*=r*r-l*l;c.push(new Q((-l*l)**(m-3n),d))}
 for(let p=0n;p<=1n;p++){let s=Z;for(let l=1n;l<=m;l++)s=s.add(c[Number(l-1n)].mul(new Q(l**(2n*p))));ck(s,Z)}
 for(let z=0n;z<=180n;z++){let d=1n,s=Z;for(let l=1n;l<=m;l++){d*=z+l*l;s=s.add(c[Number(l-1n)].mul(new Q(1n,z+l*l)))}ck(s,new Q(z**(m-3n),d))}
 for(let k=2n;k<=90n;k++){let n=0n;for(let i=1n;i<k;i++)n++;ck(new Q(2n+n),new Q(k+1n))}
}
console.log(cnum+' exact identities');