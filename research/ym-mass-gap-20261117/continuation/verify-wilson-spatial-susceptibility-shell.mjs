// node verify-wilson-spatial-susceptibility-shell.mjs
const ok=(v,m='check')=>{if(!v)throw new Error(m)};
const near=(a,b,t=5e-10)=>ok(Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b)),a+' != '+b);
let pathIdentities=0,positiveMonotone=0,spectral=0,kernel=0,hot=0;
for(const a of [2n,3n,5n])for(const d of [2n,4n,6n])for(const b of [1n,2n]){
 if(a*d<=b*b)continue;
 const T=[[a,b],[b,d]],f=[-2n,3n],A=Number(a),D=Number(d),B=Number(b);
 const tr=A+D,delta=Math.hypot(A-D,2*B),la=(tr+delta)/2,lb=(tr-delta)/2;
 const c=(1+(A-D)/delta)/2,s=1-c,off2=c*s*25;
 for(const n of [4,6,8]){
  let Z=0n,M=0n,S=0n,S2=0n;const C=Array(n).fill(0n);
  for(let mask=0;mask<(1<<n);mask++){
   const x=Array.from({length:n},(_,i)=>(mask>>i)&1),scores=x.map(i=>f[i]);
   let w=1n;for(let i=0;i<n;i++)w*=T[x[i]][x[(i+1)%n]];
   const sx=scores.reduce((p,q)=>p+q,0n);
   Z+=w;M+=w*scores[0];S+=w*sx;S2+=w*sx*sx;
   for(let r=0;r<n;r++)C[r]+=w*scores[0]*scores[r];
  }
  ok(S===BigInt(n)*M);pathIdentities++;
  const cN=C.map(x=>Z*x-M*M);
  ok(BigInt(n)*cN.reduce((p,q)=>p+q,0n)===Z*S2-S*S);pathIdentities++;
  for(let r=0;r<=n/2;r++){ok(cN[r]>=0n&&(r===0||cN[r]<=cN[r-1]));positiveMonotone++}
  const m=Number(M)/Number(Z),w0=la**n/(la**n+lb**n),w1=1-w0;
  const A0=c*Number(f[0])+s*Number(f[1])-m,A1=s*Number(f[0])+c*Number(f[1])-m;
  const e=Math.log(la/lb);
  for(let r=0;r<n;r++){
   const g=(Math.exp(-r*e)+Math.exp(-(n-r)*e))/(1+Math.exp(-n*e));
   near(Number(cN[r])/Number(Z)**2,w0*A0**2+w1*A1**2+off2*g);spectral++;
  }
 }
}
for(const N of [4,8,16,32,128,256])for(const w of [0,1e-10,1e-5,1/N,.2,.7,1,8,100]){
 const G=Array.from({length:N},(_,r)=>(Math.exp(-r*w)+Math.exp(-(N-r)*w))/(1+Math.exp(-N*w)));
 const s=G.reduce((x,y)=>x+y,0);
 ok(s>=.25/(w+1/N));if(w===0)near(s,N);
 for(let r=1;r<=N/2;r++)ok(G[r]<=G[r-1]+5e-16);
 if(w>0){near(s,Math.tanh(N*w/2)/Math.tanh(w/2),5e-8)}
 kernel++;
}
// Strictly positive matrix with a gap bounded below and many exact hot doublets.
// Only the two-dimensional vacuum + uniform hot-even block needs diagonalization.
for(const N of [8,12,20,32,64,128,256]){
 const D=2**N,eps=(N+1)**-2,delta=N**-4/(2*D+1),lp=(1+eps)/2,lm=(1-eps)/2;
 const x=1+delta,y=lp+2*D*delta,z=Math.sqrt(2*D)*delta;
 const disc=Math.hypot(x-y,2*z),l0=(x+y+disc)/2,l1=(x+y-disc)/2;
 ok(Math.log(l0/Math.max(l1,lp,lm))>.65);
 const Z=l0**N+l1**N+(D-1)*lp**N+D*lm**N;
 const prob=(D-1)*(lp**N+lm**N)/Z,omega=Math.log(lp/lm);
 ok(prob>.5&&omega>0&&omega<4/N**2);
 const r=N/2;
 const cross=prob*(Math.exp(-r*omega)+Math.exp(-(N-r)*omega))/(1+Math.exp(-N*omega));
 ok(cross>.5);ok(Z<5);hot++;
}
console.log(JSON.stringify({exactPathSusceptibilities:pathIdentities,exactPositivityAndMonotonicity:positiveMonotone,independentBohrChecks:spectral,finitePeriodKernelChecks:kernel,uniformVacuumGapHotControls:hot},null,2));
