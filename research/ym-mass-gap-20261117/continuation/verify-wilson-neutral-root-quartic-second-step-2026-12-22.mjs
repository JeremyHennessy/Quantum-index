import assert from 'node:assert/strict';
let count=0;
const ok=(x)=>{assert.ok(x);count++};
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const R=(n,d=1n)=>{if(d===0n)throw Error('zero');if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]};
const plus=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>plus(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]), div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),sum=x=>x.reduce(plus,R(0n)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const ss=[-1n,1n];
const d=(D,s)=>4n*(2n*s*D+s*s);
const amp=(D,s,y)=>R(D*(D+s)-y,D*(D+s));
function coeff(D,y){
 const e2=neg(sum(ss.map(s=>div(amp(D,s,y),R(d(D,s))))));
 const m=sum(ss.map(s=>div(amp(D,s,y),R(d(D,s)**2n))));
 const path=sum(ss.map(s=>div(mul(amp(D,s,y),amp(D+s,s,y)),R(d(D,s)**2n*d(D,2n*s)))));
 return [e2,neg(plus(path,mul(e2,m)))];
}
// Formal short-chain eigenvector recurrence in a nonsymmetric basis:
// outward matrix elements 1 and inward their exact squared amplitudes.
// Remove absent basis points before recurrence to test actual lowest allowed steps.
function solve(D,l){
 const y=l*(l+1n), eps=[R(0n)], wave=[new Map([[0n,R(1n)]])];
 const allowed=r=>D+r-1n>=l;
 function hop(to,from){return (to<0n?-to:to)>(from<0n?-from:from)?R(1n):amp(D+to,from-to,y)}
 const at=(p,r)=>p<0?R(0n):wave[p].get(r)??R(0n);
 for(let k=1;k<=4;k++){
  eps.push(sum(ss.filter(allowed).map(r=>mul(hop(0n,r),at(k-1,r)))));
  const round=new Map;
  for(let r=-BigInt(k);r<=BigInt(k);r++){
   if(r===0n||!allowed(r))continue;
   const dyn=sum(ss.map(s=>r+s).filter(allowed).map(h=>mul(hop(r,h),at(k-1,h))));
   const rhs=sum(eps.slice(1,k+1).map((e,i)=>mul(e,at(k-i-1,r))));
   round.set(r,div(sub(rhs,dyn),R(d(D,r))));
  }
  wave.push(round);
 }
 return [eps[2],eps[4]];
}
function y2(D){
 return R(9n*(68n*D**4n+23n*D**2n-55n),128n*(D**2n-1n)**3n*(D**2n-4n)*(4n*D**2n-1n)**3n);
}
for(let D=6n;D<=96n;D++){
 const qs=[0n,1n,2n].map(l=>solve(D,l)[1]);
 const q=div(plus(sub(qs[2],mul(R(3n),qs[1])),mul(R(2n),qs[0])),R(24n));ok(eq(q,y2(D)));ok(q[0]>0n);
 const y=ss.map(s=>div(R(1n),R(D*(D+s)*d(D,s))));
 ok(eq(sum(y),R(-3n,2n*(D**2n-1n)*(4n*D**2n-1n))));
 for(let l=0n;l<D;l++){
  const y=l*(l+1n),a=coeff(D,y),b=solve(D,l);
  ok(eq(a[0],b[0]));ok(eq(a[1],b[1]));
 }
}
for(const L of [6,8,10]){
 const root=[0,0,0], axis=[[1,0,0],[0,1,0],[0,0,1]],key=x=>x.join(','), add=(x,y)=>x.map((v,i)=>(v+y[i]+L)%L),ek=(x,y)=>[key(x),key(y)].sort().join('%');
 const legs=[[1,0,0],[0,1,0],[-1,0,0],[0,-1,0]].map(v=>ek(root,add(root,v)));
 const all=[],inc=new Map();
 for(let x=0;x<L;x++) for(let y=0;y<L;y++)for(let z=0;z<L;z++)
 for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
  const p=[x,y,z],q=add(p,axis[a]),v=add(p,axis[b]),u=add(q,axis[b]),es=[ek(p,q),ek(q,u),ek(u,v),ek(v,p)],hits=legs.map((e,i)=>es.includes(e)?i:-1).filter(i=>i>=0);
  const ix=all.length;all.push({es,hits});
  for(const e of es){if(!inc.has(e))inc.set(e,[]);inc.get(e).push(ix)}
 }
 let three=0, singles=[];
 all.forEach((f,i)=>{
  if(f.hits.length===2)singles.push(f.hits.join(''));
  for(const j of new Set(f.es.flatMap(e=>inc.get(e)).filter(j=>j>i))){
   const h=all[j], union=[...new Set([...f.hits,...h.hits])],shared=f.hits.filter(k=>h.hits.includes(k));
   ok(union.length<=3);ok(shared.length<=1);
   if(union.length===3){
    three++;ok(shared.length===1);
    ok(['01','23'].includes(f.hits.join(''))!==['01','23'].includes(h.hits.join('')));
   }
  }
 });
 ok(three===4);ok(singles.sort().join(',')==='01,03,12,23');
}
console.log(count+' exact finite Wilson-face geometry and rational-recursion assertions passed');
