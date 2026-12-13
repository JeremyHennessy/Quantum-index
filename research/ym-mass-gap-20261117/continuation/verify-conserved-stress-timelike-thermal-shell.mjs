// Exact (integer Minkowski contractions) plus numerical coarea crosschecks.
const a=(x,label)=>{if(!x)throw Error(label);};
const ct={tensor:0,endpoints:0,coarea:0,saddle:0,cutoff:0};
const sign=[1n,-1n,-1n,-1n],range=n=>Array.from({length:n},(_,i)=>i);
const dot=(p,q)=>p.reduce((v,x,i)=>v+sign[i]*x*q[i],0n);
const plus=(p,q)=>p.map((x,i)=>x+q[i]);
const boost5=p=>[5n*p[0]+3n*p[1],3n*p[0]+5n*p[1],4n*p[2],4n*p[3]]; // four times a Lorentz boost
function exact(p,q){
 const pp=plus(p,q),s=dot(q,q),l=dot(pp,pp)-dot(p,p);
 const pc=p.map((x,i)=>sign[i]*x),xc=pp.map((x,i)=>sign[i]*x),qc=q.map((x,i)=>sign[i]*x);
 const j=range(4).map(i=>range(4).map(k=>pc[i]*xc[k]+pc[k]*xc[i]));
 const tr=v=>v.reduce((x,y,i)=>x+sign[i]*y[i],0n);
 const jt=tr(j),v=range(4).map(i=>q.reduce((z,x,h)=>z+x*j[h][i],0n));
 const d=q.reduce((z,x,k)=>z+x*v[k],0n);
 const I=range(4).map(i=>range(4).map(k=>-qc[i]*v[k]-qc[k]*v[i]+s*j[i][k]+qc[i]*qc[k]*jt+(i===k?sign[i]*(d-s*jt):0n)));
 for(let i=0;i<4;i++)a(q.reduce((z,x,j)=>z+x*I[j][i],0n)===0n,"exact tensor conservation");
 a(tr(I)===l*l-2n*s*(dot(pp,pp)+dot(p,p))+s*s,"exact Kallen trace");
 if(s===0n&&l!==0n)a(tr(I)!==0n,"nonvanishing conserved null-boundary trace");
 ct.tensor++;
}
for(let m=1n;m<=7n;m++)for(let k=1n;k<=11n;k++)for(const u of [0n,1n,3n]){
 const p=[m,0n,0n,0n],q=[k+u,k,0n,0n];exact(p,q);exact(boost5(p),boost5(q));
}
function endpoints(m,M,k,u){
 const d=M*M-m*m-u,w=Math.sqrt(k*k+u),la=d*d-4*m*m*u,z=k*Math.sqrt(la),theta=w*d+z;
 return [w,la,(d*d+4*k*k*m*m)/(2*theta),theta/(2*u)];
}
function close(x,y,tol,label){a(Math.abs(x-y)<=tol*Math.max(Math.abs(x),Math.abs(y),1e-18),label+":"+x+"/"+y);}
function simps(f,x,y,n){let z=f(x)+f(y);for(let j=1;j<n;j++)z+=(j%2?4:2)*f(x+(y-x)*j/n);return z*(y-x)/(3*n);}
function thermal(B,w,l,r){
 const F=e=>-Math.log1p(-Math.exp(-B*e));
 return (F(l)-F(l+w)-F(r)+F(r+w))/(B*(-Math.expm1(-B*w)));
}
for(const [m,M] of [[1,Math.sqrt(3)],[0.5,1.2],[2,5]])for(const k of [0.2,0.7,1,1.3,3,5])for(const u0 of [1e-7,1e-4,0.01,0.1]){
 const u=u0*Math.min((M-m)**2,4*m*m,1),D=M*M-m*m,[w,la,l,r]=endpoints(m,M,k,u);
 a(la>0&&r>l&&l>=m*(1-1e-12),"legal timelike energies");
 for(const E of [l,r]){
  const p=Math.sqrt(Math.max(0,E*E-m*m));
  a(Math.abs((w*E-(D-u)/2)**2-(k*p)**2)<=1e-10*(1+(w*E)**2+(k*p)**2),"on-shell endpoints with noncancelled residual scale");
 }
 const Elim=D/(4*k)+k*m*m/D;
 if(u0===1e-7)close(l,Elim,5e-5,"near-null incoming energy");
 ct.endpoints++;
 for(const B of [0.8,3,9]){
  const exact=thermal(B,w,l,r), Z=Math.min(44,(r-l)*B);
  const independent=simps(v=>Math.exp(-v)/((-Math.expm1(-B*l-v))*(-Math.expm1(-B*(l+w)-v))),0,Z,4000)*Math.exp(-B*l)/B;
  close(exact,independent,2e-7,"thermal integrated coarea and numerical variable change");
  ct.coarea++;
 }
}
for(const B of [8,16,32,64,128,256]){
 // m1=1,m2=sqrt(3), so E*(k)=(k+k^-1)/2 and k*=1.
 const g=k=>k*k*Math.exp(-B*((k+1/k)/2-1));
 const scaled=Math.sqrt(B)*simps(g,0.5,1.7,4096);
 a(scaled>1.2&&scaled<3.2,"uniform scaled annular saddle");
 if(B>=128)close(scaled,Math.sqrt(2*Math.PI),0.04,"Laplace saddle coefficient");
 ct.saddle++;
 for(const gamma of [0.4,2/3,0.9]){
  const p=2.5,eps=Math.exp(-gamma*B),rate=-1+(p-1)*gamma;
  const logscale=-1.5*Math.log(B)-B+(1-p)*Math.log(eps);
  a(Math.abs(logscale+1.5*Math.log(B)-B*rate)<=1e-12*B,"joint shell transfer");
  if(gamma===2/3)a(Math.abs(rate)<1e-14,"critical shell rate");
  ct.cutoff++;
 }
}
console.log(JSON.stringify(ct));
