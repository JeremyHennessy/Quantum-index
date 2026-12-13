import assert from "node:assert/strict";

const close=(a,b,tol=2e-11)=>assert.ok(Math.abs(a-b)<=tol*(1+Math.abs(a)+Math.abs(b)),[a,b]);
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const abs=a=>Math.hypot(...a);
const cx=x=>[x,0];
const conj=x=>[x[0],-x[1]];
const Z=(x,p)=>x.reduce((s,t)=>s+t**p,0);
const d=(a,b)=>Math.hypot(...a.flatMap((r,i)=>r.map((v,j)=>abs(add(v,mul(cx(-1),b[i][j]))))));
const op=(l,U,n,t)=>U.map((r,i)=>r.map((_,j)=>l.reduce((s,x,k)=>x===0?s:add(s,mul(cx(x**n*U[i][k]*U[j][k]),[Math.cos(t*Math.log(x)),Math.sin(t*Math.log(x))])),cx(0))));
const tr=(a,b)=>a.reduce((s,r,i)=>r.reduce((s,x,j)=>add(s,mul(x,b[j][i])),s),cx(0));
const prod=(a,b)=>a.map((r,i)=>r.map((_,j)=>r.reduce((s,x,k)=>add(s,mul(x,b[k][j])),cx(0))));
const Id=[[1,0,0],[0,1,0],[0,0,1]];
const diag3=(a,b,c)=>[a,b,c].map((x,i)=>Id[i].map(t=>t*x));
const proj=(a)=>a.map((x,i)=>a.map((y,j)=>x*y));
const Swap=[[0,0,0],[0,0,1],[0,1,0]].map(row=>row.map(cx));
const Y=[[1,0,0],[0,0,1],[0,-1,0]].map(row=>row.map(cx));
const Adj=Y.map((r,i)=>r.map((_,j)=>conj(Y[j][i])));
const K=[[0,0,1],[0,1,0],[1,0,0]].map(row=>row.map(cx));
const J=[[1,0,0],[0,0,1],[0,1,0]].map((row,i)=>row.map((x,j)=>x ? [Math.cos(i+j),Math.sin(i+j)] : cx(0)));
const c=(l,U,n,u,F,G)=>mul(cx(1/Z(l,2*n)),tr(prod(op(l,U,n,u),F),prod(op(l,U,n,-u),G)));
const expect=(l,U,n,u,F,G)=>{
  const Ft=prod(prod(U.map((r,i)=>r.map((_,j)=>cx(U[j][i]))),F),U.map(r=>r.map(cx)));
  const Gt=prod(prod(U.map((r,i)=>r.map((_,j)=>cx(U[j][i]))),G),U.map(r=>r.map(cx)));
  let z=cx(0);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++) {
    if(!l[i]||!l[j])continue;
    const a=u*(Math.log(l[i])-Math.log(l[j])),w=(l[i]*l[j])**n/Z(l,2*n);
    z=add(z,mul([w*Math.cos(a),w*Math.sin(a)],mul(Ft[i][j],Gt[j][i])));
  }
  return z;
};
let hs=0, traces=0, kernels=0;
for(const x of [0.42,0.71,0.92])for(const y of [0.07,0.19])for(const theta of [0.14,0.61,1.11])for(const e of [0.02,0.28,1]) {
 const l=[1,x,y], D=proj([0,Math.sqrt(x)*Math.cos(theta),Math.sqrt(y)*Math.sin(theta)]).map(r=>r.map(v=>e*v));
 const a=x-D[1][1],b=-D[1][2],q=y-D[2][2];
 const gap=Math.hypot(a-q,2*b), j=Math.atan2(2*b,a-q)/2;
 const h=[1,(a+q+gap)/2,e===1?0:(a+q-gap)/2];
 const U=[[1,0,0],[0,Math.cos(j),-Math.sin(j)],[0,Math.sin(j),Math.cos(j)]];
 const chk=op(h,U,1,0), expected=diag3(...l).map((r,i)=>r.map((v,k)=>cx(v-D[i][k])));
 close(d(chk,expected),0); if(e===1)kernels++;
 const defect=D[1][1]+D[2][2];
 for(const n of [1,2,4,8])for(const u of [0,0.7,3,17,65]) {
   const za=Z(l,2*n),zc=Z(h,2*n),delta=defect/za**(1/(2*n));
   const a0=d(op(l,Id,n,0),op(h,U,n,0));
   const au=d(op(l,Id,n,u),op(h,U,n,u)),L=Math.hypot(1,u/n);
   assert.ok(au<=L*a0+1e-11); assert.ok(a0<=n*delta*Math.sqrt(za)+1e-11);
   assert.ok(1-zc/za<=2*n*delta+1e-11); hs++;
   for(const [F,G] of [[Y,Adj],[K,J],[Swap,Swap]]) {
     const t1=c(l,Id,n,u,F,G),t2=c(h,U,n,u,F,G);
     close(abs(add(t1,mul(cx(-1),expect(l,Id,n,u,F,G)))),0);
     close(abs(add(t2,mul(cx(-1),expect(h,U,n,u,F,G)))),0);
     assert.ok(abs(add(t1,mul(cx(-1),t2))) <= Math.min(2,2*delta*(Math.hypot(n,u)+n))+1e-11);
     traces++;
   }
 }
}
let controls=0;
for(const n of [1,4,16])for(const a of [0.125,0.5,1])for(const e of [1e-3,1e-4,1e-5,1e-6])for(const v of [0,1]) {
  const lambda=Math.exp(-a*0.125),x=lambda*Math.exp(-a*e*v),z=lambda*Math.exp(-a*e*(v+1)),mu=lambda*(a*e)**2;
  const p=(x-z)/(x-mu),w=Math.sqrt(x*(1-p)/z),d0=x*p+mu*(1-p);
  close(x*(1-p)+mu*p,z); close(d0,x+mu-z);
  const za=1+lambda**(2*n)+x**(2*n)+mu**(2*n),zc=1+lambda**(2*n)+z**(2*n);
  const hinge=d0/za**(1/(2*n))/(a*e);
  const pa=(lambda*x)**n/za,pb=w*w*(lambda*z)**n/zc;
  assert.ok(hinge>0.48 && hinge<1.02);
  assert.ok(Math.abs(pa-pb)<0.005 && pa>0.005 && pb>0.005);
  // Unit smooth window supported inside (1/2,3/2) on omega/e.
  // v=1: original line is in, edited is out; v=0: zero is out, edited is in.
  const bump=y=>Math.abs(y-1)>=0.45?0:Math.exp(1-1/(1-((y-1)/0.45)**2));
  const freqA=Math.log(lambda/x)/a/e, freqC=Math.log(lambda/z)/a/e;
  const muA=pa*(bump(freqA)+bump(-freqA)),muC=pb*(bump(freqC)+bump(-freqC));
  close(freqA,v,1e-9); close(freqC,v+1,1e-9);
  assert.ok(Math.abs(muA-muC)>0.005);
  close(muA,v===1?pa:0); close(muC,v===0?pb:0);
  const GpiA=2*pa*Math.cos(Math.PI*freqA),GpiC=2*pb*Math.cos(Math.PI*freqC);
  assert.ok(Math.abs(GpiA-GpiC)>0.02);controls++;
}
console.log(JSON.stringify({hs, traces, kernels, hard_cut_frequency_controls:controls}));
