// Rational spectral-clock and finite moment fixtures; not interacting ensembles.
class F{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(d===0n)throw Error("zero denom");if(d<0n){n=-n;d=-d}let a=n<0n?-n:n,b=d;while(b){const t=a%b;a=b;b=t}this.n=n/a;this.d=d/a}
 add(b){return new F(this.n*b.d+b.n*this.d,this.d*b.d)}
 sub(b){return new F(this.n*b.d-b.n*this.d,this.d*b.d)}
 mul(b){return new F(this.n*b.n,this.d*b.d)}
 div(b){return new F(this.n*b.d,this.d*b.n)}
 pow(e){return e<0?new F(this.d**BigInt(-e),this.n**BigInt(-e)):new F(this.n**BigInt(e),this.d**BigInt(e))}
 eq(b){return this.n===b.n&&this.d===b.d}
 cmp(b){return this.n*b.d-b.n*this.d}
}
const zero=new F(0),one=new F(1),two=new F(2),ef=(x,y)=>{if(!x.eq(y))throw Error("exact mismatch")};let allocations=0,derivatives=0,cycles=0,rare=0;
for(const base of [[new F(1),new F(2,3),new F(1,7)],[new F(7,8),new F(4,5),new F(1,3),new F(1,31)]]){
 const ids=base.map((_,i)=>i);
 for(let h=1;h<=9;h++)for(let r=1;r<=4;r++){
  const d0=2,l=1,d=l+d0+r,N=4*Math.max(d,h+r)+4;
  for(let j=0;j<=h;j++){
   const g=h-j;
   if(N/4<g+r||N/2-r-g-d0<0)throw Error("unavailable clearance");
   for(const i of ids)for(const k of ids){
    const b=base[i],c=base[k],w=b.pow(h).add(c.pow(h));
    const ft=b.pow(j).mul(c.pow(h-j)).div(w),f1=b.pow(h).div(w);
    const left=ft.mul(b.pow(N/2-d0-r)).mul(c.pow(r));
    const right=f1.mul(b.pow(N/2-d0-r-g)).mul(c.pow(r+g));
    ef(left,right);allocations++;
   }
  }
 }
 for(let h=1;h<=7;h++){
  const mu=base.map(l=>l.pow(h)),fs=(j,i,k)=>base[i].pow(j).mul(base[k].pow(h-j)).div(mu[i].add(mu[k]));
  const V=(i,k)=>new F((i+1)*(k+1)-(i+k)%3,13);
  for(const i of ids)for(const j of ids)for(const k of ids)for(const l of ids){
   const out=mu[i].add(mu[j]),q=mu[k].sub(mu[l]).div(mu[k].add(mu[l]));
   let xl=zero,yr=zero,der=zero;
   for(let n=0;n<=h;n++){
    const w=n===0||n===h?new F(1,2):one;
    if(j===l)xl=xl.add(w.mul(base[i].pow(n)).mul(V(i,k)).mul(base[k].pow(h-n)));
    if(i===k)yr=yr.add(w.mul(base[l].pow(n)).mul(V(l,j)).mul(base[j].pow(h-n)));
    const a=(j===l?V(i,k):zero).sub(i===k?V(l,j):zero);
    der=der.add(two.mul(w).mul(fs(n,i,j)).mul(a).mul(fs(h-n,k,l)));
   }
   ef(der,one.sub(q).mul(xl).sub(one.add(q).mul(yr)).div(out));derivatives++;
  }
 }
 for(let seed=1;seed<=40;seed++){
  const B=ids.map(i=>ids.map(k=>new F(((i+1)*(k+1)+seed)%7-3,seed%5+2)));
  const C=ids.map(i=>ids.map(j=>ids.reduce((s,k)=>s.add(B[i][k].mul(B[j][k])),zero)));
  for(let p=0;p<=8;p++){
   let actual=zero,upper=zero,diff=zero;
   const H=base.map(x=>x.pow(p));
   for(const i of ids)for(const j of ids){
    const c=C[i][j].pow(2);actual=actual.add(c.mul(H[i]).mul(H[j]));
    upper=upper.add(c.mul(H[i].pow(2)));
    diff=diff.add(c.mul(H[i].sub(H[j]).pow(2)).div(two));
   }
   ef(upper.sub(actual),diff);if(diff.cmp(zero)<0n)throw Error("positive cycle");cycles++;
  }
 }
}
for(const h of [1,3,10,34,80,100])for(const r of [1,3,5,12])for(const m of [1,5,20])for(const L of [0.01,.1,1,3,20,100,700]){
 const N=4*(h+r)+4*m;let s=0;
 for(let j=0;j<=h;j++)s+=(j===0||j===h?.5:1)*Math.exp(-L*(r+j)/N);
 const upper=Math.exp(-L*r/N)*(.5+Math.min(h,N/L));
 if(s>upper+1e-11)throw Error("guard-shift rare sum");rare++;
}
console.log(JSON.stringify({allocations,arbitrary_direction_derivatives:derivatives,cycles,rare}));
