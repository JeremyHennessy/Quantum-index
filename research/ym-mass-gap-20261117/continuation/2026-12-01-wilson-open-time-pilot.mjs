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
  S.fill(0); const xm=plus[4*x+mu],t=Math.floor(x/V);
  for(let nu=0;nu<4;nu++)if(nu!==mu){
   const xn=plus[4*x+nu],xb=minus[4*x+nu], xmb=minus[4*xm+nu];
   if(nu!==3||t<T-1){
   mul(U,idx(xm,nu),1,U,idx(xn,mu),-1,tmp);
   mul(tmp,0,1,U,idx(x,nu),-1,prod);
   S[0]+=prod[0];for(let k=1;k<4;k++) S[k]-=prod[k];
   if(observe&&nu===1){face12[0]+=prod[0];for(let k=1;k<4;k++)face12[k]-=prod[k];}
   }
   if(nu!==3||t>0){
   mul(U,idx(xmb,nu),-1,U,idx(xb,mu),-1,tmp);
   mul(tmp,0,1,U,idx(xb,nu),1,prod);
   S[0]+=prod[0];for(let k=1;k<4;k++) S[k]-=prod[k];
   if(observe&&nu===1){face12[0]+=prod[0];for(let k=1;k<4;k++)face12[k]-=prod[k];}
   }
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
 if(L%2||T<10)throw Error("need even spatial L and nondegenerate time");
 function sweep(){for(let x=0;x<N;x++)for(let mu=0;mu<(x<(T-1)*V?4:3);mu++)heat(x,mu);}
 function action(){let s=0;for(let x=0;x<N;x++)for(let i=0;i<4;i++)for(let j=i+1;j<(x<(T-1)*V?4:3);j++)s+=plaq(x,i,j);return s;}
 const out=[];let actionError=0;
 const ranges={edge:[1,2,3],middle:[Math.floor(T/2)-2,Math.floor(T/2)-1,Math.floor(T/2)]};
 const cases=Object.fromEntries(Object.entries(ranges).map(([n,ts])=>[n,[1,2,3].map(d=>ts.map(t=>[t,t+d]))]));
 for(let chain=0;chain<nChains;chain++){
  rng=(seed+Math.imul(chain+1,0x9e3779b9))|0;if(!rng)rng=1;spare=null;
  for(let x=0;x<N;x++)for(let i=0;i<4;i++){
   if(chain%2)haar(rotor);else{rotor.fill(0);rotor[0]=1;}
   U.set(rotor,idx(x,i));
  }
  if(chain===1)for(let z=0;z<24;z++){
   const t=z%3===0?0:z%3===1?T-1:Math.floor(T/2),x=t*V+Math.floor(rand()*V),i=Math.floor(rand()*(t===T-1?3:4)),a=idx(x,i);
   staple(x,i);const c=action();haar(rotor);
   let pred=0;for(let k=0;k<4;k++)pred+=S[k]*(rotor[k]-U[a+k]);
   U.set(rotor,a);actionError=Math.max(actionError,Math.abs(action()-c-pred));
  }
  for(let k=0;k<burn;k++)sweep();
  const wave=new Float64Array(T),projected=new Float64Array(T),variances=new Float64Array(T),profile=new Float64Array(T);
  const rows=Object.fromEntries(Object.keys(cases).map(n=>[n,cases[n].map(list=>list.map(()=>[0,0,0,0,0,0]))]));
  for(let k=0;k<samples;k++){
   for(let i=0;i<stride;i++)sweep();
   wave.fill(0);for(let x=0;x<N;x++)wave[Math.floor(x/V)]+=(1-plaq(x,0,1))/V;
   projection(projected,variances);
   for(let t=0;t<T;t++)profile[t]+=projected[t]/samples;
   for(const [n,lists] of Object.entries(cases))lists.forEach((list,i)=>list.forEach(([t,u],j)=>{
    const v=rows[n][i][j],q=[wave[t],wave[u],wave[t]*wave[u],projected[t],projected[u],projected[t]*projected[u]];
    for(let l=0;l<6;l++)v[l]+=q[l]/samples;
   }));
  }
  out.push({rows,profile:Array.from(profile)});
 }
 return {L,T,beta,nChains,burn,samples,stride,seed,actionError,cases,chains:out};
}
function overall(q){
 const cs=q.chains;
 const estimate=(sets,n,i,k)=>{
  const m=sets.length;let out=0;
  for(let j=0;j<q.cases[n][i].length;j++){
   const v=sets.map(c=>c.rows[n][i][j]);let u=0;
   for(let z=0;z<m;z++)for(let y=0;y<m;y++)if(z!==y)u+=v[z][k]*v[y][k+1];
   out+=v.reduce((s,x)=>s+x[k+2],0)/m-u/(m*(m-1));
  }
  return out/q.cases[n][i].length;
 };
 function jack(evalF){const v=cs.map((_,i)=>evalF(cs.filter((_,j)=>i!==j))),m=v.reduce((s,x)=>s+x,0)/v.length;
 return {value:evalF(cs),se:Math.sqrt((v.length-1)/v.length*v.reduce((s,x)=>s+(x-m)**2,0))};}
 return {covariance:Object.fromEntries(Object.keys(q.cases).map(n=>[n,[0,1,2].map(i=>({raw:jack(s=>estimate(s,n,i,0)),projected:jack(s=>estimate(s,n,i,3))}))])),
 profile:Array.from({length:q.T},(_,t)=>jack(s=>s.reduce((sum,c)=>sum+c.profile[t],0)/s.length))};
}

const config={L:4,T:20,beta:2.5,nChains:8,burn:150,samples:240,stride:1,seed:20261209};
const raw=pilot(config);
if(raw.actionError>1e-9)throw Error("invalid action stencil");
console.log(JSON.stringify({raw,summary:overall(raw)},null,2));
