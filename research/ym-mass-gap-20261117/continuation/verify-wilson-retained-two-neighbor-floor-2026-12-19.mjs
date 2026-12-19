import assert from "node:assert/strict";
let exactChains=0, exactTriples=0, boundChecks=0;
for(let q=1n;q<=120n;q++)for(let p=0n;p<q;p++){
 // lambda=p/q, states labelled signs. Sum exact joint integer masses with denominator 8 q^2.
 let full=0n, norm=0n;
 const pair=new Map();
 for(const a of [-1n,1n])for(const b of [-1n,1n])for(const c of [-1n,1n]){
  const m=(q+p*a*b)*(q+p*b*c), Y=c-b, k=a+":"+c;
  const [w,g]=pair.get(k)||[0n,0n];pair.set(k,[w+m,g+m*Y]);
  full+=m*Y*Y;norm+=m;exactTriples++;
 }
 assert.equal(norm,8n*q*q);
 assert.equal(full,16n*q*(q-p));
 // Exact combined fraction from the conditional means, common denominator:
 // 8q^2 * 4(q^2+p^2)(q^2-p^2).
 const common=4n*(q*q+p*p)*(q*q-p*p);
 const retained=[...pair.values()].reduce((s,[w,g])=>{assert.equal(common%w,0n);return s+g*g*(common/w);},0n);
 assert.equal(retained*(2n*(q*q+p*p)),full*common*(q*q-q*p+2n*p*p));
 exactChains++;
 const pn=q*q-q*p+2n*p*p, pd=2n*(q*q+p*p);
 // r >= (3-sqrt(2))/4 via exact squaring, only when left side is nonnegative.
 const z=3n*pd-4n*pn;
 assert(z<=0n || z*z<=2n*pd*pd);boundChecks++;
}
console.log(JSON.stringify({exactChains,exactTriples,boundChecks}));
