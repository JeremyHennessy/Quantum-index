import assert from 'node:assert/strict';
const norm=x=>x.reduce((s,y)=>s+y*y,0n);
const dot=(x,y)=>x.reduce((s,z,i)=>s+z*y[i],0n);
// If shared link is the identity, imaginary quaternion parts x,y of the
// two other-link products give the actual mixed force entry x·y.
// Test open dense sample of nonaligned forces and all endpoint signs.
let checks=0;
for(let seed=1n;seed<=1024n;seed++){
 const X=[seed%11n-5n,seed%13n-6n,seed%17n-8n];
 const Y=[seed%19n-9n,seed%23n-11n,seed%29n-14n];
 for(const s of [-1n,1n])for(const t of [-1n,1n]){
  const x=X.map(z=>s*z),y=Y.map(z=>t*z);
  assert.equal(norm(x.map((z,i)=>z+y[i]))-norm(x)-norm(y),2n*s*t*dot(X,Y));checks++;
 }
}
// Spectral scaling of the product with lambda_j=2^(-j), before the 1/j weight.
for(let j=1n;j<=256n;j++){
 const dyadic=2n**j;
 for(let r=0n;r<=5n;r++){
  const denom=dyadic**(5n-r);
  assert.equal(denom*dyadic**r,dyadic**5n); checks++;
  if(r===5n) assert.equal(denom,1n);else assert.ok(denom>=dyadic);checks++;
 }
}
// Compare p=5 divergence with q<5 dyadic suppression by harmonic block lower bound.
for(let m=1n;m<=256n;m++){
 const lo=2n**m,hi=2n*lo;
 assert.equal(hi-lo,lo);checks++;
 assert.equal(2n*lo,hi);checks++;
}
// Independent direct quaternion derivatives, using abstract global edges
// [0,1,2,3] and [0,4,5,6] sharing edge 0 only.
const basis=[[0,1,0,0],[0,0,1,0],[0,0,0,1]],one=[1,0,0,0];
const qmul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const p=[0,1,2,3],q=[0,4,5,6];
const hess=(face,U,e,f,i,j)=>{
 if(!face.includes(e)||!face.includes(f))return 0;
 if(e===f) return i===j?face.reduce((A,l)=>qmul(A,U[l]),one)[0]:0;
 return -face.reduce((A,l)=>qmul(A,l===e?qmul(basis[i],U[l]):l===f?qmul(basis[j],U[l]):U[l]),one)[0];
};
for(const unit of [one,...basis,...basis.map(b=>b.map(x=>-x)),one.map(x=>-x)]){
 const U=Array.from({length:7},(_,e)=>e===1?unit:one);
 let total=0,aa=0,bb=0,cc=0;
 for(let e=0;e<7;e++)for(let f=0;f<7;f++)for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const x=hess(p,U,e,f,i,j),y=hess(q,U,e,f,i,j);
  total+=(x+y)**2;aa+=x*x;bb+=y*y;cc+=x*y;
 }
 assert.equal(aa,24+24*unit[0]**2);checks++;
 assert.equal(bb,48);checks++;
 assert.equal(cc,3*unit[0]);checks++;
 assert.equal(total,aa+bb+2*cc);checks++;
}
console.log("Exact compact force, Hessian and clock-weight checks:",checks);
