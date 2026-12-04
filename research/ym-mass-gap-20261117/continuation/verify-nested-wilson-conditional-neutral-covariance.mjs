// Exact arithmetic checks for the two-collar covariance algebra (not Wilson simulation).
const assert=(x,m)=>{if(!x)throw Error(m);};
let cross=0,markov=0,shell=0;
const mean=(a,w)=>a.reduce((s,x,i)=>s+x*w[i],0n);
const quad=(x,A)=>x[0]*(A[0]*x[0]+A[1]*x[1])+x[1]*(A[1]*x[0]+A[2]*x[1]);
const vec=(x,A)=>[A[0]*x[0]+A[1]*x[1],A[1]*x[0]+A[2]*x[1]];
const mul=(a,b)=>a.map(r=>[0,1].map(j=>r[0]*b[0][j]+r[1]*b[1][j]));
const tr=a=>a[0][0]+a[1][1],T=a=>a[0].map((_,j)=>a.map(r=>r[j]));
const mat=A=>[[A[0],A[1]],[A[1],A[2]]],mv=(A,v)=>A.map(r=>r[0]*v[0]+r[1]*v[1]);
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
let s=14751;const rng=n=>((s=(Math.imul(s,1664525)+1013904223)>>>0)%n);
const val=()=>BigInt(rng(9)-4),M=()=>[[val(),val()],[val(),val()]],V=()=>[val(),val()],Q=()=>[val(),val(),val()];
for(let j=0;j<1200;j++){
 const L=M(),R=M(),b=V(),c=V(),A=Q(),B=Q(),C=mul(L,T(R)).map(r=>r.map(x=>3n*x));
 let sx=0n,sy=0n,xy=0n;
 for(const x of [-3n,0n,3n])for(const y of [-3n,0n,3n]){
  const w=(x===0n?4n:1n)*(y===0n?4n:1n), z=[x,y];
  const f=quad(mv(L,z).map((a,i)=>a+b[i]),A),g=quad(mv(R,z).map((a,i)=>a+c[i]),B);
  sx+=w*f;sy+=w*g;xy+=w*f*g;
 }
 const wick=2n*tr(mul(mul(mul(mat(A),C),mat(B)),T(C)))+4n*dot(vec(b,A),mv(C,vec(c,B)));
 assert(36n*xy-sx*sy===36n**2n*wick,"Wick cross factor");cross++;
}
for(let j=0;j<1200;j++){
 // Given annulus r, interiors are independent with unnormalized total 7 and 11.
 // Sum the original product, and compare direct means to the outer mixture of inner means.
 let d=0n,xx=0n,yy=0n,xy=0n,mx=0n,my=0n,mm=0n;
 for(let r=0;r<5;r++){
   const u=BigInt(1+rng(6)),v=BigInt(1+rng(10)),w=BigInt(1+rng(9));
   const a=[u,7n-u],b=[v,11n-v],x=V(),y=V(),fx=mean(x,a),gy=mean(y,b);
   d+=w*77n;mx+=w*11n*fx;my+=w*7n*gy;mm+=w*fx*gy;
   for(let k=0;k<2;k++)for(let l=0;l<2;l++){const W=w*a[k]*b[l];xx+=W*x[k];yy+=W*y[l];xy+=W*x[k]*y[l];}
 }
 assert(d*xy-xx*yy===d*mm-mx*my,"tower covariance");markov++;
}
for(let k=1;k<=1000;k++){
 const a=BigInt(k),n=(2n*a+1n)**4n-(2n*a-1n)**4n;
 assert(n===64n*a**3n+16n*a,"four-dimensional shell");
 // B = sqrt(e) times common Bernoulli, e=1/k^2 and H=k^4, exact l1 row bound lower.
 const H=a**4n,sites=(2n*H+1n)**4n;
 assert(sites>=4n*a**4n*H**3n,"common energy sum lower");
 shell++;
}
console.log(JSON.stringify({cross,markov,shell}));

