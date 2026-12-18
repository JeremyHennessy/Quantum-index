// Run with Node; finite fixtures, not a substitute for the proofs.
const check=(x,m)=>{if(!x) throw Error(m); ++n}; let n=0;
function mul(A,B){return [A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]]}
function expSym(x,y,q){const c=Math.cos(q),s=Math.sin(q),a=Math.exp(-x),b=Math.exp(-y);return [a*c*c+b*s*s,(a-b)*s*c,(a-b)*s*c,a*s*s+b*c*c]}
for(let i=0;i<30;i++)for(let j=0;j<30;j++)for(let k=0;k<20;k++){
  const x=.1+i/30,y=.15+j/30,q=k*Math.PI/39;
  // Stages exp(-A), exp(-B); both Hermitian generators dominate diag(x,y).
  // Rank-one increments to diag(x,y), then analytic symmetric eigenvalues.
  const step=(r,t)=>{const a=x+r*Math.cos(t)**2,d=y+r*Math.sin(t)**2,b=r*Math.sin(t)*Math.cos(t),h=Math.hypot(a-d,2*b),p=.5*Math.atan2(2*b,a-d);return expSym((a+d+h)/2,(a+d-h)/2,p)};
  const U=mul(step(.4,q),step(.7,-q-.2));
  const tr=U.reduce((s,a)=>s+a*a,0),det=Math.abs(U[0]*U[3]-U[1]*U[2]);
  const largest=.5*(tr+Math.sqrt(Math.max(0,tr*tr-4*det*det)));
  check(largest<=Math.exp(-4*Math.min(x,y))+1e-12,'rank-one exterior power');
  check(det<=Math.exp(-2*(x+y))+1e-12,'rank-two exterior power');
  check(tr<=Math.exp(-4*x)+Math.exp(-4*y)+1e-12,'Schatten sum');
}
// Exact polynomial coefficients for two parallel SU(2) links. q represents
// exp(-B/(2 kappa)); independent group integrations enforce equal labels.
for(let cap=1;cap<=40;cap++){
 const phys=new Map(), free=new Map();
 for(let j=0;j<=cap;j++){const e=j*(j+2);phys.set(2*e,1);free.set(e,(j+1)**2);}
 const degrees=new Set([...phys.keys(),...free.keys()]);
 // Since 2e>=e, cumulative coefficient dominance proves evaluation dominance for 0<=q<=1.
 let p=0,f=0;for(const d of [...degrees].sort((a,b)=>a-b)){p+=phys.get(d)||0;f+=free.get(d)||0;check(f>=p,'projected two-link trace domination');}
}
// Independent exact-enumeration finite spectral shell inequality.
for(let a=1;a<=16;a++) for(let b=1;b<=16;b++) for(let l=0;l<7;l++){
  const E=[0,a,a+b], w=E.map(e=>Math.exp(-e/9)),total=w.reduce((x,y)=>x+y);
  // FQ = 3Q, Q is the rank-one projection onto normalized (1,2,2).
  const v=[1/3,2/3,2/3];let s=0,p=0;
  for(let i=0;i<3;i++){p+=w[i]*v[i]**2;for(let j=0;j<3;j++)if(E[j]-E[i]>0&&E[j]-E[i]<=l)s+=w[i]*9*v[i]**2*v[j]**2;}
  check(s/total<=9*p/total+1e-13,'all-energy mass bound');
}
console.log(n);
