import assert from 'node:assert/strict';
const q=[[5,0,0,0],[0,5,0,0],[0,0,5,0],[0,0,0,5],[3,4,0,0],[3,0,4,0],[3,0,0,4],[-3,0,4,0],[-5,0,0,0],[4,3,0,0]];
const re=(u,v)=>u[0]*v[0]-u.slice(1).reduce((s,x,i)=>s+x*v[i+1],0);
const conj=u=>[u[0],-u[1],-u[2],-u[3]], sub=(u,v)=>u.map((x,i)=>x-v[i]), sq=u=>u.reduce((s,x)=>s+x*x,0);
let checks=0;
for(const a of q)for(const b of q)for(const c of q)for(const d of q){
 const shift=re(a,c)+re(b,d)-re(a,d)-re(b,c);
 assert.equal(shift,re(sub(a,b),sub(c,d)));checks++;
 const debit=(25-re(a,c))+(25-re(b,d));
 assert(2*shift>=sq(sub(a,b))-4*debit);checks++;
 assert(2*shift<=3*sq(sub(a,b))+4*debit);checks++;
 assert.equal(re(sub(a,b),sub(conj(a),conj(b))),sq(sub(a,b)));checks++;
}
// Exact powers of rational complex points: distributing vs concentrating a twist.
// The cosine loss of a winding is at most L^2 times the per-edge loss.
for(const [x,y,n] of [[3n,4n,5n],[5n,12n,13n],[7n,24n,25n],[20n,21n,29n]]){
 let R=1n,I=0n,N=1n;
 for(let L=1n;L<=100n;L++){
   [R,I]=[x*R-y*I,y*R+x*I];N*=n;
   assert.equal(R*R+I*I,N*N);checks++;
   assert(n*(N-R)<=L*L*(n-x)*N);checks++;
 }
}
console.log(checks+' exact seam, defect, and holonomy checks');
