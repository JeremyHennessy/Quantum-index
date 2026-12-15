import assert from "node:assert/strict";
const L=8;
const off=(x,d,s)=>x.map((a,i)=>i===d?(a+s+L)%L:a);
let stars=0;
for(let x=0;x<L;x++) for(let y=0;y<L;y++) for(let z=0;z<L;z++) for(let d=0;d<3;d++){
 const p=[x,y,z], q=off(p,d,1), endpoints=new Set(), edges=new Set();
 const key=(a,b)=>[a.join(","),b.join(",")].sort().join(":");
 for(let h=0;h<3;h++) if(h!==d) for(const s of [-1,1]){
   const a=off(p,h,s), b=off(q,h,s);
   for(const u of [a,b]){assert(!endpoints.has(u.join(",")));endpoints.add(u.join(","));}
   for(const k of [key(p,a),key(q,b),key(a,b)]){assert(!edges.has(k));edges.add(k);}
 }
 assert.equal(endpoints.size,8);assert.equal(edges.size,12); stars++;
}
const integ=(f,n=100000)=>{let s=0;for(let i=0;i<n;i++)s+=f((i+.5)/n);return s/n;};
// Max CDF t^2; use t=u^(1/(2-b)) to remove endpoint singularity.
// Integrate via a second substitution with a bounded but nonconstant integrand at b=4/3.
const b=4/3;
const maxMoment=integ(u=>6*u**(5-3*b));
assert(Math.abs(maxMoment-2/(2-b))<1e-10);
const sineMoment=integ(u=>3/(2-u**3)**(2/3));
assert(sineMoment>1 && sineMoment<3);
let dyadicSingle=0,dyadicMax=0;
for(let j=0;j<40;j++){
 const hi=2**(-j), lo=hi/2;
 dyadicSingle+=Math.log(hi/lo); // density 1, inverse moment b=1
 dyadicMax+=2*(hi-lo);         // density 2t, same inverse moment
}
assert(Math.abs(dyadicSingle-40*Math.log(2))<1e-12);
assert(Math.abs(dyadicMax-2)<1e-10);
let moments=[1n,0n];for(let m=2;m<=8;m++)moments[m]=BigInt(m-1)*moments[m-2];
assert.equal(moments[4]-3n*moments[2],0n);
assert.equal(moments[6]-6n*moments[4]+9n*moments[2],6n);
for(let m=1;m<=6;m++)assert.equal(moments[m+1],BigInt(m)*moments[m-1]);
console.log({stars,maxMoment,sineMoment,thirdChaosNormSquared:6});
