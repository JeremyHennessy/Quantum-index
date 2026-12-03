import assert from 'node:assert/strict';
const gcd=(x,y)=>y===0n?(x<0n?-x:x):gcd(y,x%y);
let signs=0,margins=0;
for(let size=2;size<=15;size++)for(let seed=0;seed<12;seed++){
 const x=Array.from({length:size},(_,i)=>BigInt(i+1)), w=x.map((_,i)=>BigInt(1+((47*i*i+73*i+13*seed*i+41*seed)%37)));
 const dot=(f,g)=>f.reduce((s,fv,i)=>s+w[i]*fv*g[i],0n);
 const basis=[];
 for(let j=0;j<size;j++){
 let p=x.map(r=>r**BigInt(j));
 for(const v of basis){
 const s=dot(p,v), d=dot(v,v);
 p=p.map((a,i)=>d*a-s*v[i]);
 const g=p.reduce(gcd,0n); assert(g>0n);p=p.map(a=>a/g);
 }
 basis.push(p);
 for(let q=2n;q<11n;q++)for(let p0=1n;p0<=q;p0++){
 const f=x.map(r=>p0**r*q**(BigInt(size)-r));
 const c=dot(f,p)*(j%2?-1n:1n);
 assert(c>=0n);if(p0<q)assert(c>0n);else if(j)assert.equal(c,0n);signs++;
 }
 }
}
for(let j=1;j<=80;j++)for(const beta of [1,1.13,2,4,8,13,29,50,100,1200,10000]){
 const L=j/3,A=Math.max(2048,(L+16)/(2*Math.log(2))),k=Math.ceil(A*beta),b=Math.sqrt(beta);
 const base=(2*Math.E*b/k)*(4*b+2*Math.sqrt(k));
 assert(base<=0.5);
 assert(2*k*Math.log(base)+16*beta<=-L*beta);
 const s=0.371; // sample running lower bound only
 const eta=0.93;
 const Lmesh=(L+4+eta)/s;
 assert(Lmesh*s-4>L);
 margins++;
}
console.log({exactDiscreteCoefficientSigns:signs,explicitQuantitativeMargins:margins});
