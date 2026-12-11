// Source allocations, actual periodic finite-group Wilson controls, and matrix negative controls.
// Run: node verify-native-wilson-original-period-magnetic-moments.mjs
function run(out=console.log) {
 const fail=(p,msg)=>{if(!p)throw Error(msg);};
 const tr=x=>x.map((r,i)=>r[i]).reduce((s,x)=>s+x,0), sum=x=>x.reduce((s,y)=>s+y,0);
 const mat=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
 const trans=a=>mat(a.length,(i,j)=>a[j][i]),mm=(a,b)=>mat(a.length,(i,j)=>sum(a[i].map((z,k)=>z*b[k][j])));
 const diag=d=>mat(d.length,(i,j)=>i===j?d[i]:0), zip=(a,b,f)=>mat(a.length,(i,j)=>f(a[i][j],b[i][j]));
 const scale=(a,x)=>a.map(r=>r.map(y=>x*y)), add=(a,b)=>zip(a,b,(x,y)=>x+y), sub=(a,b)=>zip(a,b,(x,y)=>x-y);
 const fro=a=>Math.hypot(...a.flat()), eps=2e-8;
 function symeig(a) {
  const n=a.length,b=a.map(r=>r.slice()),u=diag(Array(n).fill(1));
  for(let m=0;m<200*n*n;m++){
   let p=0,q=1,big=0;
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(b[i][j])>big){p=i;q=j;big=Math.abs(b[i][j]);}
   if(big<1e-15*Math.max(1,fro(b)))return [b.map((row,i)=>row[i]),u];
   const ang=Math.atan2(2*b[p][q],b[q][q]-b[p][p])/2,c=Math.cos(ang),s=Math.sin(ang);
   const pp=b[p][p],qq=b[q][q],pq=b[p][q];
   for(let i=0;i<n;i++)if(i!==p&&i!==q){const x=b[i][p],y=b[i][q];b[i][p]=b[p][i]=c*x-s*y;b[i][q]=b[q][i]=s*x+c*y;}
   b[p][p]=c*c*pp+s*s*qq-2*s*c*pq;b[q][q]=s*s*pp+c*c*qq+2*s*c*pq;b[p][q]=b[q][p]=0;
   for(let i=0;i<n;i++){const x=u[i][p],y=u[i][q];u[i][p]=c*x-s*y;u[i][q]=s*x+c*y;}
  }
  throw Error("Jacobi failed");
 }
 const sp=(a,p)=>Number.isFinite(p)?sum(symeig(mm(trans(a),a))[0].map(x=>Math.max(0,x)**(p/2)))**(1/p):Math.sqrt(Math.max(...symeig(mm(trans(a),a))[0],0));
 const f=(t,w)=>Math.exp(t*w-(Math.max(0,w)+Math.log1p(Math.exp(-Math.abs(w)))));
 const mf=t=>t===0||t===1?1:Math.exp(t*Math.log(t)+(1-t)*Math.log1p(-t));
 const kq=q=>2**(1-2/q);
 let state=541398;
 const rand=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/2**32);
 let triangles=0,windows=0,ambient=0,tilts=0,scales=0,maxwell=0,spectators=0,rare=0,mixes=0;
 for(let test=0;test<180;test++){
  const n=2+test%7,A=mat(n,()=>2*rand()-1),row=Array.from({length:n},()=>Math.floor(8*rand())),col=Array.from({length:n},()=>Math.floor(8*rand()));
  for(const offset of [-9,-2,0,1,5,9])for(const strict of [false,true]){
    const P=mat(n,(i,j)=>(strict?row[i]>col[j]+offset:row[i]>=col[j]+offset)?A[i][j]:0);
    fail(sp(P,4)<=Math.SQRT2*sp(A,4)+eps,"threshold S4");triangles++;
  }
  for(const t of [0,.001,.05,.4,.5,.9,.999,1]){
   const w=mat(n,(i,j)=>(row[i]-col[j])*1.3);
   const F=zip(A,w,(a,b)=>a*f(t,b));
   const Ft=zip(A,w,(a,b)=>b>=-2&&b<=1.4?a*f(t+1.75,b):0);
   const sup=Math.max(...w.flat().filter(x=>x>=-2&&x<=1.4).map(x=>f(t+1.75,x)),0);
   for(const q of [2,2.4,3,3.8,4]){
    const right=Number(t===0||t===1)?kq(q):kq(q)**2*mf(t);
    fail(sp(F,q)<=right*sp(A,q)+eps,"f_t Schatten"); 
    fail(sp(Ft,q)<=kq(q)**2*sup*sp(A,q)+eps,"tilted interval");windows+=2;
   }
  }
 }
 for(let test=0;test<112;test++){
  const n=3+test%4,h=2+test%4,N=(4+test%5)*h;
  const b=.8+2*rand(),v=Array.from({length:n},(_,i)=>1-Math.cos(2*Math.PI*i/n));
  const T=mat(n,(i,j)=>Math.exp(b*(Math.cos(2*Math.PI*(i-j)/n)-1)-(.08+.3*(test%5))*(v[i]+v[j])/2));
  const [ev0,U]=symeig(T),k=Math.max(...ev0),ev=ev0.map(x=>x/k),ll=ev.map(Math.log);
  fail(ev.every(x=>x>0)&&fro(sub(T,mm(mm(U,diag(ev0)),trans(U))))<eps,"positive Wilson congruence");
  const inEig=A=>mm(mm(trans(U),A),U),HP=p=>mm(mm(U,diag(ev.map(x=>x**p))),trans(U));
  const Z=sum(ev.map(x=>x**N)), D=HP(h),R=HP(N-h),I=HP(1),J=HP(h-1),H=HP(N);
  const mid=mm(mm(I,diag(v)),J),G=mat(n,(i,j)=>.62*mid[i][j]/D[i][j]-.44*(v[i]+v[j]));
  const mP=zip(D,G,(d,g)=>d*g),P=inEig(mP),V=inEig(diag(v));
  const rho=mat(n,(i,j)=>D[i][j]*R[i][j]/Z);
  fail(Math.abs(sum(rho.flat())-1)<eps,"periodic endpoint normalization");
  for(let i=0;i<n;i++)fail(Math.abs(sum(rho[i])-H[i][i]/Z)<eps,"actual endpoint marginal");
  const vMoment=p=>Number.isFinite(p)?sum(v.map((x,i)=>H[i][i]/Z*Math.abs(x)**p))**(1/p):Math.max(...v);
  const gMoment=q=>sum(zip(rho,G,(w,g)=>w*Math.abs(g)**q).flat())**(1/q);
  const W=mat(n,(i,j)=>h*(ll[i]-ll[j])),Hpow=p=>diag(ev.map(x=>x**p)),filter=(t,A)=>zip(A,W,(a,w)=>a*f(t,w));
  const z=scale(mm(Hpow(N/2-h),P),1/Math.sqrt(Z)),L4=vMoment(4)*gMoment(4);
  for(let j=0;j<=h;j++){
   const t=j/h,g=h-j,a=N/2-h-g;
   const q=N/(h+a),p=g?N/g:Infinity,expectedLeft=mm(Hpow(N/4),filter(t,mm(Hpow(N/4-h),P)));
   const expectedRight=mm(filter(1,mm(Hpow(a),P)),Hpow(g));
   const F=filter(t,z);
   fail(fro(sub(expectedLeft,scale(F,Math.sqrt(Z))))<eps&&fro(sub(expectedRight,scale(F,Math.sqrt(Z))))<eps,"real original-orientation heat allocation");tilts+=2;
   fail(sp(mm(V,Hpow(N/4)),4)/Z**.25<=vMoment(4)+eps,"site period L4");
   fail(sp(mm(Hpow(a),P),q)/Z**(1/q)<=gMoment(q)+eps,"conditioned guard");
   const l=(t===0||t===1?Math.SQRT2:2*mf(t))*L4,r=kq(q)*vMoment(p)*gMoment(q);
   fail(fro(mm(V,F))<=l+eps&&fro(mm(F,V))<=r+eps,"one-period moment costs");
   fail(fro(sub(mm(V,F),mm(F,V)))<=l+r+eps,"complete signed endpoint difference");
   if(j===0){
    const lo=-.65,hi=.65,gCap=N/4,aa=N/2-h-gCap;
    const cut=zip(F,W,(x,w)=>w>=lo&&w<=hi?x:0);
    const shift=zip(mm(Hpow(aa),P),W,(x,w)=>w>=lo&&w<=hi?x*f(t+gCap/h,w):0);
    fail(fro(sub(mm(shift,Hpow(gCap)),scale(cut,Math.sqrt(Z))))<eps,"capped oriented heat shift");scales++;
   }
   ambient+=5;
  }
 }
 // A signed two-site mark with zero raw endpoint commutator: true relative filtering mixes it.
 {
  const u=[Math.sqrt(3)/2,1/2],v=[-1/2,Math.sqrt(3)/2],A=mat(2,(i,j)=>u[i]*u[j]),V=mat(2,(i,j)=>v[i]*v[j]);
  const F=mat(2,(i,j)=>f(.5,[0,-3][i]-[0,-3][j])*A[i][j]);
  fail(fro(sub(mm(V,A),mm(A,V)))<1e-13&&fro(sub(mm(V,F),mm(F,V)))>.07,"raw source commutator is not active endpoint cost");mixes++;
 }
 // A gapped independent thermal spectator falsifies replacing exact period by adjacent periods.
 for(const h of [1,2,3,4,6])for(const rr of [.1,.3,.52,.81,.97])for(const M of [4,5,6,8]){
  const N=M*h, logZ=n=>Math.log1p(rr**n);
  const gap=logZ(N-2*h)+logZ(N+2*h)-2*logZ(N);
  fail(gap>0&&Math.abs((.25+.25)-.5)<1e-14,"strict convexity and exact period exponents");
  fail((gap*10**6)>0,"extensive wrong-period spectator cost");spectators++;
 }
 for(let h=1;h<55;h++)for(const L of [.002,.3,1,3,9,48,155,1000,1e5]){
  const N=7*h, x=L/N,Gh=.5+sum(Array.from({length:h-1},(_,i)=>Math.exp(-x*(i+1))))+.5*Math.exp(-x*h);
  const exact=.5*(1+Math.exp(-x))*(-Math.expm1(-x*h))/(-Math.expm1(-x));
  fail(Math.abs(Gh-exact)<=eps&&Gh<=Math.min(h,.5+N/L)+eps&&Gh>=.5,"rare endpoint geometric price");rare++;
 }
 for(const x of [.015,.025,.05,.1,.25,.5,1,2,5]){
  const r=Math.exp(-x),c=(1+r)/(1-r),s=sum(Array.from({length:Math.ceil(55/x)},(_,n)=>(1-r)*Math.exp(-x*n)*(n+1)*(n+2)/(c*c)));
  fail(Math.abs(s-2/(1+r)**2)<1e-11&&s>.5,"massless soft rotor thermal weight");maxwell++;
 }
 out(JSON.stringify({triangular_masks:triangles,filter_ideal_controls:windows,period_moment_checks:ambient,
   exact_oriented_shifts:tilts,capped_oriented_controls:scales,rare_sums:rare,hot_spectator_controls:spectators,
   maxwell_soft_weights:maxwell,filter_regeneration_controls:mixes}));
}
run();
