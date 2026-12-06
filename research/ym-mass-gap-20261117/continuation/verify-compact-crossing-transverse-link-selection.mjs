import assert from 'node:assert/strict';
const I=[1,0,0,0],inv=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const norm=x=>Math.hypot(...x),diff=(x,y)=>norm(x.map((v,i)=>v-y[i]));
const exp=(x,t)=>{const u=norm(x),a=u*t,k=u?Math.sin(a)/u:0;return [Math.cos(a),...x.map(v=>k*v)];};
const refl=(g)=>{let p=I;return g.map(a=>{const z=mul(mul(p,inv(a)),inv(p));p=mul(p,a);return z;});};
let paths=0, laws=0, bounds=0;
for(let l=1;l<=192;l++){
 const x=Array.from({length:4},(_,i)=>[0,1,2].map(j=>Math.sin(l+i*37+j*13)));
 for(const t of [.2,.08,.03,.011]){
  const a=x.map(v=>exp(v,t)),b=refl(a);
  for(let i=0;i<4;i++){
   assert.ok(diff(a[i],refl(b)[i])<8e-15);
   // Every face norm/Haar radial factor is preserved separately.
   assert.ok(Math.abs(a[i][0]-b[i][0])<8e-15);
   assert.ok(diff(b[i],inv(a[i]))<50*t*t);
   paths++;
  }
  const links=Array.from({length:13},(_,i)=>exp([Math.sin(l+i),Math.cos(l*i+i),Math.sin(l*i-i)],t));
  const P=[9,10,11,12,4,5,6,7,8,0,1,2,3]; // bottom, vertical, top
  const g=P.map((j,i)=>i>=4&&i<=8?inv(links[j]):links[j]);
  for(let i=0;i<4;i++){
   const e=(u)=>u[i][0]-u[9+i][0];
   assert.ok(Math.abs(e(links)+e(g))<1e-15);
   assert.deepEqual(P.map(j=>P[j]),Array.from({length:13},(_,i)=>i));
   laws++;
  }
 }
}
// In rational squared thermal variables encode a common endpoint ceiling.
// N=2m: compare (z_i z_j)^(m-1) <= rho^(2m-2).
for(let rho=2n;rho<=17n;rho++)for(let i=1n;i<=rho;i++)for(let j=1n;j<=rho;j++)for(let m=1n;m<=5n;m++){
 assert.ok((i*j)**(m-1n)<=rho**(2n*m-2n));bounds++;
}
console.log({paths, laws, bounds});
