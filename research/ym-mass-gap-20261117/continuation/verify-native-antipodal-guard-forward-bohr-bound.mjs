// Exact proxy: original Gibbs path vs asymmetrically padded spectral amplitudes.
const ok=(p,s)=>{if(!p)throw Error(s);};
const side=4,ns=16;
const idx=(t,x)=>4*((t+4)%4)+(x+4)%4;
const bt=(k,t,x)=>(k>>idx(t,x))&1;
const sum=(A)=>A.reduce((a,b)=>a+b,0n);
const matrix=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const dot=(A,B)=>matrix(A.length,(i,j)=>A[i].reduce((v,n,k)=>v+n*B[k][j],0n));
const trace=A=>sum(A.map((row,i)=>row[i]));
const T=matrix(ns,(a,b)=>{
 const equal=(u,j,k)=>((u>>j)&1)===((u>>k)&1);
 let mp=0,n=0;
 for(let j=0;j<4;j++){
   mp+=Number(equal(a,j,(j+1)%4))+Number(equal(b,j,(j+1)%4));
   n+=Number(((a>>j)&1)===((b>>j)&1));
 }
 return 2n**BigInt(mp+n);
});
const Z=trace(dot(dot(T,T),dot(T,T)));
let sumz=0n, traceCases=0,reflectCases=0,configurationCases=0;
const tests=Array.from({length:12},(_,j)=>({f:[BigInt(j-4),BigInt(9-j)],w:[BigInt(j%5-2),BigInt(j%3===0?0:2+j%4)],M2:0n,M4:0n,Q4:0n,A2:0n}));
for(let k=0;k<2**16;k++){
 let se=0,te=0;
 for(let t=0;t<side;t++)for(let x=0;x<side;x++){
   se+=Number(bt(k,t,x)===bt(k,t,x+1));
   te+=Number(bt(k,t,x)===bt(k,t+1,x));
 }
 const weight=2n**BigInt(te+2*se);sumz+=weight;
 const a=bt(k,1,3),b=bt(k,3,3),c=bt(k,1,1),d=bt(k,3,1);
 for(const z of tests){
   const src=z.f[a]*z.f[b],guard=z.w[c]*z.w[d];
   z.M2+=weight*src;z.M4+=weight*src*z.f[c]*z.f[d];
   z.Q4+=weight*guard*z.w[a]*z.w[b];
   z.A2+=weight*src*guard;configurationCases++;
 }
}
ok(Z===sumz,"full original partition");
for(const z of tests){
 ok(z.M2>=0n&&z.M4>=0n&&z.Q4>=0n&&z.A2>=0n,"Wilson-style reflection Gram signs");
 ok(z.A2*z.A2<=z.M4*z.Q4,"four-guard reflection bound");reflectCases++;
 const M=matrix(ns,(a,b)=>a===b?z.f[(a>>3)&1]*z.w[(a>>1)&1]:0n);
 const C=dot(dot(T,M),T);
 ok(trace(dot(C,C))===z.A2,"actual half-transfer equals original signed path integral");traceCases++;
}
let windows=0,near=0,squaredTests=0;
let seed=3441;const pick=(n)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>9)%n;};
for(let trial=0;trial<360;trial++){
 const n=3+trial%5,g=2+pick(8),h=2+pick(6);
 const l=Array.from({length:n},()=>BigInt(1+pick(11)));
 const A=matrix(n,()=>BigInt(pick(83)-41)),D=matrix(n,()=>BigInt(pick(27)-13));
 let fwA=0n,fwC=0n,fwD=0n,gramD=0n;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const v=[l[i],l[j]].sort((a,b)=>a>b?-1:a<b?1:0), x=A[i][j],y=D[i][j];
   if(l[i]>l[j]&&3n*v[1]>=2n*v[0]){
      const w=v[0]**BigInt(g+h);
      fwA+=w*x*x;fwC+=w*(x-y)**2n;fwD+=w*y*y;
      ok(2n**BigInt(h)*w<=3n**BigInt(h)*l[i]**BigInt(g)*l[j]**BigInt(h),"forward resolved band padded conversion");
      near++;
   }
   gramD+=l[i]**BigInt(g)*l[j]**BigInt(h)*y*y;
 }
 const c=3n**BigInt(h)*gramD,a=2n**BigInt(h)*fwA,b=2n**BigInt(h)*fwC,e=2n**BigInt(h)*fwD;
 ok(e<=c,"weighted spectral guard has no rank or energy cut cost");windows++;
 ok(a+b<=e||(a+b-e)**2n<=4n*a*b,"reverse triangle exact signed changes");squaredTests++;
}
console.log(JSON.stringify({configurationCases,traceCases,reflectCases,windows,near,squaredTests}));

{
let config=0,reflect=0,repack=0,diagonal=0;
for(const N of [8,12,16]){
 const cases=Array.from({length:8},(_,k)=>({f:[BigInt(k-3),BigInt(6-k)],w:[BigInt(k%4-2),BigInt(k%3)],M:0n,Q:0n,J:0n}));
 const dh=(t,s)=>(t+s+N)%N, midpoint=N/2,tF=1,tW=midpoint-1;
 const theta=t=>dh(0,-t),pi=t=>dh(midpoint,-t);
 const copies=t=>[t,theta(t),pi(t),pi(theta(t))];
 const F=copies(tF),W=copies(tW);
 ok(new Set(F).size===4&&new Set(W).size===4,"four distinct supports on the same circle");
 ok(F[0]<N/4&&F[1]>3*N/4&&W[0]>N/4&&W[1]<3*N/4,"purely temporal second reflection geometry");
 for(let j=0;j<2**N;j++){
  const get=t=>(j>>t)&1;
  let b=0;for(let t=0;t<N;t++)b+=Number(get(t)===get((t+1)%N));
  const z=2n**BigInt(b);
  for(const a of cases){
   const fs=F.map(t=>a.f[get(t)]),ws=W.map(t=>a.w[get(t)]);
   a.M+=z*fs.reduce((c,d)=>c*d,1n);a.Q+=z*ws.reduce((c,d)=>c*d,1n);
   a.J+=z*fs[0]*fs[1]*ws[0]*ws[1];config++;
  }
 }
 for(const a of cases){ok(a.J>=0n&&a.M>=0n&&a.Q>=0n&&a.J*a.J<=a.M*a.Q,"exact same-space folded guard estimate");reflect++;}
}
for(let trial=0;trial<180;trial++){
 const n=3+trial%6,k=3+pick(8),k0=1+pick(k),h=2+pick(5),l=Array.from({length:n},()=>BigInt(1+pick(9)));
 const X=matrix(n,()=>BigInt(pick(49)-24));
 const C=matrix(n,(i,j)=>sum(l.map((v,r)=>v**BigInt(h)*X[r][i]*X[r][j])));
 let left=0n,right=0n;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  ok(C[i][j]===C[j][i],"reflection-cluster symmetry");diagonal++;
  left+=(l[i]*l[j])**BigInt(k)*C[i][j]**2n;
  right+=l[i]**BigInt(k0)*l[j]**BigInt(2*k-k0)*C[i][j]**2n;
 }
 ok(left<=right,"same-period four-source norm repacks to fixed gaps on one arc");repack++;
}
console.log(JSON.stringify({config,reflect,repack,diagonal}));
}
