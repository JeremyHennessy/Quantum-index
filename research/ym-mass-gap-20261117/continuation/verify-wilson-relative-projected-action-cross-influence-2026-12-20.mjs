import assert from 'node:assert/strict';
let checks=0;const ok=x=>{assert.ok(x);checks++};const eq=(a,b)=>ok(a===b);
const v=(bits,i)=>((bits>>i)&1)?-1n:1n;
for(let q=0;q<80;q++)for(let r=0;r<24;r++){
 const w=[],f=[],g=[];let Z=0n,S=0n,T=0n,U=0n;
 for(let i=0;i<32;i++){
   const x=v(i,0)*v(i,1),y=v(i,2)*v(i,3),z=v(i,1)*v(i,4),t=v(i,3)*v(i,4);
   const c=12n+BigInt(q%4)*x+BigInt(r%4)*y+2n*z+3n*t;
   w[i]=2n**c;f[i]=BigInt(q%7-3)*x+2n*z;g[i]=BigInt(r%5-2)*y-3n*t;
   Z+=w[i];S+=w[i]*f[i];T+=w[i]*g[i];U+=w[i]*f[i]*g[i];
 }
 let exact=0n;for(let i=0;i<32;i++)for(let j=i+1;j<32;j++)exact+=w[i]*w[j]*(f[i]-f[j])*(g[i]-g[j]);
 eq(Z*U-S*T,exact);
 // The orbit score of f in a disjoint support can be correlated even though
 // the complete logarithmic score has no direct mixed derivative.
 if(q+r>20)ok(2n<Z);
}
for(let N=3;N<105;N++)for(let j=0;j<N;j++){
 const H=Array.from({length:N},(_,i)=>16+((3*i*i+5*i+1)%17));
 const Z=H.reduce((a,r)=>a+2n**BigInt(r),0n);
 const xs=H.map((x,i)=>2*H[(i+j)%N]-x), rhs=H.map((_,i)=>H[(i+2*j)%N]);
 const d=Math.max(...xs.map((x,i)=>x-rhs[i])),pow=e=>2n**BigInt(e+32);
 const exact=xs.reduce((s,x)=>s+pow(x),0n),base=rhs.reduce((s,x)=>s+pow(x),0n);
 eq(base,Z*pow(0));ok(exact<=base*2n**BigInt(d));
 // Exact quotient collapse may be many-to-one. The L^2 loss cannot increase.
 const buckets=new Map();
 for(let i=0;i<N;i++){const k=i%3,old=buckets.get(k)||[0n,0n,0n];
  buckets.set(k,[old[0]+2n**BigInt(H[i]),old[1]+2n**BigInt(H[(i+j)%N]),old[2]+pow(xs[i])]);}
 for(const [a,b,c] of buckets.values())ok(b*b*pow(0)<=a*c);
}
for(const L of [4,6,8,9,16])for(const D of [0,1,4,8,16])for(const g of [.02,.08,.25,.5]){
 let tot=0;
 for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let k=0;k<L;k++)for(let l=0;l<L;l++){
  const d=[i,j,k,l].reduce((a,q)=>a+Math.min(q,L-q),0);
  if(d>=D)tot+=g**((d+1)/4);
 }
 // fixed four-dimensional shell count, then split the exponential twice
 const c=1+Array.from({length:180},(_,i)=>16*(i+1)**3*.5**(i/8)).reduce((a,z)=>a+z,0);
 ok(tot<=c*g**((D+1)/8));
}
console.log(JSON.stringify({checks}));
