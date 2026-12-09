// Exact finite tests for the original-period eight-flux mean bound.
// No Wilson sampling, literature-priority test, or continuum inference.
import assert from "node:assert/strict";

function gcd(a,b){ if(a<0n)a=-a; while(b){let r=a%b;a=b;b=r;}return a||1n; }
class Q{
  constructor(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d>0n);const g=gcd(n,d);this.n=n/g;this.d=d/g;}
  add(b){return new Q(this.n*b.d+b.n*this.d,this.d*b.d);}
  neg(){return new Q(-this.n,this.d);}
  sub(b){return this.add(b.neg());}
  mul(b){return new Q(this.n*b.n,this.d*b.d);}
  div(b){assert(b.n>0n);return new Q(this.n*b.d,this.d*b.n);}
  pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k));}
  eq(b){return this.n===b.n&&this.d===b.d;}
  le(b){return this.n*b.d<=b.n*this.d;}
}
const z=new Q(0), sum=a=>a.reduce((x,y)=>x.add(y),z);
const bit=(x,g)=>[1,2,4].reduce((s,j)=>s^Number(Boolean(x&g&j)),0);
function verify(seed){
 const groups=8, n=16, h=2,N=12, M=N-2*h;
 const ix=Array.from({length:n},(_,i)=>i);
 const gix=Array.from({length:groups},(_,j)=>j);
 const group=i=>i>>1;
 // Exact degeneracies and nearly weightless classes are allowed.
 const lam=ix.map(i=>new Q(i===0?8:1+((i+seed*3)*(i+1)+seed)%8,8));
 const weight=lam.map(x=>x.pow(N));
 const Z=sum(weight);
 const pi=gix.map(c=>sum(ix.filter(i=>group(i)===c).map(i=>weight[i])).div(Z));
 const P=ix.map(i=>ix.map(j=>group(i)!==group(j)?z:new Q(((i+3)*(j+3)+seed*(i+j+1))%13-6,8)));
 const sourceMean=sum(ix.map(i=>lam[i].pow(N-h).mul(P[i][i]))).div(Z);
 const X=ix.map(i=>ix.map(j=>i!==j?P[i][j]:P[i][i].sub(sourceMean.mul(lam[i].pow(h)))));
 const b=gix.map(c=>sum(ix.filter(i=>group(i)===c).map(i=>lam[i].pow(N-h).mul(X[i][i]))).div(Z));
 assert(sum(b).eq(z));
 const mu=b.map((x,i)=>x.div(pi[i]));
 const u=gix.map(g=>sum(b.map((v,i)=>bit(i,g)?v.neg():v)));
 assert(u[0].eq(z));
 const F=sum(u.map(v=>v.pow(2)));
 assert(F.eq(new Q(groups).mul(sum(b.map(v=>v.pow(2))))));
 const V=sum(pi.map((p,i)=>p.mul(mu[i].pow(2))));
 const Ms=sum(pi.map((p,i)=>p.mul(mu[i].pow(4))));
 const X2=ix.map(i=>ix.map(j=>sum(ix.map(k=>X[i][k].mul(X[k][j])))));
 const C4=sum(ix.flatMap(i=>ix.map(j=>
      lam[i].mul(lam[j]).pow(N/2-2*h).mul(X2[i][j].pow(2))))).div(Z);
 assert(Ms.le(C4));assert(V.pow(3).le(F.mul(C4)));
 for(let t=0;t<=M;t++){
   const terms=ix.flatMap(i=>ix.map(j=>({i,j,w:lam[i].pow(M-t).mul(lam[j].pow(t)).mul(X[i][j].pow(2))})));
   const all=sum(terms.map(x=>x.w)).div(Z);
   const conditional=gix.map(c=>sum(terms.filter(x=>group(x.i)===c).map(x=>x.w)).div(Z)
                         .sub(pi[c].mul(mu[c].pow(2))));
   assert(sum(conditional).add(V).eq(all));
   assert(conditional.every(v=>z.le(v)));
 }
}
for(let seed=0;seed<192;seed++)verify(seed);
console.log("192 exact eight-flux sources; 1728 exact original-period gap decompositions.");
