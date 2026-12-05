import assert from 'node:assert/strict';
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=q=>[q[0],-q[1],-q[2],-q[3]];
const conj=(a,b)=>mul(mul(a,b),inv(a)), path=(...xs)=>xs.reduce(mul);
const pair=(a,b,c)=>a.slice(1).reduce((s,x,i)=>s+x*conj(b,c)[i+1],0);
const imag=q=>[0,...q.slice(1)], pull=(a,v,b)=>path(a,v,inv(b));
const units=[];
for(let i=0;i<4;i++) for(const s of [-1,1]) units.push(Array.from({length:4},(_,j)=>i===j?s:0));
for(let m=0;m<16;m++) units.push(Array.from({length:4},(_,j)=>(m>>j)&1?.5:-.5));
const idx=q=>units.findIndex(u=>u.every((x,i)=>x===q[i]));
const P=units.map(a=>units.map(b=>idx(mul(a,b)))),I=units.map(a=>idx(inv(a)));
const unit=idx([1,0,0,0]),M=units.map(a=>4n+BigInt(2*a[0]));
const convolution=(A,B)=>units.map((_,z)=>A.reduce((s,v,x)=>s+v*B[P[I[x]][z]],0n));
let D=units.map((_,i)=>i===unit?1n:0n),exact=0;
for(let d=1;d<=6;d++){
 D=convolution(D,M);
 for(const A of [M,units.map(a=>7n+BigInt(6*a[0]))])
 for(const B of [M,units.map(a=>5n+BigInt(4*a[0]))]){
  const C=convolution(convolution(A,D),B);
  for(let q=0;q<24;q++)for(let r=0;r<24;r++){
   let tot=0n;
   for(let x=0;x<24;x++)for(let y=0;y<24;y++)tot+=A[P[q][I[x]]]*D[P[x][I[y]]]*B[P[r][I[y]]];
   assert.equal(tot,C[P[q][I[r]]]);exact++;
  }
 }
}
let grid=0;
for(let a=0;a<=192;a++)for(let b=0;b<=192-a;b++){
 const c=192-a-b;
 const S=Math.cos(Math.PI*a/192)+Math.cos(Math.PI*b/192)+Math.cos(Math.PI*c/192);
 assert(S<=1.5+1e-12);grid++;
}
console.log(JSON.stringify({exact,grid}));
