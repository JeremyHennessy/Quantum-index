// Positive finite-difference Dirichlet rotor diagnostics, no claim of a finite projection proof.
// Reproduce: node verify-wilson-rotor-retained-magnetic-score.mjs
const zero=n=>new Float64Array(n*n);
function mul(A,B,n){const C=zero(n);for(let i=0;i<n;i++)for(let k=0;k<n;k++){
 const a=A[i*n+k];if(a!==0)for(let j=0;j<n;j++)C[i*n+j]+=a*B[k*n+j];
}return C;}
function add(A,B){return A.map((x,i)=>x+B[i]);}
const trace=(A,n)=>{let s=0;for(let i=0;i<n;i++)s+=A[i*(n+1)];return s;};
const assert=(p,s)=>{if(!p)throw Error(s);};
const close=(x,y,t,s)=>assert(Math.abs(x-y)<=t*Math.max(1,Math.abs(x),Math.abs(y)),s+": "+x+" vs "+y);
function grid(n,eps,B,N){
 const d=Math.PI/(n+1),D=B/N,V=Float64Array.from({length:n},(_,i)=>Math.cos((i+1)*d)),K=zero(n);
 const U=Float64Array.from(K,(_,i)=>Math.sqrt(2/(n+1))*Math.sin((Math.floor(i/n)+1)*(i%n+1)*d));
 const E=V.map((_,i)=>Math.exp(-D*eps*eps*4*Math.sin((i+1)*d/2)**2/d**2));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){let x=0;for(let k=0;k<n;k++)x+=U[i*n+k]*E[k]*U[j*n+k];K[i*n+j]=x;}
 assert(K.every(x=>x>=-1e-13),"killed heat numerical positivity");
 // Remove only roundoff-scale negative entries in an analytically positive kernel.
 return {n,D,N,V,K:K.map(x=>Math.max(0,x))};
}
function bare(B,g){
 let z=0,a=0,b=0,c=0;
 for(let i=0;i<4096;i++){
  const y=Math.cos(Math.PI*(i+.5)/4096), w=Math.exp(B*g*y);
  z+=w;a+=w*y;b+=w*y*y;c+=w*y*y*y;
 }
 a/=z;b/=z;c/=z;
 return [b-a*a, B*(c-3*a*b+2*a*a*a),a];
}
function data(page,g,cut,tF,tG){
 const {K,n,D,N,V}=page;
 const T=K.map((x,i)=>x*Math.exp(g*D*(V[Math.floor(i/n)]+V[i%n])/2));
 const Td=T.map((x,i)=>x*D*(V[Math.floor(i/n)]+V[i%n])/2);
 const Vs=zero(n),I=zero(n);for(let i=0;i<n;i++){Vs[i*(n+1)]=V[i];I[i*(n+1)]=1;}
 const ds=[[I,zero(n)]], mk=([x,dx],[y,dy])=>[mul(x,y,n),add(mul(dx,y,n),mul(x,dy,n))];
 for(let k=1;k<=N;k++)ds.push(mk(ds[k-1],[T,Td]));
 const [U,Ud]=ds[cut], [Y,Yd]=ds[N-cut],
  [A,Ad]=mk(mk(ds[tF],[Vs,zero(n)]),ds[cut-tF]),
  [X,Xd]=mk(mk(ds[tG],[Vs,zero(n)]),ds[N-cut-tG]);
 const Z=trace(ds[N][0],n), Zd=trace(ds[N][1],n), Zscore=Zd/Z;
 const vprod=(M,Md,H,Hd)=>{const [J,Jd]=mk([M,Md],[H,Hd]);const s=trace(J,n)/Z;return [s,trace(Jd,n)/Z-s*Zscore];};
 const [t,dt]=vprod(A,Ad,X,Xd),[a,da]=vprod(A,Ad,Y,Yd),[b,db]=vprod(U,Ud,X,Xd);
 const C=t-a*b,slope=dt-da*b-a*db;
 let cmp=0,conditional1=0,conditional2=0,marginal=0,v1=0,v2=0,score=0,mass=0;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const p=i*n+j,q=j*n+i,nu=U[p]*Y[q]/Z;
  if(nu<1e-30)continue;
  const f=A[p]/U[p],ff=X[q]/Y[q],u=Ud[p]/U[p],y=Yd[q]/Y[q];
  const d=Ad[p]/U[p]-f*u,dd=Xd[q]/Y[q]-ff*y;
  cmp+=nu*(f-a)*(ff-b);v1+=nu*d*d;v2+=nu*dd*dd;
  conditional1+=nu*d*(ff-b);conditional2+=nu*dd*(f-a);
  marginal+=nu*(f-a)*(ff-b)*(u+y-Zscore);mass+=nu;score+=nu*(u+y);
 }
 close(mass,1,5e-12,"two-edge probability");
 close(score,Zscore,5e-12,"exact centered score");
 close(cmp,C,5e-12,"original two-cut covariance");
 close(conditional1+conditional2+marginal,slope,5e-12,"derivative decomposition");
 return {C,slope,conditional1,conditional2,marginal,v1:Math.sqrt(v1),v2:Math.sqrt(v2)};
}
let positivity=0, finite=0, narrow=0, sign=0;const maxima={maxLocalOverEps2:0,maxFineCovError:0,maxFineScoreError:0};
for(const B of [.5,1,2])for(const g of [.2,.6,1.1])for(const N of [12,20])for(const n of [25,37]){
 const target=bare(B,g), epss=[.2,.1,.05], rows=[];
 for(const eps of epss){
  const page=grid(n,eps,B,N);positivity++;
  const cut=N/2,tF=Math.floor(N/4),tG=Math.ceil(N/5);
  const r=data(page,g,cut,tF,tG);rows.push(r);
  let L=data(page,g-2e-5,cut,tF,tG),R=data(page,g+2e-5,cut,tF,tG);
  close(r.slope,(R.C-L.C)/4e-5,3e-8,"finite-difference full score");
  maxima.maxLocalOverEps2=Math.max(maxima.maxLocalOverEps2,(r.v1+r.v2)/eps**2);
  finite++;
 }
 const f=rows.at(-1), c=rows[0];
 assert(Math.abs(f.C-target[0])<Math.abs(c.C-target[0])+.003,"approach static covariance");
 assert(Math.abs(f.marginal-target[1])<Math.abs(c.marginal-target[1])+.008,"approach ambient slope");
 assert(f.v1+f.v2<.25*(c.v1+c.v2)+1e-12,"conditional derivatives shrink");
 maxima.maxFineCovError=Math.max(maxima.maxFineCovError,Math.abs(f.C-target[0]));
 maxima.maxFineScoreError=Math.max(maxima.maxFineScoreError,Math.abs(f.marginal-target[1]));
 narrow++;
}
for(const theta of [.001,.01,.05,.1,.2,.4,.8,1,1.5,2,3,5,8,12,20,40]){
 const [var0,slope,r]=bare(1,theta),d=2e-4;
 const fd=(bare(1,theta+d)[0]-bare(1,theta-d)[0])/(2*d);
 close(var0,1-r/theta-r*r,3e-10,"angular Riccati identity");
 close(slope,fd,2e-7,"angular third cumulant");
 assert(slope<0&&var0>0,"strict sign at positive tilt");
 sign++;
}
console.log(JSON.stringify({positivity,finite,narrow,sign,...maxima}));
