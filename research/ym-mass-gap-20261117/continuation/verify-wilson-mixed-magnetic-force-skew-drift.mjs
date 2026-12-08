import assert from 'node:assert/strict';
// All quaternions have common denominator 5. Link derivatives use the two
// exact quarter-turns of the corresponding unit imaginary generator.
const I=[5n,0n,0n,0n], c=q=>[q[0],-q[1],-q[2],-q[3]];
const m=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const unit=(a,s=1n)=>[0n,...[0,1,2].map(b=>b===a?s:0n)], key=(x,a)=>3*x+a, L=3, V=L**3;
const hop=(x,a,s)=>{const f=L**a;return x+((((Math.floor(x/f)%L+s+L)%L)-(Math.floor(x/f)%L))*f);};
const places=Array.from({length:V},(_,i)=>i), axes=[0,1,2];
const faces=places.flatMap(x=>axes.flatMap(a=>axes.filter(b=>b>a).map(b=>[[key(x,a),1],[key(hop(x,a,1),b),1],[key(hop(x,b,1),a),-1],[key(x,b),-1]])));
function out(x,a,s){return s===1?[key(x,a),1]:[key(hop(x,a,-1),a),-1];}
const total=u=>faces.reduce((sum,f)=>sum+f.reduce((prod,[i,s])=>m(prod,s===1?u[i]:c(u[i])),[1n,0n,0n,0n])[0],0n);
function rotate(u,[i,s],a,t){
 const n=u.slice(), b=s===1?n[i]:c(n[i]); const r=m(unit(a,t),b);n[i]=s===1?r:c(r);return n;
}
const diff=(u,e,a)=>(total(rotate(u,e,a,1n))-total(rotate(u,e,a,-1n)))/2n;
const mixed=(u,e,f,a)=>(diff(rotate(u,e,a,1n),f,a)-diff(rotate(u,e,a,-1n),f,a))/2n;
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0n);
let seed=19, gauss=0, straight=0, signed=0, bohr=0;
const random=()=>((seed=(16807*seed)%2147483647)%13);
for(let j=0;j<32;j++){
 const u=Array.from({length:3*V},()=>{const n=random();if(n===12)return I;return [n%2?3n:-3n,...axes.map(a=>Math.floor(n/4)===a?(n%4<2?4n:-4n):0n)];});
 for(const x of [0,4,9,17]) {
  const E=axes.flatMap(a=>[out(x,a,1),out(x,a,-1)]);
  const F=E.map(e=>axes.map(a=>diff(u,e,a)));
  for(const a of axes)assert.equal(F.reduce((s,w)=>s+w[a],0n),0n),gauss++;
  const pairs=F.flatMap((v,i)=>F.slice(i+1).map(w=>dot(v,w)));
  assert.equal(2n*pairs.reduce((a,b)=>a+b,0n)+F.reduce((a,b)=>a+dot(b,b),0n),0n);
  for(const a of axes)for(const b of axes)assert.equal(mixed(u,E[2*a],E[2*a+1],b),0n),straight++;
 }
}
for(const s of [-1,1])for(const t of [-1,1]) {
 const u=Array(3*V).fill(I), e=out(0,0,1), f=out(0,0,-1);
 u[e[0]]=[3n,0n,0n,4n*BigInt(s)];u[f[0]]=c([3n,0n,0n,4n*BigInt(t)]);
 for(const a of axes)assert.equal(mixed(u,e,f,a),0n);
 const roundedDot=dot(axes.map(a=>diff(u,e,a)),axes.map(a=>diff(u,f,a)));
 assert.equal(roundedDot,BigInt(s*t)*(4n*4n*5n**3n)**2n);signed++;
}
// Independent exact discrete exponential-factor control: for positive dyadic
// eigenvalues and exact energy difference k log 2, use log 2 > 1/2.
for(let i=0;i<40;i++)for(let j=i;j<90;j++){
 const k=j-i;
 assert((2n*((1n<<BigInt(k))-1n))<=BigInt(k)*(1n<<BigInt(k)));
 bohr++;
}
console.log(JSON.stringify({gauss,straight,signed,bohr}));

