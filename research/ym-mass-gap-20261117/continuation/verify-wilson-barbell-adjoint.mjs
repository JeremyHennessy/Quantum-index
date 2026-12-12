// node verify-wilson-barbell-adjoint.mjs
// Exact character-polynomial tests and independent numerical Haar checks.
const assert=(q,msg='assertion failed')=>{if(!q)throw Error(msg)};
const close=(a,b,t=2e-12)=>assert(Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b)),a+' != '+b);
function add(a,b,s=1n){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+s*(b[i]??0n))}
function prod(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
const P=[[1n],[0n,1n]];for(let n=1;n<128;n++)P.push(add([0n,...P[n]],P[n-1],-1n));
let exact=0;
for(let n=0;n<=64;n++){
 let c=[];for(let k=0;k<=n;k++)c=add(c,P[2*k]);
 assert(c.every((v,i)=>v===prod(P[n],P[n])[i]));
 exact+=c.length;
}
const l=28,C=n=>n*(n+2),vec=f=>Array.from({length:l},(_,n)=>f(n));
function I(n,b){let term=1;for(let i=1;i<=n;i++)term*=b/(2*i);let s=term;
 for(let k=1;k<500;k++){term*=b*b/(4*k*(k+n));s+=term;if(term<=Number.EPSILON*s)break}return s}
function native(b,p,k){const coeff=vec(n=>I(n+1,b));
 const r0=I(2,b)/coeff[0];
 return [coeff.map(a=>(a/coeff[0])**p),coeff.map((a,n)=>-(b*b/k)*(I(n+2,b)/a-r0+n/b))]}
function heat(t,k){return [vec(n=>Math.exp(-t*C(n)/2)),vec(n=>-C(n)/(2*k))]}
function data(L,R,B){
 const [w,a]=L,[v,c]=R;
 const t=(z,f,k)=>z.slice(k).reduce((s,v,i)=>s+v*f(k+i),0);
 const entries=vec(k=>{
  if(2*k>=l)return null;
  const u=t(w,()=>1,k),v0=t(v,()=>1,k);return [B[2*k]*u*v0,t(w,i=>a[i],k)/u,t(v,i=>c[i],k)/v0];
 }).filter(Boolean);
 const Z=entries.reduce((s,e)=>s+e[0],0);
 const mom=f=>entries.reduce((s,[w,a,b])=>s+w*f(a,b),0)/Z;
 let cov=0;
 for(let i=0;i<entries.length;i++)for(let j=i+1;j<entries.length;j++){
  const [w,a,b]=entries[i], [v,c,d]=entries[j];
  cov+=w*v*(a-c)*(b-d)/(Z*Z)
 }
 return {Z,meanA:mom(a=>a),meanB:mom((_,b)=>b),prod:mom((a,b)=>a*b),cov,entries}
}
function direct(L,R,B){
 const N=36,q=Array.from({length:N},(_,i)=>{
  const x=(i+1)*Math.PI/(N+1),s=Math.sin(x);
  return [2*s*s/(N+1),vec(n=>Math.sin((n+1)*x)/s)]
 });
 const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 const endpoint=([w,f],x)=>[dot(w,x.map(a=>a*a)),dot(w.map((a,i)=>a*f[i]),x.map(a=>a*a))];
 const z=[0,0,0,0];
 for(const [v,x] of q){const [a,ap]=endpoint(L,x);
 for(const [w,y] of q){const [b,bp]=endpoint(R,y),m=v*w*dot(B,x.map((v,i)=>v*y[i]));
 z[0]+=m*a*b;z[1]+=m*ap*b;z[2]+=m*a*bp;z[3]+=m*ap*bp
 }}
 return [z[0],z[1]/z[0],z[2]/z[0],z[3]/z[0]]
}
let quadrature=0,strict=0,sharp=0,refinement=0;
for(const b of [2,3,5,8])for(const c of [2.5,4,7])for(const t of [2,4,7]){
 const L=native(b,4,b/20),R=native(c,5,c/20),B=native(4,t,4/20)[0],d=data(L,R,B);
 const e=direct(L,R,B);[d.Z,d.meanA,d.meanB,d.prod].forEach((x,i)=>{close(x,e[i]);quadrature++});
 assert(d.cov>0);strict++;
 close(d.cov,e[3]-e[1]*e[2]);
 for(const k of [L[1],R[1]])assert(k.every((x,i)=>i===0||x<k[i-1]));
 const proj=B.map((x,i)=>i===0||i%2===1?x:0);
 close(data(L,R,proj).cov,0); // remove even nontrivial labels; odd cannot carry the mark.
}
for(const t0 of [.25,.75,2])for(const t1 of [.3,1,2.7]){
 const L=heat(t0,2),R=heat(t1,3);
 const h=[1,.8,...vec(()=>0)].slice(0,l);
 close(data(L,R,h).cov,0); // fundamental-only bridge, even endpoints.
 for(const t of [2,3,4,6]){
  const d=data(L,R,heat(t,1)[0]);
  const [[w0,a0,b0],[w1,a1,b1]]=d.entries;
  const lower=w0*w1*(a0-a1)*(b0-b1)/(d.Z*d.Z);
  assert(d.cov>=lower && (d.cov-lower)/Math.exp(-12*t)<10);sharp++;
 }
}
for(const [lp,rp,bp] of [[1,2,1],[2,2,2],[1,3,2]]){
 const lim=data(heat(lp,2),heat(rp,3),heat(bp,1)[0]).cov;
 let prior=Infinity;
 for(const b of [8,16,32,64,128]){
  const cur=data(native(b,lp*b,2),native(3*b/2,rp*3*b/2,3),native(b,bp*b,2)[0]).cov;
  const err=Math.abs(cur-lim);
  assert(err<prior && b*err<.03);prior=err;refinement++;
 }
}
console.log(JSON.stringify({exactPolynomialCoefficients:exact,nativeHaarMoments:quadrature,positiveNativeCovariances:strict,adjointSharpness:sharp,refinement},null,2));
