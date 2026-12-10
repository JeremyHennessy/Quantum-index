// Geometry, Haar coefficient, independent 2x2 diagonalization and guards.
// Node.js: node verify-wilson-magnetic-derivative-low-band.mjs
const fail=(x,m)=>{if(!x)throw Error(m)};
const close=(a,b)=>Math.abs(a-b)<1e-10*Math.max(1,Math.abs(a),Math.abs(b));
const L=7,dirs=[0,1,2],vs=[];
for(let z=0;z<L;z++)for(let y=0;y<L;y++)for(let x=0;x<L;x++)vs.push([x,y,z]);
const move=(v,i,k=1)=>v.map((x,j)=>j===i?(x+k)%L:x);
const edge=(v,i)=>v.join(',')+':'+i;
const face=(v,i,j)=>[edge(v,i),edge(v,j),edge(move(v,i),j),edge(move(v,j),i)];
const all=vs.flatMap(v=>[[0,1],[0,2],[1,2]].map(([i,j])=>face(v,i,j)));
const xor=(...fs)=>{const s=new Set;for(const f of fs)for(const e of f)s.has(e)?s.delete(e):s.add(e);return s;};
let geometries=0;
for(const v of vs)for(const i of dirs)for(const j of dirs.filter(k=>k!==i)){
 const [f0,f1,f2]=[0,1,2].map(n=>face(move(v,i,n),i,j));
 const A=xor(f0,f2),B=xor(f0,f1,f2),e=f1.slice().sort().join('|');
 const half=A=>all.filter(f=>f.filter(k=>A.has(k)).length===2).map(f=>f.slice().sort().join('|'));
 fail(A.size===8&&B.size===8,'occupation');
 fail(half(A).length===1&&half(A)[0]===e&&half(B).length===1&&half(B)[0]===e,'unique edge parity toggle');
 fail([...A].filter(k=>k.endsWith(':'+i)).length===4&&[...B].filter(k=>k.endsWith(':'+i)).length===6,'kinetic detuning');
 geometries++;
}
// +/- coordinate axes on S^3 integrate constants and degree-two moments exactly.
const qs=dirs.concat(3).flatMap(i=>[-1,1].map(s=>[0,0,0,0].map((_,j)=>i===j?s:0)));
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
let hv=0;
for(const q of qs)for(const r of qs)for(const z of qs)hv+=16*q[0]*r[0]*z[0]*mul(mul(q,r),z)[0]/2;
hv/=qs.length**3;
fail(hv===1/8,'magnetic coefficient');
// Numerical eigenvectors, independent of the gap and source formulas.
let slopes=0, maxerr=0;
for(const alpha of [0,.01,.125,.5,1,2,5]){
 const v=hv,x=6*alpha,y=9*alpha,S=[[x,v],[v,y]];
 const [hi,lo]=[(x+y+Math.hypot(x-y,2*v))/2,(x+y-Math.hypot(x-y,2*v))/2];
 const ev=l=>{let u=[v,l-x],n=Math.hypot(...u);return u.map(a=>a/n);};
 const [u,w]=[ev(hi),ev(lo)],entry=M=>w[0]*(M[0][0]*u[0]+M[0][1]*u[1])+w[1]*(M[1][0]*u[0]+M[1][1]*u[1]);
 for(const [c,d] of [[1,0],[1,1],[1,-1],[-2,3],[0,1]]){
   const v2=entry([[d*x,c*v],[c*v,d*y]])**2;
   const target=(c-d)**2*v*v*(x-y)**2/((x-y)**2+4*v*v);
   maxerr=Math.max(maxerr,Math.abs(v2-target));
   fail(close(v2,target)&&close(entry(S),0),'direction');
   if(alpha===1&&c===1&&d===0)fail(close(v2,9/580)&&close(hi-lo,Math.sqrt(145)/4),'claimed constants');
   slopes++;
 }
}
// Same upper bound via direct original-period spectral weights over unrelated energies.
let guards=0;
for(const beta of [16,32,128,512]) for(const scale of [1,16,64])for(const p of [0,1,2,4,7,16]){
 const a=1/beta,N=6*beta,h0=beta/2,h=2*h0+1,t=2*h0*a;
 const E=Array.from({length:7},(_,i)=>scale*i*i/5),lambda=E.map(e=>Math.exp(-a*e));
 const norm=N=>lambda.reduce((s,x)=>s+x**N,0);
 const sup=p?(p/(Math.E*t))**p:1;
 let s=0;
 for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){
   const w=lambda[i]**(N-2*h)*(lambda[i]**h0*lambda[j]**h0)**2/(E.length**2*norm(N));
   const w2=lambda[i]**(N-2)*Math.exp(-t*(E[j]-E[i]))/(E.length**2*norm(N));
   fail(close(w,w2),'guard algebra');
   s+=w*(E[j]-E[i])**p;
 }
 fail(s<=norm(N-2)/norm(N)*sup*(1+1e-9),'whole-positive moment bound');
 guards++;
}
console.log(JSON.stringify({geometries,face_comparisons:geometries*2*all.length,haar_nodes:qs.length**3,haar_coefficient:hv,direction_checks:slopes,max_squared_entry_error:maxerr,positive_moment_checks:guards}));
