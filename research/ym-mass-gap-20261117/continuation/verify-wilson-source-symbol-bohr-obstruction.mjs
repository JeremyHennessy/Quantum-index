import assert from 'node:assert/strict';

const N=7, V=N**3;
const point=(x,y,z)=>((x+N)%N)+N*((y+N)%N)+N*N*((z+N)%N);
const vec=i=>[i%N,Math.floor(i/N)%N,Math.floor(i/(N*N))];
const move=(i,a,d=1)=>{const q=vec(i);q[a]+=d;return point(...q)};
const edge=(i,a)=>3*i+a;
const face=(i,a,b)=>[edge(i,a),edge(move(i,a),b),edge(move(i,b),a),edge(i,b)];
const xor=(a,b)=>{const c=new Set(a);for(const x of b)c.has(x)?c.delete(x):c.add(x);return c};
const key=a=>[...a].sort((x,y)=>x-y).join(',');
const intersection=(a,b)=>{let k=0;for(const x of b)if(a.has(x))k++;return k};
const faces=[];
for(let i=0;i<V;i++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)faces.push(face(i,a,b));
const strips=[];
const allA=new Set(),allB=new Set();
for(let i=0;i<V;i++)for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b){
  const p=face(i,a,b), r=face(move(i,a),a,b),q=face(move(i,a,2),a,b);
  const A=xor(p,q),B=xor(A,r);
  assert.equal(A.size,8);assert.equal(B.size,8);
  allA.add(key(A));allB.add(key(B));strips.push({A,B,p,r,q});
}
assert.equal(allA.size,6*V);assert.equal(allB.size,6*V);
assert.ok([...allA].every(a=>!allB.has(a)));
let checked=0;
for(const {A,B,p,r,q} of strips)for(const [basis,opposite,full] of [[A,B,2],[B,A,0]]){
  let shared2=0, shared4=0;
  for(const f of faces){
    const hits=intersection(basis,f);checked++;
    if(hits===2){shared2++;assert.equal(key(f),key(r));assert.equal(key(xor(basis,f)),key(opposite))}
    if(hits===4){shared4++;assert.ok(key(f)===key(p)||key(f)===key(q))}
  }
  assert.equal(shared2,1);assert.equal(shared4,full);
}
const abs=n=>n<0n?-n:n;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a};
const rat=(n,d=1n)=>{const g=gcd(n,d);return [n/g,d/g]};
const add=([a,b],[c,d])=>rat(a*d+b*c,b*d);
const neg=([a,b])=>[-a,b];
const mul=([a,b],[c,d])=>rat(a*c,b*d);
const choose=(n,k)=>{let z=1n;for(let j=1n;j<=k;j++)z=z*(n-j+1n)/j;return z};
const moment=n=>{
  if(n%2n)return [0n,1n];
  const j=n/2n;return rat(choose(2n*j,j),(j+1n)*4n**j);
};
const haar=(p,shift=0n)=>{
  let out=[0n,1n];
  for(let n=0n;n<=p;n++)out=add(out,mul([(-1n)**n*choose(p,n),1n],moment(n+shift)));
  return out;
};
let orders=0, c2;
for(let p=0n;p<=64n;p++){
  const c=add(mul(haar(p,2n),[4n,1n]),neg(haar(p)));
  let mean=rat(1n);
  for(let m=0n;m<p;m++)mean=mul(mean,rat(2n*m+3n,m+3n));
  assert.deepEqual(mean,haar(p));
  assert.deepEqual(c,mul(mean,rat(3n*p*(p-1n),(p+3n)*(p+4n))));
  assert.equal(c[0]>0n,p>=2n);orders++;
  const background=mul(haar(p),[BigInt(faces.length),1n]);
  const A=add(background,mul(c,[2n,1n])), B=background;
  assert.deepEqual(mul(add(A,neg(B)),rat(1n,2n)),c);
  if(p===2n)c2=c;
}
assert.deepEqual(c2,rat(1n,4n));
assert.deepEqual(add(mul(moment(3n),rat(4n)),neg(moment(1n))),rat(0n));
console.log(JSON.stringify({edge_support_checks:checked,strip_orbit_A:allA.size,
  strip_orbit_B:allB.size,exact_haar_orders:orders,price_squared_adjoint:"1/4",
  fixed_geometry_only:true,fixture_is_not_a_transfer_proof:true}));
