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
 const U=new Float64Array(16*N), S=new Float64Array(4), tmp=new Float64Array(4),prod=new Float64Array(4), rotor=new Float64Array(4), face12=new Float64Array(4),bridgeFace=new Float64Array(4);
 const idx=(x,i)=>16*x+4*i;
 const mul=(A,a,sgna,B,b,sgnb,C)=>{
  const aw=A[a],ax=sgna*A[a+1],ay=sgna*A[a+2],az=sgna*A[a+3];
  const bw=B[b],bx=sgnb*B[b+1],by=sgnb*B[b+2],bz=sgnb*B[b+3];
  C[0]=aw*bw-ax*bx-ay*by-az*bz;
  C[1]=aw*bx+ax*bw+ay*bz-az*by;
  C[2]=aw*by-ax*bz+ay*bw+az*bx;
  C[3]=aw*bz+ax*by-ay*bx+az*bw;
 };
 function staple(x,mu,observe=false,capture=false){
  if(observe)face12.fill(0);
  S.fill(0); const xm=plus[4*x+mu];
  for(let nu=0;nu<4;nu++)if(nu!==mu){
   const xn=plus[4*x+nu],xb=minus[4*x+nu], xmb=minus[4*xm+nu];
   mul(U,idx(xm,nu),1,U,idx(xn,mu),-1,tmp);
   mul(tmp,0,1,U,idx(x,nu),-1,prod);
   S[0]+=prod[0];for(let k=1;k<4;k++) S[k]-=prod[k];
   if(capture&&nu===0){bridgeFace[0]=prod[0];for(let k=1;k<4;k++)bridgeFace[k]=-prod[k];}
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
 const out=[];let actionError=0,faceMatch=0;
 const bridge=0;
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
  const vals=[0,0,0,0,0];
  function logZ(k){
   if(k>100)throw Error("use log recurrence");
   const x=k*k/4;let z=1,p=1;
   for(let n=1;n<=150;n++){p*=x/(n*(n+1));z+=p;if(p<z*1e-17)break;}
   return Math.log(z);
  }
  for(let k=0;k<samples;k++){
   for(let i=0;i<stride;i++)sweep();
   staple(bridge,3,false,true);
   const q=idx(bridge,3),w=plaq(bridge,0,3);
   let bs=0;for(let i=0;i<4;i++)bs+=U[q+i]*bridgeFace[i];
   faceMatch=Math.max(faceMatch,Math.abs(bs-w));
   const norm=j=>beta*Math.hypot(...Array.from(S,(v,i)=>v-j*bridgeFace[i]));
   const LZ=logZ(norm(0)),R=Math.exp(logZ(norm(1))-LZ),EW2=Math.exp(logZ(norm(2))-LZ),W=Math.exp(-beta*w);
   if(R<Math.exp(-beta)-1e-12||R>Math.exp(beta)+1e-12||EW2<R*R-1e-12)throw Error("conditional moments");
   vals[0]+=W/samples;vals[1]+=R/samples;vals[2]+=W*W/samples;vals[3]+=R*R/samples;vals[4]+=(EW2-R*R)/samples;
  }
  out.push({vals});
 }
 return {L,T,beta,nChains,burn,samples,stride,seed,actionError,faceMatch,chains:out};
}
function assess(p){
 const c=p.chains,m=c.length,avg=(L,j)=>L.reduce((s,x)=>s+x.vals[j],0)/L.length;
 const side=j=>{
  const o=c.map((_,k)=>Math.log(avg(c.filter((_,y)=>y!==k),j))),r=o.reduce((s,x)=>s+x,0)/m;
  return {value:avg(c,j),logSE:Math.sqrt((m-1)/m*o.reduce((s,x)=>s+(x-r)**2,0))};
 };
 const variance=j=>avg(c,j+2)-avg(c,j)**2;
 return {raw:side(0),conditional:side(1),observedRemoved:variance(0)-variance(1),conditionalPredicted:avg(c,4),rawVariance:variance(0),conditionedVariance:variance(1)};
}
const cfg={L:4,T:12,beta:2.5,nChains:8,burn:140,samples:225,stride:1,seed:20261211};
const raw=pilot(cfg);
if(raw.actionError>1e-9||raw.faceMatch>1e-10)throw Error("staple mismatch");
console.log(JSON.stringify({raw,stats:assess(raw)},null,2));
