// Exact equality over prime fields for rational unit-quaternion Wilson stencils.
// Epsilon is nilpotent only in the separate Taylor witness; it is not numerical evidence.
function verify(P,edge=3){
 const mod=x=>((x%P)+P)%P;
 const inv=n=>{let r=1,x=mod(n),m=P-2;for(;m;m>>=1,x=mod(x*x))if(m&1)r=mod(r*x);return r};
 const half=inv(2),cross=(u,v)=>[mod(u[1]*v[2]-u[2]*v[1]),mod(u[2]*v[0]-u[0]*v[2]),mod(u[0]*v[1]-u[1]*v[0])];
 const add=(u,v)=>u.map((x,i)=>mod(x+v[i])),neg=u=>u.map(x=>mod(-x)),sub=(u,v)=>add(u,neg(v)),sc=(s,u)=>u.map(x=>mod(s*x)),dot=(u,v)=>mod(u.reduce((s,x,i)=>s+x*v[i],0));
 const co=q=>[q[0],...neg(q.slice(1))],im=q=>q.slice(1);
 const qm=(q,r)=>[mod(q[0]*r[0]-dot(im(q),im(r))),...add(add(sc(q[0],im(r)),sc(r[0],im(q))),cross(im(q),im(r)))];
 const V=edge**3,ds=[1,edge,edge**2],shift=(x,i,t=1)=>x+((((Math.floor(x/ds[i])%edge+t)%edge+edge)%edge)-Math.floor(x/ds[i])%edge)*ds[i];
 const index=Array.from({length:V},(_,i)=>i), dirs=[0,1,2],pairs=[[0,1],[0,2],[1,2]];
 const Z=[0,0,0], s3=inv(3);
 const UQ=[[3,0,0,0],[1,2,2,0],[2,-1,0,2],[0,3,0,0],[0,0,0,3],[1,0,-2,2]].map(x=>sc(s3,x));
 let def=0, prod=0, score=0;
 for(let seed=1;seed<=5;seed++){
  const U=Array.from({length:V},(_,x)=>dirs.map(i=>UQ[(x*x+seed*(x+3*i)+i*x+i*i)%UQ.length]));
  const Pq=(x,i,j)=>qm(qm(qm(U[x][i],U[shift(x,i)][j]),co(U[shift(x,j)][i])),co(U[x][j]));
  const F=Array.from({length:V},(_,x)=>dirs.map(i=>dirs.map(j=>im(Pq(x,i,j)))));
  const plus=(x,i,A)=>im(qm(qm(U[x][i],[0,...A(shift(x,i))]),co(U[x][i])));
  const minus=(x,i,A)=>{const y=shift(x,i,-1),u=U[y][i];return im(qm(qm(co(u),[0,...A(y)]),u))};
  const D=(x,i,A)=>sub(plus(x,i,A),A(x)),B=(x,n,A)=>sc(half,add(A(x),minus(x,n,A)));
  const comm=(x,i,n,A)=>sub(plus(x,i,y=>minus(y,n,A)),minus(x,n,y=>plus(y,i,A)));
  const f=x=>mod(x*x+seed+24*(x%edge));
  const Lf=(x,i)=>mod(f(shift(x,i))-f(x));
  for(const nu of dirs){
   const Y=(x,i)=>B(x,nu,y=>F[y][i][nu]);
   let force=0,cur=0,rem=0,div=0,gradQ=0;
   for(const x of index){
    for(const i of dirs){
     let G=Z;for(const j of dirs)G=add(G,sub(F[x][i][j],minus(x,j,y=>F[y][i][j])));
     force=mod(force+f(x)*dot(Y(x,i),G));
     if(i!==nu){
      const r=Pq(x,i,nu)[0];
      div=mod(div+3*half*f(x)*mod(r-Pq(shift(x,nu,-1),i,nu)[0]));
      gradQ=mod(gradQ-assumedHalf(3,Lf(x,nu),r));
     }
    }
    for(const [i,j] of pairs){
     const W=y=>F[y][i][j], delta=sc(half,sub(plus(x,nu,W),minus(x,nu,W)));
     const actual=add(sub(D(x,i,y=>Y(y,j)),D(x,j,y=>Y(y,i))),delta);
     const cyc=y=>add(sub(D(y,i,z=>F[z][j][nu]),D(y,j,z=>F[z][i][nu])),D(y,nu,z=>F[z][i][j]));
     const fact=add(B(x,nu,cyc),sc(half,sub(comm(x,i,nu,y=>F[y][j][nu]),comm(x,j,nu,y=>F[y][i][nu]))));
     if(actual.join()!=fact.join())throw Error("noncommuting residual"); def++;
     rem=mod(rem+f(x)*dot(W(x),actual));
     cur=mod(cur+Lf(x,i)*dot(W(x),plus(x,i,y=>Y(y,j)))-Lf(x,j)*dot(W(x),plus(x,j,y=>Y(y,i)))+Lf(x,nu)*half*dot(W(x),plus(x,nu,W)));
    }
   }
   if(force!==mod(cur+rem))throw Error("matched current");prod++;
   if(div!==gradQ)throw Error("quantum divergence sign"); score++;
  }
 }
 function assumedHalf(v,x,y){return mod(half*v*x*y)}
 const zero=[0,0,0,0],one=[1,0,0,0];
 const qprod=(Q,R)=>[qm(Q[0],R[0]),add(qm(Q[0],R[1]),qm(Q[1],R[0])),add(add(qm(Q[0],R[2]),qm(Q[1],R[1])),qm(Q[2],R[0]))];
 const qinv=Q=>Q.map(co);
 const qe=w=>[one,[0,...w],[mod(-half*dot(w,w)),0,0,0]];
 const Ad=(Q,F)=>{const R=qprod(qprod(Q,[[...zero],[0,...F[0]],[0,...F[1]]]),qinv(Q));return [im(R[1]),im(R[2])]};
 const pm=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],ps=(a,b)=>[sub(a[0],b[0]),sub(a[1],b[1])];
 function cubic(entries,nu=0){
  const A=Array.from({length:V},()=>dirs.map(()=>qe(Z)));
  for(const [x,i,basis] of entries){const w=Z.slice();w[basis]=1;A[x][i]=qe(w)}
  const Fs=index.map(x=>dirs.map(i=>dirs.map(j=>{const Q=qprod(qprod(qprod(A[x][i],A[shift(x,i)][j]),qinv(A[shift(x,j)][i])),qinv(A[x][j]));return [im(Q[1]),im(Q[2])]})));
  const backward=(x,k,F)=>{const y=shift(x,k,-1);return Ad(qinv(A[y][k]),F(y))};
  let a2=0,a3=0;
  for(const x of index)for(const i of dirs){
   const U=pm(Fs[x][i][nu],backward(x,nu,y=>Fs[y][i][nu]));
   let Vv=[Z,Z];for(const j of dirs)Vv=pm(Vv,ps(Fs[x][i][j],backward(x,j,y=>Fs[y][i][j])));
   a2=mod(a2+half*dot(U[0],Vv[0]));
   a3=mod(a3+half*mod(dot(U[0],Vv[1])+dot(U[1],Vv[0])));
  }
  return [a2,a3];
 }
 let witness=null;
 for(let s=1;s<=20&&!witness;s++){
  // Deterministic mixed three-color starting configurations.
  let ent=[];let z=s;
  for(let i=0;i<22;i++){z=(71*z+31)%2039;const e=[z%V,(z>>3)%3,(z>>5)%3];if(!ent.some(r=>r[0]===e[0]&&r[1]===e[1]))ent.push(e);}
  const v=cubic(ent);
  if(v[0])throw Error("free quadratic failed");
  if(v[1]){
   for(let k=ent.length-1;k>=0;k--){const sub=ent.filter((_,j)=>j!==k);if(cubic(sub)[1])ent=sub}
   witness={entries:ent,values:cubic(ent)};
  }
 }
 if(!witness)throw Error("no cubic witness");
 return {P,def,prod,score,witness};
}
const a=verify(1009),b=verify(1013);
if(JSON.stringify(a.witness.entries)!==JSON.stringify(b.witness.entries))throw Error("different witnesses");
console.log(JSON.stringify([a,b]));

// Independent witness: real second-order plaquette/transport Taylor data.
// Every imaginary second-order coefficient is integral; track 2*Y to avoid halves.
function exactCubic(n){
 const d=[1,n,n*n],size=n**3,dirs=[0,1,2],Z=[0,0,0];
 const move=(s,i,t=1)=>{const r=Math.floor(s/d[i])%n;return s+((r+t+n)%n-r)*d[i]};
 const add=(a,b)=>a.map((u,i)=>u+b[i]),neg=a=>a.map(u=>-u),scl=(a,m)=>a.map(u=>m*u);
 const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const dot=(a,b)=>a.reduce((s,u,i)=>s+u*b[i],0);
 const A=Array.from({length:size},()=>[Z,Z,Z]);A[0][0]=[1,0,0];A[1][1]=[0,1,0];A[1+n*n][1]=[0,0,1];
 const F=A.map((u,s)=>dirs.map(i=>dirs.map(j=>{
  const v=[u[i],A[move(s,i)][j],neg(A[move(s,j)][i]),neg(u[j])];
  let lin=Z,quad=Z;for(let b=0;b<4;b++){lin=add(lin,v[b]);for(let a=0;a<b;a++)quad=add(quad,cross(v[a],v[b]));}
  return [lin,quad];
 })));
 function back(s,k,i,j){
  const t=move(s,k,-1),[a,b]=F[t][i][j];
  return [a,add(b,scl(cross(A[t][k],a),-2))];
 }
 let Q=0,C=0;const detail=[];
 for(let s=0;s<size;s++)for(const i of dirs){
  const u=F[s][i][0],v=back(s,0,i,0),y=add(u[0],v[0]),z=add(u[1],v[1]);
  let G=Z,H=Z;
  for(const j of dirs){const a=F[s][i][j],b=back(s,j,i,j);G=add(G,add(a[0],neg(b[0])));H=add(H,add(a[1],neg(b[1])));}
  Q+=dot(y,G);const c=dot(y,H)+dot(z,G);C+=c;if(c)detail.push([s,i,c]);
 }
 if(Q!==0||C!==-1)throw Error("sparse cube exact witness failed");
 return {n,twoQuadratic:Q,twoCubic:C,detail};
}
console.log(JSON.stringify([3,4,5,6].map(exactCubic)));
