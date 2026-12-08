// Finite exact geometry and numerical Haar normalizer controls.
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero");if(d<0n){n=-n;d=-d;}let a=n<0n?-n:n,b=d;while(b)[a,b]=[b,a%b];this.n=n/a;this.d=d/a;}
 plus(b){return new Q(this.n*b.d+b.n*this.d,this.d*b.d)}
 neg(){return new Q(-this.n,this.d)}
 minus(b){return this.plus(b.neg())}
 times(b){return new Q(this.n*b.n,this.d*b.d)}
 le(b){return this.n*b.d<=b.n*this.d}
 eq(b){return this.n===b.n&&this.d===b.d}
 num(){return Number(this.n)/Number(this.d)}
}
const q=(n,d=1)=>new Q(n,d), z=q(0), one=q(1), two=q(2), four=q(4), six=q(6);
let exact=0, numeric=0, comparator=0;
function ok(c,kind){if(!c)throw Error("failed "+kind);if(kind==="exact")exact++;else if(kind==="numeric")numeric++;else comparator++;}
const dot=(x,y)=>x.reduce((s,u,i)=>s.plus(u.times(y[i])),z);
const add=(x,y)=>x.map((u,i)=>u.plus(y[i]));
const vec=(a,b,c,d)=>[a,b,c,d].map(x=>q(x));
function mul([a,b,c,d],[e,f,g,h]){
 return [a.times(e).minus(b.times(f)).minus(c.times(g)).minus(d.times(h)),
 a.times(f).plus(b.times(e)).plus(c.times(h)).minus(d.times(g)),
 a.times(g).minus(b.times(h)).plus(c.times(e)).plus(d.times(f)),
 a.times(h).plus(b.times(g)).minus(c.times(f)).plus(d.times(e))];
}
const conj=([a,b,c,d])=>[a,b.neg(),c.neg(),d.neg()];
const E=vec(1,0,0,0), H=u=>one.minus(u[0]);
function s3(t,ax,sign){
 const v=[q(1-t*t,1+t*t),z,z,z];v[ax]=q(sign*2*t,1+t*t);
 return v;
}
const modes=[E];
for(let n=1;n<=5;n++) for(let j=1;j<=3;j++)for(const s of [-1,1])modes.push(s3(n,j,s));
for(const u of modes)for(const v of modes)for(const w of modes){
 const a=mul(u,conj(w)), b=mul(v,conj(w));
 ok(dot(a,b).eq(dot(u,v)),"exact");
 ok(H(a).eq(one.minus(dot(u,w))),"exact");
 const k=one.minus(dot(u,v)),l=one.minus(dot(u,w));
 ok(H(mul(v,conj(w))).le(k.plus(l).times(two)),"exact");
}
for(let d=3;d<=11;d++)for(let s=0;s<30;s++)for(const U of modes){
 const as=[E];for(let j=1;j<6;j++){
   const ell=(s+2*j)%3-1, x=ell===0?E:
     [q(d*d-1,d*d+1),j%3===0?q(ell*2*d,d*d+1):z,
      j%3===1?q(ell*2*d,d*d+1):z,j%3===2?q(ell*2*d,d*d+1):z];
   as.push(x);
 }
 const S=as.reduce(add,vec(0,0,0,0));
 const K=q(2,d*d+1); // component price bound in frame q_1=1.
 ok(six.times(one.minus(K)).le(S[0]),"exact");
 ok(dot(S,S).le(q(36)),"exact");
 const sn=Math.sqrt(dot(S,S).num());
 const c=S.map(x=>x.num()/sn), D=1-U.reduce((acc,x,j)=>acc+x.num()*c[j],0);
 ok(1-c[0]<=K.num()+1e-12 && D<=2*H(U).num()+2*(1-c[0])+1e-12,"numeric");
}
// Probability-Haar normalizer, I(k)=2/pi integral exp[-k (1-cos(theta))] sin(theta)^2.
for(const k of [0,.03,.5,1,2,5,10,100,1000,10000]){
 const A=Math.min(Math.PI,20/Math.sqrt(Math.max(k,1))), N=10000;
 const ans=n=>{let sum=0;for(let j=0;j<=n;j++){const t=A*j/n;sum+=(j===0||j===n?1:j%2?4:2)*Math.exp(-k*(1-Math.cos(t)))*Math.sin(t)**2;}return sum*A/n/3*2/Math.PI};
 const r=ans(N),r2=ans(N/2);
 ok(Math.abs(r-r2)<1e-10,"numeric");
 ok(r*(1+k)**1.5>.69&&r*(1+k)**1.5<2,"numeric");
}
// Same cap and small total variation do not bound the full likelihood or full weighted response.
for(let k=2;k<=20;k++){
 const p=q(1,1n<<BigInt(2*k)),s=q(1,1n<<BigInt(k));
 ok(one.minus(s).le(one.minus(p)),"comparator");
 ok(p.le(s.times(s)),"comparator");
 // Rare-cell likelihood is s/p, growing without bound; its squared mass contribution s^2/p is one.
 ok(p.times(q(1n<<BigInt(k))).eq(s),"comparator");
 // With a second tail scaling, even the second likelihood moment diverges as TV tends to zero.
 const pt=p.times(p);
 ok(pt.times(q(1n<<BigInt(2*k))).eq(s.times(s)),"comparator");
}
console.log(JSON.stringify({quaternion_and_staple:exact,geometry_and_radial:numeric,rare_cell_controls:comparator}));
