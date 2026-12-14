// node verify-wilson-static-stress-leverage-2026-12-14.mjs
// Algebra controls on small periodic connection matrices, not continuum numerics.
let seed=0x481f87a1;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)+.5)/2**32;
const ck=(a,msg)=>{if(!a)throw Error(msg)}, close=(a,b,t=1e-8)=>Math.abs(a-b)<=t*(1+Math.abs(a)+Math.abs(b));
const matrix=(n,m=n)=>Array.from({length:n},()=>new Float64Array(m));
function rot(){
 let [w,x,y,z]=Array.from({length:4},()=>2*rnd()-1);const d=Math.hypot(w,x,y,z);[w,x,y,z]=[w,x,y,z].map(a=>a/d);
 return [[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]];
}
function cholesky(A,needInverse=true){
 const n=A.length,L=matrix(n);let ld=0;
 for(let i=0;i<n;i++)for(let j=0;j<=i;j++){let s=A[i][j];for(let k=0;k<j;k++)s-=L[i][k]*L[j][k];
  if(i===j){ck(s>0,"positive connection fixture");L[i][j]=Math.sqrt(s);ld+=Math.log(s);}else L[i][j]=s/L[j][j];}
 if(!needInverse)return ld;
 const G=matrix(n),b=new Float64Array(n),y=new Float64Array(n);
 for(let j=0;j<n;j++){for(let i=0;i<n;i++){let q=+(i===j);for(let k=0;k<i;k++)q-=L[i][k]*y[k];y[i]=q/L[i][i];}
  for(let i=n-1;i>=0;i--){let q=y[i];for(let k=i+1;k<n;k++)q-=L[k][i]*b[k];b[i]=q/L[i][i];G[i][j]=b[i];}}
 return {G,ld};
}
let vertices=0,pairs=0,rows=0,hess=0,colored=0;
for(let rep=0;rep<9;rep++){
 const l=rep===8?4:3,N=l**3, E=[],nf=3*N;
 const nb=(i,d)=>{const q=l**d;return i+(Math.floor(i/q)%l===l-1?1-l:1)*q};
 const incident=Array.from({length:N},()=>[]);
 for(let i=0;i<N;i++)for(let d=0;d<3;d++){
  const j=nb(i,d),id=E.length,R=rot();incident[i].push(id);incident[j].push(id);
  E.push({i,j,r:R.map((v,a)=>[[3*i+a,1],...v.map((q,k)=>[3*j+k,-q])])});
 }
 function lap(rs){const A=matrix(nf);E.forEach((e,i)=>e.r.forEach(row=>{for(const [a,x] of row)for(const [b,y] of row)A[a][b]+=x*y/rs[i]}));return A}
 const one=E.map(()=>1),{G}=cholesky(lap(one));
 const gam=Array.from({length:N},(_,i)=>G[3*i][3*i]+G[3*i+1][3*i+1]+G[3*i+2][3*i+2]);
 const block=(a,b)=>E[a].r.map(r=>E[b].r.map(s=>r.reduce((n,[i,x])=>n+s.reduce((t,[j,y])=>t+x*y*G[i][j],0),0)));
 const turn=E.map((e,k)=>block(k,k).reduce((a,r,i)=>a+r[i],0));
 ck(close(turn.reduce((a,b)=>a+b,0),nf),"projection rank");
 const second=matrix(E.length);
 for(let i=0;i<E.length;i++)for(let j=0;j<=i;j++){const p=block(i,j),f=p.reduce((a,r)=>a+r.reduce((a,b)=>a+b*b,0),0);second[i][j]=second[j][i]=f;pairs++;}
 for(let i=0;i<E.length;i++){ck(close(turn[i],second[i].reduce((a,b)=>a+b,0)),"projection square row");rows++;}
 for(let i=0;i<N;i++){
  const neighbor=incident[i].map(k=>E[k].i===i?E[k].j:E[k].i),D=neighbor.reduce((a,j)=>a+gam[j]-gam[i],0);
  ck(close(incident[i].reduce((a,k)=>a+turn[k],0),6+D),"star leverage identity");vertices++;
 }
 const w=E.map(()=>.2*(2*rnd()-1)),s=E.map(()=>.2*(2*rnd()-1));
 const exact=w.reduce((a,x,i)=>a+x*s[i]*(1.5-turn[i])+.5*x*second[i].reduce((q,v,j)=>q+v*s[j],0),0);
 const z=(t,v)=>{const u=E.map((e,k)=>1+t*w[k]+v*s[k]);return -.5*cholesky(lap(u),false)-1.5*u.reduce((a,b)=>a+Math.log(b),0)};
 const h=.001;
 ck(close((z(h,h)-z(h,-h)-z(-h,h)+z(-h,-h))/(4*h*h),exact,2e-6),"mixed score finite difference");hess++;
 for(const q of [0,.04,.28]){const a=1+q;ck(close(z(0,0)-(-.5*cholesky(lap(one.map(()=>a)),false)-1.5*E.length*Math.log(a)),nf*Math.log(a)),"global rescale");}
 const faces=[];
 for(let x=0;x<N;x++)for(let d=0;d<3;d++)for(let j=d+1;j<3;j++)faces.push([3*x+d,3*nb(x,d)+j,3*nb(x,j)+d,3*x+j]);
 const conflict=E.map(()=>new Set());
 for(const face of faces)for(const a of face)for(const b of face)if(a!==b)conflict[a].add(b);
 const c=[];
 for(let i=0;i<E.length;i++){const used=new Set([...conflict[i]].filter(k=>k<i).map(k=>c[k]));let j=0;while(used.has(j))j++;c.push(j);}
 for(const face of faces){ck(new Set(face.map(x=>c[x])).size===4,"separate conditional sign sites");for(let i=0;i<4;i++)ck(faces.filter(r=>r.includes(face[i])&&r.includes(face[(i+2)%4])).length===1,"opposite-edge isolation");colored++;}
}
// Same adjoint matrices for U and -U, but opposite fundamental trace.
const theta=.713;
ck(close(Math.cos(2*theta),Math.cos(2*(theta+Math.PI)))&&close(Math.cos(theta+Math.PI),-Math.cos(theta)),"center/adjoint control");
console.log(JSON.stringify({vertices,pairs,projectionRows:rows,mixedHessians:hess,checkedPlaquetteSignSupports:colored,centerAdjointContrast:true}));

// A true 12-link/6-face cube sign system with deliberately frustrated face couplings.
const B=[[0,1,2,3],[4,5,6,7],[0,9,4,8],[2,10,6,11],[1,10,5,9],[3,11,7,8]];
const col=[];
for(let e=0;e<12;e++){let j=0;const used=new Set(B.filter(p=>p.includes(e)).flatMap(p=>p.filter(i=>i<e)).map(i=>col[i]));while(used.has(j))j++;col.push(j);}
let exactSignSums=0;
for(const z of [0,.17,.93,1.9])for(let j=0;j<4;j++){
 const a=B.map((_,i)=>(i===0?-1:1)*(.15+.8*rnd())), b=B.map(()=>2*rnd()-1),Z=[0,0,0],Cs=Array.from({length:1+Math.max(...col)},()=>new Map());
 for(let k=0;k<(1<<12);k++){
  const s=e=>((k>>e)&1)?1:-1, pf=B.map(p=>p.reduce((q,e)=>q*s(e),1));
  const w=Math.exp(z*pf.reduce((n,v,p)=>n+a[p]*v,0)),m=pf.reduce((n,v,p)=>n+a[p]*v*b[p],0);
  Z[0]+=w;Z[1]+=w*m;Z[2]+=w*m*m;
  for(let c=0;c<Cs.length;c++){
   let mask=k;col.forEach((v,e)=>{if(v===c)mask&=~(1<<e);});
   const q=Cs[c].get(mask)||[0,0,0];q[0]+=w;q[1]+=w*m;q[2]+=w*m*m;Cs[c].set(mask,q);
  }
 }
 const v=Z[2]/Z[0]-(Z[1]/Z[0])**2;
 const c0=Math.cosh(4*z)**-4/13;
 ck(v+1e-10>=c0*a.reduce((n,x,i)=>n+(x*b[i])**2,0),"center-sign floor");
 for(const cm of Cs){
  const d=[...cm.values()].reduce((n,q)=>n+q[2]-q[1]**2/q[0],0)/Z[0];
  ck(v+1e-10>=d,"conditional sign variance paid by total variance");
 }
 exactSignSums++;
}
console.log(JSON.stringify({exactSignSums,signStatesPerSum:4096}));
