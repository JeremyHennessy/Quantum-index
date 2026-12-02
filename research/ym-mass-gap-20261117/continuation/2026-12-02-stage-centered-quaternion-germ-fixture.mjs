// A finite-germ identity check at random quaternion connector data.
const add=(a,b)=>a.map((x,i)=>x+b[i]), sc=(a,s)=>a.map(x=>x*s);
const norm=a=>Math.hypot(...a), unit=a=>sc(a,1/norm(a)), conj=([w,...v])=>[w,...sc(v,-1)];
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
const mul=([w,...a],[z,...b])=>[w*z-a.reduce((s,x,i)=>s+x*b[i],0),...add(add(sc(b,w),sc(a,z)),cross(a,b))];
const zero=[0,0,0], ident=[1,0,0,0];
const exp=v=>{const r=norm(v);return [Math.cos(r),...sc(v,r?Math.sin(r)/r:1)]};
const log=([w,...v])=>{const r=norm(v);return sc(v,r?Math.atan2(r,w)/r:1)};
const sum=a=>a.reduce(add,zero);
const mean=(a,w)=>a.map((v,i)=>sc(v,w[i])).reduce(add);
let seed=191222,count=0,maxScaledError=0;
const u=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
const v=()=>Array.from({length:3},()=>2*u()-1);
for(let q=0;q<96;q++){
  const w=[.1,.2,.3,.4], fx=w.map(v),fy=w.map(v),gx=w.map(v),gy=w.map(v);
  const X=w.map(()=>[v(),v(),v()]),Y=w.map(()=>[v(),v(),v()]),Z=v();
  const xa=X.map(sum), ya=Y.map(sum), lin=mean(xa,w);
  const xc=fx.map(f=>add(f,sc(mean(fx,w),-1))),yc=fy.map(f=>add(f,sc(mean(fy,w),-1)));
  const B=mean(X.map((a,i)=>sum([cross(a[0],a[1]),cross(a[0],a[2]),cross(a[1],a[2]),
                          cross(xc[i],xa[i]),sc(cross(add(xc[i],xa[i]),yc[i]),-1)])),w);
  const totalLin=add(lin,Z), totalQuad=sum([mean(ya,w),B,cross(Z,lin)]);
  for(const t of [1e-3,5e-4]){
    const e=(a,b)=>exp(add(sc(a,t),sc(b,t*t)));
    const F=fx.map((a,i)=>e(a,gx[i])), H=fy.map((a,i)=>e(a,gy[i]));
    const G=conj(unit(mean(F,w))), K=conj(unit(mean(H,w)));
    const U=X.map((a,i)=>a.map((b,j)=>e(b,Y[i][j])).reduce(mul,ident));
    const C=F.map((f,i)=>[mul(G,f),U[i],conj(mul(K,H[i]))].reduce(mul,ident));
    const trueLog=log(mul(exp(sc(Z,t)),unit(mean(C,w))));
    const err=norm(add(trueLog,sc(add(sc(totalLin,t),sc(totalQuad,t*t)),-1)))/(t*t*t);
    if(err>70)throw Error("unexpected quadratic error "+err);
    maxScaledError=Math.max(maxScaledError,err);count++;
  }
}
console.log(count+" centered quaternion germ checks; max scaled residual "+maxScaledError+".");
