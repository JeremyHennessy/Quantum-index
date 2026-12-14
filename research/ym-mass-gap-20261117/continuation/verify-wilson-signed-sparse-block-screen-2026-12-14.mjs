// Node >=18, no dependencies. Dense actual SU(2) hot-law arithmetic and a hidden-mean control.
const check=(x,m)=>{if(!x)throw Error(m)};
const L=4,N=L**3,d=3*N;
const arr=(n,m,f)=>Array.from({length:n},(_,i)=>Float64Array.from({length:m},(_,j)=>f(i,j)));
const id=n=>arr(n,n,(i,j)=>+(i===j));
const tr=a=>arr(a[0].length,a.length,(i,j)=>a[j][i]);
const mult=(a,b)=>arr(a.length,b[0].length,(i,j)=>a[i].reduce((s,w,k)=>s+w*b[k][j],0));
const dot=(x,y)=>x.reduce((s,w,i)=>s+w*y[i],0);
const sum=a=>a.reduce((x,y)=>x+y,0);
const quad=(x,A)=>dot(x,A.map(r=>dot(r,x)));
const sub=(A,B)=>arr(A.length,A[0].length,(i,j)=>A[i][j]-B[i][j]);
const indices=n=>Array.from({length:n},(_,i)=>i);
function chol(A){
 const n=A.length,a=A.map(x=>Float64Array.from(x));let log=0;
 for(let i=0;i<n;i++)for(let j=0;j<=i;j++){
   let s=a[i][j];for(let k=0;k<j;k++)s-=a[i][k]*a[j][k];
   if(j===i){check(s>1e-12,'positive precision');a[i][j]=Math.sqrt(s);log+=Math.log(s);}
   else a[i][j]=s/a[j][j];
 }
 return {log,solve(b){const x=Float64Array.from(b);
   for(let i=0;i<n;i++){for(let j=0;j<i;j++)x[i]-=a[i][j]*x[j];x[i]/=a[i][i];}
   for(let i=n-1;i>=0;i--){for(let j=i+1;j<n;j++)x[i]-=a[j][i]*x[j];x[i]/=a[i][i];}
   return x;
 }};
}
function logdet(A){const a=A.map(x=>Float64Array.from(x));let v=0,sign=1;for(let i=0;i<A.length;i++){
 let k=i;for(let j=i+1;j<A.length;j++)if(Math.abs(a[j][i])>Math.abs(a[k][i]))k=j;
 if(k!==i){[a[k],a[i]]=[a[i],a[k]];sign=-sign;}
 const x=a[i][i];check(Math.abs(x)>1e-10,'source determinant pivot');v+=Math.log(Math.abs(x));if(x<0)sign=-sign;
 for(let j=i+1;j<A.length;j++){const f=a[j][i]/x;for(let b=i+1;b<A.length;b++)a[j][b]-=f*a[i][b];}
 }check(sign===1,'positive determinant of real exponential tilt');return v;}
const at=(a,b,c)=>((a+L)%L)*L**2+((b+L)%L)*L+(c+L)%L;
const coord=x=>[Math.floor(x/L**2),Math.floor(x/L)%L,x%L];
const add=(x,j,h=1)=>{const a=coord(x);a[j]+=h;return at(...a)};
const dis=(x,y)=>sum(coord(x).map((a,i)=>{const d=Math.abs(a-coord(y)[i]);return Math.min(d,L-d)}));
const ed=indices(3*N).map(i=>[Math.floor(i/3),add(Math.floor(i/3),i%3),i%3]);
let pl=[];for(let x=0;x<N;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)
 pl.push({e:[3*x+i,3*add(x,i)+j,3*add(x,j)+i,3*x+j],v:[x,add(x,i),add(x,j),add(add(x,i),j)]});
function mul(a,b){const [w,x,y,z]=a,[u,v,s,t]=b;return [w*u-x*v-y*s-z*t,w*v+x*u+y*t-z*s,w*s-x*t+y*u+z*v,w*t+x*s-y*v+z*u];}
const conj=([w,x,y,z])=>[w,-x,-y,-z];
function rot(q){return arr(3,3,(i,j)=>mul(mul(q,indices(4).map(k=>+(k===j+1))),conj(q))[i+1]);}
let seed=9727;function rnd(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
function unit(){let a=indices(4).map(i=>2*rnd()-1);let n=Math.sqrt(dot(a,a));return a.map(x=>x/n);}
const u0=ed.map(unit),alt=ed.map(unit);
const centers=[at(0,0,0),at(2,2,2)];
const siteP=centers.map(x=>pl.map((p,i)=>p.v.includes(x)?i:-1).filter(i=>i>=0));
const faces=siteP.map(ls=>new Set(ls.flatMap(i=>pl[i].e)));
const ps=centers.map(x=>ed.map(([i,j],e)=>i===x||j===x?e:-1).filter(i=>i>=0));
const dom=centers.map(x=>indices(N).filter(y=>dis(x,y)<=2).flatMap(i=>[3*i,3*i+1,3*i+2]));
check(faces.every(a=>a.size===30)&&faces[0].size===30,"full face support of a native cell");
check(ps.every(a=>a.length===6)&&siteP.every(a=>a.length===12),"native edge/face weights");
check(!pl.some(p=>p.e.some(e=>faces[0].has(e))&&p.e.some(e=>faces[1].has(e))),"no shared affected magnetic face in this finite fixture");
const dim=18,z=.4,allP=ps.flat().flatMap(e=>[3*e,3*e+1,3*e+2]);
function cfg(states){
 const U=u0.map((u,e)=>states.some((s,i)=>s&&faces[i].has(e))?alt[e]:u);
 const V=U.map(rot),A=arr(d,d,(i,j)=>i===j?6:0);
 for(let e=0;e<ed.length;e++){
  const [u,v]=ed[e];for(let c=0;c<3;c++)for(let j=0;j<3;j++){const x=V[e][c][j];A[3*u+c][3*v+j]-=x;A[3*v+j][3*u+c]-=x;}
 }
 const B=arr(2*dim,d,(i,j)=>{const raw=allP[i],e=Math.floor(raw/3),[x,y]=ed[e],a=raw%3;
  return Math.floor(j/3)===x?+(j%3===a):Math.floor(j/3)===y?-V[e][a][j%3]:0;});
 const c=chol(A),P=sub(id(2*dim),mult(B,tr(B.map(x=>c.solve(x)))));
 let local=[],ld=[];
 for(let s=0;s<2;s++){
  const D=dom[s],As=arr(D.length,D.length,(i,j)=>A[D[i]][D[j]]),
   Bs=arr(dim,D.length,(i,j)=>B[s*dim+i][D[j]]), C=chol(As);
  local.push(sub(id(dim),mult(Bs,tr(Bs.map(x=>C.solve(x))))));ld.push(C.log);
 }
 const W=pl.map(({e})=>1-mul(mul(mul(U[e[0]],U[e[1]]),conj(U[e[2]])),conj(U[e[3]]))[0]);
 const mark=siteP.map(p=>z/4*sum(p.map(q=>W[q])));
 return {A,B,P,local,ld,mark,W,w:-z*sum(W)-.5*c.log};
}
const worlds=[];
for(let u=0;u<=1;u++)for(let v=0;v<=1;v++)worlds.push(cfg([u,v]));
let schurChecks=0,gaussResidual=0,densityChecks=0,parser=0;
for(const w of worlds)for(let i=0;i<2;i++){
 const block=arr(dim,dim,(j,k)=>w.P[i*dim+j][i*dim+k]),gap=sub(w.local[i],block);
 const g=w.B.slice(i*dim,(i+1)*dim).map(r=>r[centers[i]*3]); // local Gauss row
 for(const p of [block,w.local[i]])gaussResidual=Math.max(gaussResidual,Math.sqrt(sum(p.map(r=>dot(r,g)**2))));
 for(let c=0;c<200;c++){const x=indices(dim).map(i=>2*rnd()-1);
  const q=quad(x,block),q0=quad(x,w.local[i]);
  check(q>-1e-9&&q0<=dot(x,x)+1e-9&&quad(x,gap)>-1e-9,"singular Dirichlet projector comparison");schurChecks++;
 }
}
check(gaussResidual<1e-10,"Gauss singularity retained by both covariances");
const fit=v=>{let a=v.map(Math.exp),b=sum(a);return a.map(x=>x/b)};
const pn=fit(worlds.map(w=>w.w)),Q=[0,1].map(i=>fit([0,1].map(j=>{
  const w=worlds[i===0?2*j:j];
  const affected=pl.map((p,k)=>p.e.some(e=>faces[i].has(e))?k:-1).filter(p=>p>=0);
  return -z*sum(affected.map(k=>w.W[k]))-.5*w.ld[i];
})));
const eps=[0,1].map(i=>Math.max(...[0,1].map(v=>{
 const x=fit([0,1].map(u=>worlds[i===0?u*2+v:v*2+u].w));
 return Math.max(...x.map((q,j)=>Math.abs(Math.log(q/Q[i][j]))));})));
for(let i=0;i<4;i++){check(Math.abs(Math.log(pn[i]/(Q[0][i>>1]*Q[1][i%2])))<=sum(eps)+1e-10,"normalized multi-hole likelihood");densityChecks++;}
function logmgf(P,t,u,m){
 const A=arr(P.length,P.length,(i,j)=>+(i===j)-P[i][j]*(P.length===dim?t/2:(j<dim?t/2:u/2)));
 return -.5*logdet(A)-t*m[0]-(P.length===dim?0:u*m[1]);
}
const avg=(A,vs)=>dot(A,vs);
const exact=(t,u)=>avg(pn,worlds.map(w=>Math.exp(logmgf(w.P,t,u,w.mark))));
const prod=(t,u)=>avg(Q[0],[0,2].map(i=>Math.exp(logmgf(worlds[i].local[0],t,0,[worlds[i].mark[0]]))))
 *avg(Q[1],[0,1].map(i=>Math.exp(logmgf(worlds[i].local[1],u,0,[worlds[i].mark[1]]))));
const mass=worlds.map(w=>[0,1].map(i=>sum(indices(dim).map(j=>w.P[i*dim+j][i*dim+j]))/4-w.mark[i]));
const noise=worlds.map(w=>sum(indices(dim).map(i=>sum(indices(dim).map(j=>w.P[i][dim+j]**2))))/8);
const cov=avg(pn,mass.map((m,i)=>m[0]*m[1]+noise[i]))-avg(pn,mass.map(x=>x[0]))*avg(pn,mass.map(x=>x[1]));
const h=.0006,fd=(Math.log(exact(h,h))-Math.log(exact(-h,h))-Math.log(exact(h,-h))+Math.log(exact(-h,-h)))/(4*h*h);
check(Math.abs(cov-fd)<7e-7,"exact pair conditional covariance via tilted Gaussian determinant");
for(let k=-3;k<=3;k++)for(let j=-3;j<=3;j++){
 const t=k/6,u=j/6;let D=0;
 for(const w of worlds){
  const P0=arr(2*dim,2*dim,(a,b)=>Math.floor(a/dim)===Math.floor(b/dim)?w.local[Math.floor(a/dim)][a%dim][b%dim]:0);
  const bound=sum(sub(w.P,P0).map(r=>sum(r.map(Math.abs))));
  // Here ||A||<=1/4, covariance P/2. Trace norm <= absolute-entry sum.
  D=Math.max(D,bound*Math.max(Math.abs(t),Math.abs(u))/3);
  check(Math.abs(logmgf(w.P,t,u,w.mark)-logmgf(P0,t,u,w.mark))<=D+1e-12,"signed Gaussian tilt relative debit");
 }
 check(Math.abs(Math.log(exact(t,u)/prod(t,u)))<=sum(eps)+D+1e-10,"actual joint conditional relative mgf debit");parser++;
}
// Perfect conditional product with still-correlated means.
const law=[-.65,.65],ambientCov=avg([.5,.5],law.map(x=>x*x));
check(Math.abs(ambientCov-.4225)<1e-12,"latent mixture control");
console.log(JSON.stringify({worlds:worlds.length,schurChecks,densityChecks,gaussResidual,tilts:parser,cov,fd,ambientCov,localRatioEnvelope:eps}));

