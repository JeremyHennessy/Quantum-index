import assert from 'node:assert/strict';
let n=0;const test=x=>{assert.ok(x);n++};
// Smooth numerical check only of the analytic scalar hyperbolic comparison.
for(let k=1;k<=10000;k++){
 const x=k/1000;
 test(Math.tanh(x)<=x&&Math.tanh(x)>0);
}
// Integer auxiliary product example: unnormalised sqrt density diag(2,1)^N.
// Off-diagonal commutator entries have one and only one flipped site.
for(let N=1;N<=9;N++){
 const D=1<<N;
 const d=Array.from({length:D},(_,i)=>{let z=0;for(let j=0;j<N;j++)z+=1-(i>>j&1);return 2n**BigInt(z)});
 let q=0n;for(let i=0;i<D;i++)for(let j=0;j<N;j++)q+=(d[i]-d[i^(1<<j)])**2n;
 test(q===2n*BigInt(N)*5n**BigInt(N-1));
 test(d.reduce((s,x)=>s+x*x,0n)===5n**BigInt(N));
}
// Exact discrete face-star quadratic majorant in three orthonormal components.
for(let a=-7;a<=7;a++)for(let b=-7;b<=7;b++)for(let c=-7;c<=7;c++){
 const v=[[a,b,c],[b,-a,c],[0,c,-b],[-c,a,0]];
 const S=v.reduce(([x,y,z],[p,q,r])=>[x+p,y+q,z+r],[0,0,0]);
 test(S.reduce((u,e)=>u+e*e,0)<=v.length*v.flat().reduce((u,e)=>u+e*e,0));
}
// SU(2) quaternion coordinates on the exact integer unit sphere with denominator r.
// For the unit generator normalization, sum squared trace derivatives = 1-w0^2 <= 2(1-w0).
for(let r=1;r<=12;r++)for(let w=-r;w<=r;w++)for(let x=-r;x<=r;x++)for(let y=-r;y<=r;y++){
 const z2=r*r-w*w-x*x-y*y; if(z2<0||!Number.isInteger(Math.sqrt(z2)))continue;
 test(x*x+y*y+z2===r*r-w*w&&x*x+y*y+z2<=2*r*(r-w));
}
console.log(n+' checks: exact face, quaternion and product fixtures plus 10,000 labeled scalar smoke checks');
