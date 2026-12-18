// Exact arithmetic for the adjacent-plaquette response; units a=1.
import assert from 'node:assert/strict';
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function Q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;} const g=gcd(a,b);return [a/g,b/g];}
const A=([a,b],[c,d])=>Q(a*d+b*c,b*d), M=([a,b],[c,d])=>Q(a*c,b*d), R=([a,b])=>Q(b,a), N=([a,b])=>Q(-a,b), S=(...x)=>x.reduce(A,Q(0)), P=(...x)=>x.reduce(M,Q(1)), sq=x=>M(x,x);
const d=Q(12),h=Q(1,16);
let checks=0;
function eq(a,b){assert.deepEqual(a,b);checks++;}
for(const spec of [[[18,1,64],[26,3,64]],[[24,1,16]]]){
 const terms=spec.map(([k,n,j])=>[Q(k),Q(n,j)]), I=S(...terms.map(([D,w])=>M(w,R(D))));
 const poles=terms.map(([D,w])=>[D,M(w,sq(A(R(d),R(A(d,N(D))))))]);
 const c1=S(P(Q(4),I,R(d)),P(Q(-2),h,R(sq(d))),...poles.map(([,w])=>N(w)));
 const c2=S(...terms.map(([D,w])=>M(w,R(A(D,N(d))))),N(M(h,R(d))));
 const partial=z=>S(M(c1,R(A(z,d))),M(c2,R(sq(A(z,d)))),...poles.map(([D,w])=>M(w,R(A(z,D)))));
 for(let k=-50;k<=50;k++)for(let j=1;j<=17;j++){
   const z=Q(k,j);if(z[0]===0n||[d,...terms.map(t=>t[0])].some(D=>A(z,D)[0]===0n))continue;
   const F=S(M(h,R(z)),...terms.map(([D,w])=>M(w,R(A(z,D)))));
   const direct=S(P(Q(4),I,R(d),R(A(z,d))),M(F,sq(A(R(d),R(A(z,d))))),P(Q(-4),h,R(sq(d)),R(z)));
   eq(direct,partial(z));
 }
 const main=S(M(c1,R(d)),M(c2,R(sq(d))));
 if(spec.length===2){
   eq(partial(Q(0)),Q(1,269568));
   eq(poles[0][1],Q(1,9216));eq(poles[1][1],Q(1,150528));
   assert(main[0]<0n);checks++;
 }else {eq(c1,Q(0));eq(c2,Q(0));eq(poles[0][1],Q(0));}
 console.log(JSON.stringify({poles,c1,c2,main,static:partial(Q(0))},(_,v)=>typeof v==='bigint'?v.toString():v));
}
console.log(checks+' exact checks');
