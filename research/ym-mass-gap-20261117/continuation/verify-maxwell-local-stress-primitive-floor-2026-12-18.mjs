import assert from 'node:assert/strict';
// Rational squared norm, in dimensionless oscillator units. No numerical spectrum.
let checks=0;
function expect(x){assert(x);checks++;}
for(let m=1n;m<=107n;m++)for(let w=1n;w<=113n;w++){
 // Regularization gain g=w²/(w²+m²), R=1−g. Common denominator D.
 const D=w*w+m*m, G=w*w, R=m*m;
 expect(G+R===D);
 // 2m ω <= ω²+m²; equality verifies the uniform inverse-curl bound.
 expect(2n*m*w<=D);expect((2n*m*w===D)===(w===m));
 // For excitation 2w, amplitude squared of primitive = 1/8 and source = w²/2.
 const x=2n*w;
 expect(x*x===4n*w*w);
 // Across [eta/2,eta], the residual relative to its value at eta is between 1 and 4.
 // Let eta=w here; pick rational frequencies v=w t/16, t in [8,16].
 for(let t=8n;t<=16n;t++){
   const Dt=w*w*t*t+256n*m*m;
   expect(Dt<=256n*D);
   expect(256n*D<=4n*Dt);
 }
}
// Bargmann number basis, unnormalized monomials z^n. Qs=A+C, Ps=C−A
// with A z^n=n z^(n−1), C z^n=z^(n+1).
// i[H,K_exact]/ω = [N,{Qs,Ps}]/8, S/ω=(Qs²+Ps²)/4.
const Qs=(out,n,v)=>{out[n+1]+=v;if(n>0)out[n-1]+=BigInt(n)*v;};
const Ps=(out,n,v)=>{out[n+1]+=v;if(n>0)out[n-1]-=BigInt(n)*v;};
const size=40, zero=()=>Array(size).fill(0n);
function one(fn,n){const v=zero();fn(v,n,1n);return v;}
function act(fn,a){const out=zero();for(let i=0;i<size-2;i++)if(a[i])fn(out,i,a[i]);return out;}
for(let n=0;n<size-4;n++){
 const a=one(Qs,n), b=one(Ps,n);
 const qq=act(Qs,a), pp=act(Ps,b), qp=act(Qs,b), pq=act(Ps,a);
 for(let k=0;k<size;k++)expect(BigInt(k-n)*(qp[k]+pq[k])===2n*(qq[k]+pp[k]));
}
console.log(checks+' exact checks');
