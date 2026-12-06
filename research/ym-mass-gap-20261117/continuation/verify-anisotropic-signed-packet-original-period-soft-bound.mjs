// Geometry and finite-trace diagnostics for the signed antipodal bridge bound.
let n=0;const ck=x=>{if(!x)throw Error("failure "+n);n++};
for(let m=1;m<=12;m++)for(let L=4;L<=36;L+=2)for(let off=0;off<m;off++)for(let h=1;h<m*L/2;h++){
 const first=Math.floor(off/m),last=Math.ceil((off+h)/m);
 const center=L/2, enclosure=Math.max(0,L/2-Math.ceil(h/m)-2);
 // For these equal contiguous supports the minimum circular distance takes
 // one of the two opposite endpoints, or zero if they overlap.
 const actual=Math.max(0,center-(last-first));
 ck(last-first<=Math.ceil(h/m)+1); ck(actual>=enclosure);
}
const dl=(i,j,M)=>Math.min(Math.abs(i-j),M-Math.abs(i-j));
for(let L=4;L<=18;L+=2)for(let w=0;w<=L/2;w++)
 for(let i=0;i<=w;i++)for(let j=0;j<=w;j++) ck(dl(i,(j+L/2)%L,L)>=L/2-w);
for(let N=6;N<=32;N+=2)for(let h=1;h<N/2;h++){
 const p=N/2-h,l=[1,3/4,1/2,1/4];
 const X=[[0,3,1,-4],[3,2,-5,1],[1,-5,3,2],[-4,1,2,-4]];
 const Y=[[7,-1,9,2],[-1,-3,4,-3],[9,4,-2,1],[2,-3,1,7]];
 const F=X.map((r,i)=>r.map((v,j)=>(v-2*Y[i][j])/64)); // signed self-adjoint mark
 const Z=l.reduce((a,b)=>a+b**N,0);
 const mu=F.reduce((s,r,i)=>s+r.reduce((a,v,j)=>a+(i===j?l[i]**(N-h)*v:0),0),0)/Z;
 const B=F.map((r,i)=>r.map((v,j)=>v-(i===j?mu*l[i]**h:0)));
 const ay=F.reduce((s,r,i)=>s+r.reduce((a,v,j)=>a+(l[i]*l[j])**p*v*v,0),0)/Z-mu*mu;
 const ayc=B.reduce((s,r,i)=>s+r.reduce((a,v,j)=>a+(l[i]*l[j])**p*v*v,0),0)/Z;
 ck(Math.abs(ay-ayc)<1e-13);
 for(const d of [.01,.4,.8,2]) {
  let x=0,y=0;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
   const gap=Math.log(l[i]/l[j]);
   if(gap>d)continue;
   x+=l[i]**(2*p)*B[i][j]**2/Z;
   y+=(l[i]*l[j])**p*B[i][j]**2/Z;
  }
  ck(x<=Math.exp(p*d)*y+1e-14);
  ck(x<=Math.exp(p*d)*ayc+1e-14);
 }
}
console.log({checks:n});
