// Run: node verify-paper-i-original-action-marks-2026-12-14.mjs
// Deterministic arithmetic controls; not a lattice Monte Carlo or numerical proof.
let seed=0x5338a19e; const u=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)+.5)/2**32;
const check=(p,s)=>{if(!p)throw Error(s)};
const I=[1,0,0,0], m=([a,b,c,d],[p,q,r,s])=>[a*p-b*q-c*r-d*s,a*q+b*p+c*s-d*r,a*r+c*p+d*q-b*s,a*s+d*p+b*r-c*q];
const inv=([a,b,c,d])=>[a,-b,-c,-d], v=q=>q.reduce((s,x,i)=>s+(x-I[i])**2,0)/2;
const prod=xs=>xs.reduce(m,I);
const rho=()=>{const y=Array.from({length:4},()=>2*u()-1);return y.map(x=>x/Math.hypot(...y));};
let witness=0, source=0, budget=0;
const d=.03, thetaMax=d/192, hBound=1/6;
for(let i=0;i<2048;i++){
 const lo=Array.from({length:4},rho), hi=Array.from({length:4},rho), h=rho(), g=rho();
 const edited=hi.slice(); edited[0]=m(h,hi[0]);
 const faces=[v(prod(lo)),v(prod(hi)),...edited.map((x,j)=>v(m(x,inv(lo[j]))))];
 const W=faces.reduce((a,b)=>a+b,0);
 check(W+1e-12>=hBound*v(h),"six face chord witness");witness++;
 const f=m(hi[0],inv(lo[0])), fe=m(edited[0],inv(lo[0]));
 check(v(f)<=2*v(fe)+2*v(h)+1e-12,"one-occurrence reverse chord");source++;
 check(v(f)<=2*v(m(m(h,f),inv(g)))+4*(v(h)+v(g))+1e-12,"two noncommuting edits reverse chord");source++;
 const t=thetaMax*u();
 check(-W+t*v(f)<=-(1-d)*W+2*t*v(fe)-d*hBound*v(h)/2+1e-12,"weighted witness with source crossing");budget++;
}
const mult=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
const adj=a=>[a[0],a[2],a[1],a[3]];
const tr=a=>a[0]+a[3];
const norm=(a,p)=>{const x=mult(adj(a),a), c=tr(x)/2,h=Math.hypot((x[0]-x[3])/2,x[1]);return ((c+h)**(p/2)+Math.max(0,c-h)**(p/2))**(1/p);};
let legs=0, words=0;
for(let i=0;i<120;i++){
 const n=3+i%4, a=[];
 let debit=1;
 for(let j=0;j<n;j++){
   const L=[u(),u(),u(),u()], R=[u(),u(),u(),u()], t=6*u(), s=u();
   const C=[s*Math.cos(t),-s*Math.sin(t),s*Math.sin(t),s*Math.cos(t)];
   const A=mult(mult(adj(L),C),R), d=norm(L,2*n)*norm(R,2*n);
   check(norm(A,n)<=d+1e-12,"asymmetric half-factor estimate");legs++;
   a.push(A);debit*=d;
 }
 check(Math.abs(tr(a.reduce(mult)))<=debit+1e-11,"full heterogeneous fixed-period estimate");words++;
}
check(v(I)===0 && v([-1,0,0,0])===2,"group normalization");
check(v(m([-1,0,0,0],[-1,0,0,0]))===0 && v([-1,0,0,0])>0,"edited action alone cannot bound original action");
console.log(JSON.stringify({witness,source,budget,legs,words,editedZeroAdverse:true}));
