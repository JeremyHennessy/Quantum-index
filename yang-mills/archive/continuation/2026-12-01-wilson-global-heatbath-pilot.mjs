// Reproducible finite 3+1D, periodic, isotropic SU(2) Wilson heat-bath pilot.
// Demo scopes are finite-temperature only. This is not a continuum extrapolation.
function pilot({L,T,beta,nChains=8,burn=220,samples=240,stride=2,maxLag=4,seed=20261201}){
 const dims=[L,L,L,T], N=L**3*T, V=L**3, strides=[1,L,L*L,V];
 const plus=new Int32Array(N*4),minus=new Int32Array(N*4);
 for(let x=0;x<N;x++)for(let i=0;i<4;i++){
  const p=Math.floor(x/strides[i])%dims[i];
  plus[4*x+i]=x+(p===dims[i]-1?1-dims[i]:1)*strides[i];
  minus[4*x+i]=x+(p===0?dims[i]-1:-1)*strides[i];
 }
 const U=new Float64Array(16*N), S=new Float64Array(4), tmp=new Float64Array(4),prod=new Float64Array(4), rotor=new Float64Array(4), face12=new Float64Array(4);
 const idx=(x,i)=>16*x+4*i;
 const mul=(A,a,sgna,B,b,sgnb,C)=>{
  const aw=A[a],ax=sgna*A[a+1],ay=sgna*A[a+2],az=sgna*A[a+3];
  const bw=B[b],bx=sgnb*B[b+1],by=sgnb*B[b+2],bz=sgnb*B[b+3];
  C[0]=aw*bw-ax*bx-ay*by-az*bz;
  C[1]=aw*bx+ax*bw+ay*bz-az*by;
  C[2]=aw*by-ax*bz+ay*bw+az*bx;
  C[3]=aw*bz+ax*by-ay*bx+az*bw;
 };
 function staple(x,mu,observe=false){
  if(observe)face12.fill(0);
  S.fill(0); const xm=plus[4*x+mu];
  for(let nu=0;nu<4;nu++)if(nu!==mu){
   const xn=plus[4*x+nu],xb=minus[4*x+nu], xmb=minus[4*xm+nu];
   mul(U,idx(xm,nu),1,U,idx(xn,mu),-1,tmp);
   mul(tmp,0,1,U,idx(x,nu),-1,prod);
   S[0]+=prod[0];for(let k=1;k<4;k++) S[k]-=prod[k];
   if(observe&&nu===1){face12[0]+=prod[0];for(let k=1;k<4;k++)face12[k]-=prod[k];}
   mul(U,idx(xmb,nu),-1,U,idx(xb,mu),-1,tmp);
   mul(tmp,0,1,U,idx(xb,nu),1,prod);
   S[0]+=prod[0];for(let k=1;k<4;k++) S[k]-=prod[k];
   if(observe&&nu===1){face12[0]+=prod[0];for(let k=1;k<4;k++)face12[k]-=prod[k];}
  }
 }
 function plaq(x,mu,nu){
  mul(U,idx(x,mu),1,U,idx(plus[4*x+mu],nu),1,tmp);
  mul(tmp,0,1,U,idx(plus[4*x+nu],mu),-1,prod);
  const b=idx(x,nu);return prod[0]*U[b]+prod[1]*U[b+1]+prod[2]*U[b+2]+prod[3]*U[b+3];
 }
 let rng=seed|0, spare=null;
 function rand(){rng^=rng<<13;rng^=rng>>>17;rng^=rng<<5;return ((rng>>>0)+.5)/4294967296;}
 function gauss(){if(spare!==null){const z=spare;spare=null;return z;}
  const r=Math.sqrt(-2*Math.log(rand())),p=2*Math.PI*rand();spare=r*Math.sin(p);return r*Math.cos(p);}
 function haar(A){for(let i=0;i<4;i++)A[i]=gauss();
  const n=Math.hypot(A[0],A[1],A[2],A[3]);for(let i=0;i<4;i++)A[i]/=n;}
 function heat(x,mu){
  staple(x,mu);
  const r=Math.hypot(S[0],S[1],S[2],S[3]),k=beta*r;
  if(k===0)haar(rotor);
  else if(k<=1){do{haar(rotor);}while(rand()>Math.exp(k*(rotor[0]-1)));}
  else {
   let q;
   do{q=(gauss()**2+gauss()**2+gauss()**2)/(2*k);}while(q>=2||rand()>Math.sqrt(1-q/2));
   const g=gauss(),h=gauss(),l=gauss(),s=Math.sqrt(q*(2-q))/Math.hypot(g,h,l);
   rotor[0]=1-q;rotor[1]=s*g;rotor[2]=s*h;rotor[3]=s*l;
  }
  if(r>0&&k>0){
   for(let i=0;i<4;i++)S[i]/=r;
   mul(S,0,1,rotor,0,1,prod);
   U.set(prod,idx(x,mu));
  }else U.set(rotor,idx(x,mu));
 }
 function meanS3(k){
  if(k===0)return 0;
  if(k>100)throw Error("Bessel recurrence outside explored range");
  const z=k*k/4;let num=1,den=1,v=1,w=1;
  for(let i=1;i<=150;i++){
    v*=z/(i*(i+2));w*=z/(i*(i+1));num+=v;den+=w;
    if(v<1e-16*num&&w<1e-16*den)break;
  }
  return (k/4)*num/den;
 }
 function projection(projected,variances){
  projected.fill(0);variances.fill(0);
  for(let x=0;x<N;x++){
   const y=Math.floor(x/L)%L,z=Math.floor(x/(L*L))%L,t=Math.floor(x/V);
   if((y+z+t)%2)continue;
   staple(x,0,true);
   const r=Math.hypot(S[0],S[1],S[2],S[3]);
   let e=2;const k=beta*r;let norm2=0;for(let i=0;i<4;i++)norm2+=face12[i]**2;
   if(k>1e-5){let dot=0;for(let i=0;i<4;i++)dot+=S[i]*face12[i];const b=dot/r,m=meanS3(k),tt=m/k;
     e-=m*b;variances[t]+=(b*b*(1-3*tt-m*m)+Math.max(0,norm2-b*b)*tt)/(V*V);
   }else{if(k>0){let dot=0;for(let i=0;i<4;i++)dot+=S[i]*face12[i];e-=meanS3(k)*dot/r;}
     const k2=k*k,tt=.25-k2/96,rr=.25-k2/32;
     let b=0;if(r>0)for(let i=0;i<4;i++)b+=S[i]*face12[i]/r;
     variances[t]+=(b*b*rr+Math.max(0,norm2-b*b)*tt)/(V*V);}
   projected[t]+=e/V;
  }
 }
 if(L%2||T%2||T<6)throw Error("need even spatial L and nondegenerate time");
 function sweep(){for(let x=0;x<N;x++)for(let mu=0;mu<4;mu++)heat(x,mu);}
 function action(){let s=0;for(let x=0;x<N;x++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)s+=plaq(x,i,j);return s;}
 const out=[];let actionError=0;
 for(let chain=0;chain<nChains;chain++){
  rng=(seed+Math.imul(chain+1,0x9e3779b9))|0;if(!rng)rng=1;spare=null;
  for(let x=0;x<N;x++)for(let i=0;i<4;i++){
   if(chain%2)haar(rotor);else{rotor.fill(0);rotor[0]=1;}
   U.set(rotor,idx(x,i));
  }
  if(chain===1)for(let z=0;z<12;z++){
   const x=Math.floor(rand()*N),i=Math.floor(rand()*4),a=idx(x,i);
   staple(x,i);const c=action();haar(rotor);
   let pred=0;for(let k=0;k<4;k++)pred+=S[k]*(rotor[k]-U[a+k]);
   U.set(rotor,a);actionError=Math.max(actionError,Math.abs(action()-c-pred));
  }
  for(let k=0;k<burn;k++)sweep();
  const row=new Float64Array(maxLag+2), wave=new Float64Array(T),meanByBatch=[0,0], projected=new Float64Array(T), paired=new Float64Array(maxLag+2),variances=new Float64Array(T), audit=Array.from({length:maxLag+1},()=>[0,0,0,0,0]);
  for(let k=0;k<samples;k++){
   for(let z=0;z<stride;z++)sweep();
   wave.fill(0);for(let x=0;x<N;x++)wave[Math.floor(x/V)]+=(1-plaq(x,0,1))/V;
   projection(projected,variances);
   for(let d=1;d<=maxLag;d++){
    if(d>=T)throw Error("lag outside period");
    let R=0,P=0,VV=0;
    for(let t=0;t<T;t++){
     const plus=(t+d)%T,minus=(t+T-d)%T,mu=.346;
     R+=(wave[t]-mu)*(wave[plus]-mu)/T;P+=(projected[t]-mu)*(projected[plus]-mu)/T;
     VV+=(variances[t]*(projected[plus]+projected[minus]-2*mu)**2+(2*d===T?2:1)*variances[t]*variances[plus])/(T*T);
    }
    const A=audit[d];A[0]+=R;A[1]+=P;A[2]+=R*R;A[3]+=P*P;A[4]+=VV;
   }
   for(let t=0;t<T;t++){
    paired[0]+=projected[t];
    for(let d=1;d<=maxLag;d++)if(d<T)paired[d+1]+=projected[t]*projected[(t+d)%T];
    row[0]+=wave[t];meanByBatch[(k>=samples/2)?1:0]+=wave[t];
    for(let d=0;d<=maxLag;d++)row[d+1]+=wave[t]*wave[(t+d)%T];
   }
  }
  out.push({row:Array.from(row,x=>x/(samples*T)),paired:Array.from(paired,(x,i)=>i===1?null:x/(samples*T)),audit:audit.map(x=>x.map(z=>z/samples)),meanByBatch:meanByBatch.map(x=>2*x/(samples*T))});
 }
 const av=(rows,d)=>rows.reduce((x,z)=>x+z.row[d],0)/rows.length;
 function est(rows,d){return d===-1?av(rows,0):av(rows,d+1)-av(rows,0)**2;}
 function jack(d){
  const z=out.map((_,i)=>est(out.filter((_,j)=>i!==j),d)), a=z.reduce((x,y)=>x+y,0)/z.length;
  return {value:est(out,d),se:Math.sqrt((z.length-1)/z.length*z.reduce((x,y)=>x+(y-a)**2,0))};
 }
 return {L,T,beta,nChains,burn,samples,stride,seed,actionError,mean:jack(-1),C:Array.from({length:maxLag+1},(_,d)=>jack(d)),chains:out};
}
function summarize(p){
 const X=p.chains;
 function stats(data,d){
  const mean=data.reduce((s,x)=>s+x.row[0],0)/data.length;
  if(d<0)return mean;
  const a=data.reduce((s,x)=>s+x.row[d+1],0)/data.length;
  let cross=0;for(let i=0;i<data.length;i++)for(let j=i+1;j<data.length;j++)cross+=data[i].row[0]*data[j].row[0];
  return a-2*cross/(data.length*(data.length-1));
 }
 function jack(d){
  const z=X.map((_,i)=>stats(X.filter((_,j)=>i!==j),d)),q=z.reduce((s,x)=>s+x,0)/z.length;
  return {value:stats(X,d),chainJackknifeSE:Math.sqrt((z.length-1)/z.length*z.reduce((s,x)=>s+(x-q)**2,0))};
 }
 let hot=0,cold=0,first=0,second=0;
 for(let i=0;i<X.length;i++){
  if(i%2)hot+=X[i].row[0];else cold+=X[i].row[0];
  first+=X[i].meanByBatch[0];second+=X[i].meanByBatch[1];
 }
 return {L:p.L,T:p.T,beta:p.beta,nChains:p.nChains,burn:p.burn,samples:p.samples,stride:p.stride,seed:p.seed,
  actionError:p.actionError,mean:jack(-1),hotMean:2*hot/X.length,coldMean:2*cold/X.length,
  firstMean:first/X.length,secondMean:second/X.length,covariance:p.C.map((_,d)=>jack(d))};
}
function result(c){const p=pilot(c),raw=summarize(p),proj=summarize({...p,chains:p.chains.map(x=>({...x,row:x.paired}))});proj.covariance[0]=null;delete proj.firstMean;delete proj.secondMean;const audit=p.C.map((_,d)=>{if(d===0)return null;const q=[0,1,2,3,4].map(k=>p.chains.reduce((a,z)=>a+z.audit[d][k],0)/p.nChains);return {observed: q[2]-q[0]**2-(q[3]-q[1]**2),predicted:q[4],rawSnapshotVariance:q[2]-q[0]**2,projectedSnapshotVariance:q[3]-q[1]**2};});return {p,raw,proj,audit};}
// Exact enumeration in binary rational arithmetic verifies the variance formula.
function checkVarianceFormula(){
 const T=6, a=[1,-2,3,1,2,-1], b=[.5,1,2,.25,.5,1], v=b.map(x=>x*x);
 for(let d=1;d<T;d++){
  let first=0,second=0;
  for(let k=0;k<2**T;k++){
   const w=a.map((x,i)=>x+(k&(1<<i)?1:-1)*b[i]);
   let s=0;for(let t=0;t<T;t++)s+=w[t]*w[(t+d)%T];
   first+=s;second+=s*s;
  }
  const actual=second/(2**T)-(first/(2**T))**2;
  const predicted=v.reduce((z,x,t)=>z+x*(a[(t+d)%T]+a[(t+T-d)%T])**2+(2*d===T?2:1)*x*v[(t+d)%T],0);
  if(actual!==predicted)throw Error("Conditional variance formula inconsistent");
 }
}
checkVarianceFormula();
const config={L:4,T:12,beta:2.5,nChains:8,burn:180,samples:320,stride:1,maxLag:6,seed:20261205};
const d=result(config);
if(d.p.actionError>1e-9||d.audit.slice(1).some(x=>!(x.predicted>=0)))throw Error("Invalid result");
console.log(JSON.stringify(d,null,2));
