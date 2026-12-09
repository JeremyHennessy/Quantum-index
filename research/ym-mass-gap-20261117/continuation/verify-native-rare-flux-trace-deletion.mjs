// Exact synthetic transfer checks; no sampling or continuum inference.
import assert from "node:assert/strict";
function gcd(a,b){a=a<0n?-a:a;while(b){const r=a%b;a=b;b=r;}return a||1n;}
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d>0n);const g=gcd(n,d);this.n=n/g;this.d=d/g;}
 add(y){return new Q(this.n*y.d+y.n*this.d,this.d*y.d);}
 sub(y){return this.add(new Q(-y.n,y.d));}
 mul(y){return new Q(this.n*y.n,this.d*y.d);}
 div(y){assert(y.n>0n);return new Q(this.n*y.d,this.d*y.n);}
 pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k));}
 le(y){return this.n*y.d<=y.n*this.d;}
 eq(y){return this.n===y.n&&this.d===y.d;}
}
const z=new Q(0), one=new Q(1), sum=x=>x.reduce((a,b)=>a.add(b),z), bigger=(a,b)=>a.le(b)?b:a;
const I=Array.from({length:16},(_,i)=>i);
let splitcase=0, timecase=0, bandcase=0;
for(let seed=0;seed<48;seed++){
 const h=2,N=12,M=N-2*h,d=N/2-2*h;
 const g=i=>i>>1;
 const a=I.map(i=>new Q(i===0?8:1+((i+1)*(seed+2)+i*i)%8,8));
 const Z=sum(a.map(x=>x.pow(N)));
 const P=I.map(i=>I.map(j=>g(i)!==g(j)?z:new Q(((i+3)*(j+3)+seed*(i+j+1))%19-9,8)));
 const mean=sum(I.map(i=>a[i].pow(N-h).mul(P[i][i]))).div(Z);
 const X=I.map(i=>I.map(j=>i===j?P[i][j].sub(mean.mul(a[i].pow(h))):P[i][j]));
 const X2=I.map(i=>I.map(j=>sum(I.map(k=>X[i][k].mul(X[k][j])))));
 const meanBlock=S=>sum(S.map(i=>a[i].pow(N-h).mul(X[i][i]))).div(Z);
 const charge=S=>sum(S.flatMap(i=>S.map(j=>a[i].mul(a[j]).pow(d).mul(X2[i][j].pow(2))))).div(Z);
 const kt=(S,t)=>sum(S.flatMap(i=>S.map(j=>a[i].pow(M-t).mul(a[j].pow(t)).mul(X[i][j].pow(2))))).div(Z);
 const bw=(S,test)=>sum(S.flatMap(i=>S.filter(j=>a[j].le(a[i])&&!a[j].eq(a[i])&&test(a[i].div(a[j]))).map(j=>a[i].pow(M).mul(X[i][j].pow(2))))).div(Z);
 for(const mask of [1,42,129,254]){
   const E=I.filter(i=>mask&(1<<g(i))), F=I.filter(i=>!(mask&(1<<g(i))));
   const p=sum(E.map(i=>a[i].pow(N))).div(Z), w=one.sub(p);
   const Qe=charge(E), Qf=charge(F), sd=p.mul(Qe).div(w.pow(2)), alt=p.pow(2).mul(Qf).div(w);
   const ue=meanBlock(E), uf=meanBlock(F);
   assert(ue.add(uf).eq(z));
   for(let t=0;t<=M;t++){
     const ke=kt(E,t),kf=kt(F,t),full=kt(I,t);
     assert(ke.add(kf).eq(full));assert(ke.le(kt(E,0)));assert(ke.pow(2).le(p.mul(Qe)));
     assert(ue.pow(2).le(p.mul(ke)));
     const keptConnected=kf.div(w).sub(uf.div(w).pow(2));
     assert(z.le(keptConnected));assert(z.le(full.sub(w.mul(keptConnected))));
     assert(full.sub(w.mul(keptConnected)).pow(2).le(sd));
     assert(full.sub(keptConnected).pow(2).le(bigger(sd,alt)));
     timecase++;
   }
   for(const cutoff of [new Q(9,8),new Q(2),new Q(8)]){
     const band=q=>q.le(cutoff), we=bw(E,band),wf=bw(F,band);
     assert(we.add(wf).eq(bw(I,band)));assert(we.pow(2).le(p.mul(Qe)));
     assert(bw(I,band).sub(wf.div(w)).pow(2).le(bigger(p.mul(Qe),alt)));
     bandcase++;
   }
   splitcase++;
 }
}
console.log("Exact rare-sector partitions: "+splitcase+"; sealed-clock positions: "+timecase+"; positive bands: "+bandcase+".");
