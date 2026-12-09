import assert from 'node:assert/strict';

function torus(lens){
 const [nx,ny,nz]=lens, count=nx*ny*nz;
 const dec=i=>[i%nx,Math.floor(i/nx)%ny,Math.floor(i/(nx*ny))];
 const enc=([x,y,z])=>x+nx*(y+ny*z);
 const shift=(u,d)=>{const x=dec(u);x[d]=(x[d]+1)%lens[d];return enc(x)};
 const E=(u,d)=>1n<<BigInt(3*u+d);
 const plaquettes=[];
 for(let u=0;u<count;u++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  plaquettes.push(E(u,i)^E(shift(u,i),j)^E(shift(u,j),i)^E(u,j));
 }
 const wind=Array(lens.length).fill(0n);
 for(let d=0;d<3;d++)for(let u=0;u<count;u++)if(dec(u)[d]===lens[d]-1)wind[d]|=E(u,d);
 const loops=[];
 for(let d=0;d<3;d++){
   let u=0, v=0n;
   for(let j=0;j<lens[d];j++){v^=E(u,d);u=shift(u,d)}
   loops.push(v);
 }
 const rows=new Map();
 const reduce=v=>{for(const [lead,w] of [...rows].sort((x,y)=>y[0]-x[0]))if((v>>BigInt(lead))&1n)v^=w;return v};
 for(const b of plaquettes){const v=reduce(b);if(v)rows.set(v.toString(2).length-1,v)}
 const parity=w=>w===0n?0:1^parity(w&(w-1n));
 const flux=v=>wind.reduce((q,b,i)=>q|(parity(v&b)<<i),0);
 assert.equal(rows.size,2*count-2); // E-(V-1)-b1
 for(const b of plaquettes)assert.equal(flux(b),0);
 for(let j=0;j<3;j++)assert.equal(flux(loops[j]),1<<j);
 let tested=0;
 for(let k=0;k<120;k++){
  let v=0n;
  for(let p=0;p<plaquettes.length;p++)if((p*p+37*p*k+67*k*k)%121<16)v^=plaquettes[p];
  for(let h=0;h<8;h++){
   const w=loops.reduce((sum,c,i)=>sum^((h>>i)&1?c:0n),v);
   assert.equal(flux(w),h);assert.equal(reduce(w)===0n,h===0);
   tested++;
  }
 }
 return {vertices:count,faces:plaquettes.length,tested};
}

// Exact Z2 Fourier coefficient: direct character enumeration vs expansion of every face subset.
// Small face system with holonomy and a relation: xor of all faces is zero.
const masks=[3,6,12,9];
const pc=n=>n===0?0:1+pc(n&(n-1));
const sign=n=>pc(n)%2?-1n:1n;
let fourier=0;
for(let a=1n;a<=9n;a++)for(let t=0;t<16;t++){
 let num=0n, expand=0n;
 for(let x=0;x<16;x++){
  num+=sign(t&x)*masks.reduce((acc,b)=>acc*(a+1n+sign(x&b)*a),1n);
  let j=0;
  for(let h=0;h<4;h++) if((x>>h)&1)j^=masks[h];
  if(j===t)expand+=a**BigInt(pc(x))*(a+1n)**BigInt(4-pc(x));
 }
 assert.equal(num,16n*expand);
 fourier++;
}
const vectors=[[1n,1n],[2n,-1n],[1n,1n],[0n,3n]];
const eigen=[0,1].map(i=>vectors.reduce((s,v)=>s+v[i]**2n,0n));
assert.equal(vectors.reduce((s,v)=>s+v[0]*v[1],0n),0n);
assert.deepEqual(eigen,[6n,12n]);
const xprod=(a,b,p)=>a.reduce((s,x,i)=>s+x*b[i]*eigen[i]**p,0n);
assert.equal(xprod(vectors[0],vectors[1],0n),1n);
assert.equal(xprod(vectors[0],vectors[1],1n),0n);
let marginals=0,connected=0;
for(let p=0n;p<=20n;p++){
  const Z=eigen.reduce((s,a)=>s+a**(2n*p+2n),0n);
  let mass=0n;
  for(const v of vectors){
    const m=vectors.reduce((s,w)=>s+xprod(v,w,p)**2n,0n);
    assert.equal(m,xprod(v,v,2n*p+1n));mass+=m; marginals++;
  }
  assert.equal(mass,Z);
  const seen=new Set([0]);for(let c=0;c<vectors.length;c++)for(const i of [...seen])for(let j=0;j<vectors.length;j++)if(xprod(vectors[i],vectors[j],p))seen.add(j);
  assert.equal(seen.size,4);connected++;
}
const slow=[];
for(let n=1n;n<=1024n;n*=2n){
 const vec=[[n,0n],[0n,n],[1n,1n],[1n,-1n]], h=[1n,-1n,0n,0n];
 const scalar=n*n+2n;
 for(let i=0;i<4;i++){
  const row=vec.map(w=>vec[i].reduce((s,v,j)=>s+v*w[j],0n)**2n);
  const den=row.reduce((s,w)=>s+w,0n);
  const num=row.reduce((s,w,j)=>s+w*h[j],0n);
  assert.equal(num*scalar,den*h[i]*n*n);
 }
 slow.push(`2/${scalar}`);
}
console.log(JSON.stringify({tori:[[3,3,3],[3,4,5],[4,4,4],[4,5,6]].map(torus),fourier,marginals,connected,slow}));
