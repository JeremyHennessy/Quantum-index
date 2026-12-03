// Exact bigint algebra. This checks the sector and Gram formulas, not SU(2) integration.
const chi=(t,q)=>((t&q&1)+((t&q)>>1&1)+((t&q)>>2&1))%2?-1n:1n;
const mul=(x,y)=>x*y;
const S=x=>x.reduce((a,b)=>a+b,0n);
const A=[...Array(8).keys()];
let checks=0, lost=0;
for(let seed=1;seed<=36;seed++){
 const h=Array.from({length:16},(_,i)=>BigInt(i===0?60:(i*13+seed*31)%11-5));
 const a=Array.from({length:16},(_,i)=>BigInt((i*i*7+seed*i*17+seed)%31-15));
 const Q=Array.from({length:16},(_,i)=>((i+seed)%3===0?0:i%8));
 const z=S(h.map(x=>x*x)), m=S(h.map((x,i)=>x*a[i]));
 const u=a.map((x,i)=>z*x-m*h[i]); // globally centered; extra factor z clears denominators.
 const H=A.map(q=>S(h.map((x,i)=>Q[i]===q?x*x:0n)));
 const B=A.map(q=>S(u.map((x,i)=>Q[i]===q?x*x:0n)));
 const C=A.map(q=>S(u.map((x,i)=>Q[i]===q?x*h[i]:0n)));
 if(S(C)!==0n)throw Error("center");
 const ft=x=>A.map(t=>S(x.map((v,q)=>chi(t,q)*v)));
 const [Zt,Bt,Ct]=[H,B,C].map(ft);
 const G=A.map(t=>A.map(v=>Zt[t]*Bt[v]+Zt[v]*Bt[t]-2n*Ct[t]*Ct[v]));
 if(Zt.some(x=>x<=0n))throw Error("positive twisted partition fixture");
 let outside=0n;
 for(const q of A)for(const r of A){
  const predicted=H[q]*B[r]+H[r]*B[q]-2n*C[q]*C[r];
  const actual=S(A.map(t=>S(A.map(v=>chi(t,q)*chi(v,r)*G[t][v]))));
  const wedge=S(h.map((x,i)=>Q[i]===q?S(h.map((y,j)=>Q[j]===r?(x*u[j]-y*u[i])**2n:0n)):0n));
  if(actual!==64n*predicted||wedge!==predicted||predicted<0n)throw Error("mixed Fourier");
  if(q!==0||r!==0)outside+=wedge;
  if(q===r&&q!==0&&wedge>0n)lost++;
  checks++;
 }
 const w=S(B.slice(1)), w0=B[0], pi=S(H.slice(1)), cw=S(C.slice(1));
 if(outside!==2n*(z*w+pi*w0+cw*cw)||outside<2n*z*w||outside>2n*(z*w+pi*(w+w0)))throw Error("tail");
 checks++;
}
if(lost===0)throw Error("need XOR alias examples");
// Sharp zero-flux adversary: v=(T,0,1), centered u=(0,T,0), q=(0,0,1).
// W_0 ->1 while pi_w ->0 after common denominator T²+1.
for(const T of [10n,100n,1000n]){
 if((T*T)*100n <= 95n*(T*T+1n))throw Error("trivial sector remains");
}
console.log(JSON.stringify({checks,nonzero_same_winding_hidden_by_XOR:lost,small_flux_controls:3}));
