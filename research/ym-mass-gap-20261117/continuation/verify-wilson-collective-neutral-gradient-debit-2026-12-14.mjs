// Independent algebraic thermal controls and a literal shared-edge color check.
function verify() {
 const ck=(x,m)=>{if(!x)throw Error(m)};
 const zero=n=>Array.from({length:n},()=>new Float64Array(n));
 const add=(A,B,a=1,b=1)=>A.map((r,i)=>r.map((v,j)=>a*v+b*B[i][j]));
 const I=n=>{const z=zero(n);for(let i=0;i<n;i++)z[i][i]=1;return z};
 function mul(A,B){const n=A.length,C=zero(n);for(let i=0;i<n;i++)for(let k=0;k<n;k++){const v=A[i][k];if(v!==0)for(let j=0;j<n;j++)C[i][j]+=v*B[k][j]}return C}
 const comm=(A,B)=>add(mul(A,B),mul(B,A),1,-1);
 const mx=A=>Math.max(...A.map(r=>Math.max(...r.map(Math.abs))));
 const close=(x,y)=>Math.abs(x-y)<2e-9*(1+Math.abs(x)+Math.abs(y));
 const expt=(R,A)=>{let x=0;for(let i=0;i<R.length;i++)for(let j=0;j<R.length;j++)x+=R[i][j]*A[j][i];return x};
 function gibbs(H,B){
  const n=H.length,row=Math.max(...H.map(r=>r.reduce((s,v)=>s+Math.abs(v),0)));
  const k=Math.max(0,Math.ceil(Math.log2(Math.max(1,2*B*row)))),S=add(H,H,-B/2**k,0);
  let R=I(n),v=I(n);
  for(let i=1;i<=28;i++){v=add(mul(v,S),v,1/i,0);R=add(R,v)}
  for(let i=0;i<k;i++)R=mul(R,R);
  return add(R,R,1/expt(R,I(n)),0);
 }
 let exact=0,gradients=0,stationarity=0,weakRest=[];
 for(const L of [4,5]){
  const n=2**L,Delta=.9,K=zero(n),energies=[],Ux=[];
  for(let i=0;i<n;i++){const pop=i.toString(2).split('1').length-1;K[i][i]=Delta*pop;energies.push(pop)}
  for(let x=0;x<L;x++){
   const A=zero(n),p=1<<x,q=1<<((x+1)%L);
   for(let k=0;k<n;k++){
    const a=(k&p)?1:-1,b=(k&q)?1:-1;
    A[k][k]=.3*a*b+.17*a;
    if(a!==b)A[k^p^q][k]=.7;
    A[k^p][k]=.6+.2*b;
   }
   Ux.push(A);
  }
  const Ax=Ux.map(A=>A.map((r,i)=>r.map((v,j)=>energies[i]===energies[j]?v:0)));
  const Yx=Ux.map(A=>A.map((r,i)=>r.map((v,j)=>energies[i]===energies[j]?0:v/(Delta*(energies[i]-energies[j])))));
  const sum=A=>A.reduce((x,y)=>add(x,y),zero(n)),U=sum(Ux),U0=sum(Ax),Y=sum(Yx);
  ck(mx(add(comm(K,Y),add(U,U0,1,-1),1,-1))<1e-12,"local spectral inverse");
  for(const g of [.005,.03,.08,.23,.7,1.5])for(const B of [.4,1.7,3.1]){
   const H=add(K,U,1,g),rho=gibbs(H,B);
   ck(mx(comm(rho,H))<1e-10,"Gibbs stationarity");stationarity++;
   const D=Ax.map(A=>Ax.map(a=>expt(rho,comm(A,comm(U0,a)))));
   for(const r of D)ck(Math.abs(r.reduce((s,t)=>s+t,0))<1e-9,"row neutrality");
   for(let j=0;j<L;j++)ck(Math.abs(D.reduce((s,t)=>s+t[j],0))<1e-9,"column neutrality");
   for(let k=0;k<L;k++){
    const f=Array.from({length:L},(_,x)=>Math.cos(2*Math.PI*k*x/L)/Math.sqrt(L));
    const X=sum(Ax.map((A,x)=>add(A,A,f[x],0)));
    const d=expt(rho,comm(X,comm(H,X))),q=comm(X,comm(Y,X));
    const a=expt(rho,comm(X,comm(U0,X))),z=expt(rho,comm(U,q));
    ck(close(d,g*a-g*g*z)&&d>=-1e-9,"actual equilibrium debit");
    let v=0;for(let i=0;i<L;i++)for(let j=0;j<L;j++)v-=.5*D[i][j]*(f[i]-f[j])**2;
    ck(close(a,v),"spatial squared gradient");
    if(k===0){ck(Math.abs(a)<1e-9,"neutral rest cancellation");if(B===1.7&&L===4)weakRest.push({g,physicalWeightedOverG4:d/g**2})}
    exact++;gradients++;
   }
  }
 }
 // Original two-square graph: exact shell arithmetic and a nonzero commutator.
 const E=([j,k,l])=>3*j*(j+2)+3*k*(k+2)+l*(l+2);
 const phi=[0,3,3],psi=[0,4,4],target=[1,4,3];
 const connected=[[0,2,2],[0,4,4],[1,3,2],[1,3,4]];
 ck(E(phi)===60&&E(psi)===96&&E(target)===96,"literal graph shells");
 ck(connected.filter(x=>E(x)===96).length===1&&connected.every(x=>E(x)!==60),"intercluster selection");
 ck((target[2]+1)*10===4*(target[0]+1)*(target[1]+1),"Haar projection 2/5");
 return {status:"PASS",exact,gradients,stationarity,weakRest,sharedEdgeSquaredCommNumerator:1,sharedEdgeSquaredCommDenominator:40};
}

console.log(JSON.stringify(verify()));
