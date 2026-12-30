
class R{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("0");if(d<0n){n=-n;d=-d}const gcd=(a,b)=>{a=a<0n?-a:a;while(b){[a,b]=[b,a%b]}return a||1n};let g=gcd(n,d);this.n=n/g;this.d=d/g}
 add(y){return new R(this.n*y.d+y.n*this.d,this.d*y.d)}sub(y){return this.add(new R(-y.n,y.d))}mul(y){return new R(this.n*y.n,this.d*y.d)}div(y){return new R(this.n*y.d,this.d*y.n)}le(y){return this.n*y.d<=y.n*this.d}eq(y){return this.n===y.n&&this.d===y.d}}
const one=new R(1),two=new R(2),four=new R(4);let checks=0;function ck(b){if(!b)throw Error("fail "+checks);checks++}
for(let a=75;a<=125;a++){if(a===100)continue;let rr=new R(a,100),s=rr.mul(rr).sub(one),k=rr.sub(one).div(two),B=one.add(k);
for(let b=0;b<=100;b++){let u=new R(b,100),A=one.add(k.mul(one.sub(u)));
for(let c=0;c<=10;c++){let x2=new R(c*c,7),omega=new R(7,5),sigma2=one.sub(u).div(two.mul(omega));
let Vq=omega.mul(omega).div(two).mul(sigma2.div(A).add(u.mul(x2).div(A.mul(A))));
let qs=omega.div(two.mul(one.add(rr))),Us=Vq.sub(qs),f=omega.mul(omega).div(two).mul(u).mul(x2.sub(one.div(two.mul(omega))));
let rhs=f.div(A.mul(A)).add(omega.mul(k).mul(u.mul(u)).div(four.mul(A.mul(A)).mul(B)));ck(Us.eq(rhs));
let abss=s.n<0n?new R(-s.n,s.d):s,err=new R(3).mul(abss).mul(omega).mul(u);
if(s.n>0n)ck(Us.le(f.add(err)));else ck(f.sub(err).le(Us));
}
}
}
console.log("PASS",checks,"exact oscillator weighted predictor/one-sided comparisons")
