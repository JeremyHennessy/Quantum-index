// Independent finite-model checks of the second local dressing and current geometry.
function verify(){
 const ck=(x,m)=>{if(!x)throw Error(m)},z=n=>Array.from({length:n},()=>new Float64Array(n));
 const add=(A,B,a=1,b=1)=>A.map((r,i)=>r.map((v,j)=>a*v+b*B[i][j]));
 function mul(A,B){const n=A.length,C=z(n);for(let i=0;i<n;i++)for(let k=0;k<n;k++){const v=A[i][k];if(v)for(let j=0;j<n;j++)C[i][j]+=v*B[k][j]}return C}
 const comm=(A,B)=>add(mul(A,B),mul(B,A),1,-1),mx=A=>Math.max(...A.map(r=>Math.max(...r.map(Math.abs))));
 let graded=0,identities=0,rest=0,localCurrent=0,phase=0,restRemainders=[];
 for(const L of [3,4,5]){
  const n=2**L,D=.8,K=z(n),e=[];const Ux=[];
  for(let i=0;i<n;i++){e[i]=i.toString(2).split('1').length-1;K[i][i]=D*e[i]}
  for(let x=0;x<L;x++){
   const M=z(n),a=1<<x,b=1<<((x+1)%L);
   for(let i=0;i<n;i++){
    const p=i&a?1:-1,q=i&b?1:-1;
    M[i][i]=.43*p*q+.07*p+.03*x*q;
    if(p!==q)M[i^a^b][i]=.6;
    M[i^a][i]=.54+.21*q;
   }
   Ux.push(M);
  }
  const sum=(A,f=A.map(()=>1))=>A.reduce((a,b,i)=>add(a,b,1,f[i]),z(n));
  const P=A=>A.map((r,i)=>r.map((v,j)=>e[i]===e[j]?v:0));
  const G=A=>A.map((r,i)=>r.map((v,j)=>e[i]===e[j]?0:v/(D*(e[i]-e[j]))));
  const A=Ux.map(P),Ys=Ux.map(G),U=sum(Ux),V=sum(A),Y=sum(Ys),C=add(U,V,1,-1);
  const Ws=Ys.map(y=>P(comm(C,y))),W=sum(Ws);
  ck(mx(add(comm(K,Y),C,1,-1))<1e-12,"original local inverse");
  for(let m=0;m<L;m++){
   const f=Array.from({length:L},(_,x)=>Math.cos(2*Math.PI*m*x/L)/Math.sqrt(L));
   const X=sum(A,f),Wf=sum(Ws,f),J=comm(V,X),Z=comm(U,comm(Y,X));
   const Lf=add(Z,comm(U,Wf),1,.5),N=P(Lf),Q=G(Lf);
   const expected=add(comm(W,X),comm(V,Wf),.5,.5);
   ck(mx(add(P(Z),comm(W,X),1,-.5))<2e-11&&mx(add(N,expected,1,-1))<2e-11,"projected virtual commutator");graded++;
   let J2=z(n),N2=z(n);
   for(let y=0;y<L;y++)for(let x=0;x<L;x++){
    J2=add(J2,comm(A[x],A[y]),1,.5*(f[y]-f[x]));
    N2=add(N2,comm(Ws[x],A[y]),1,.5*(f[y]-f[x]));
   }
   ck(mx(add(J,J2,1,-1))<2e-11&&mx(add(N,N2,1,-1))<2e-11,"two exact local current differences");
   localCurrent++;
   for(const g of [.002,.02,.1,.4,1.1]){
    const H=add(K,U,1,g),dressed=add(add(add(X,comm(Y,X),1,-g),Wf,1,-g/2),Q,1,g*g);
    const actual=comm(H,dressed),target=add(add(J,N,g,-g*g),comm(U,Q),1,g*g*g);
    ck(mx(add(actual,target,1,-1))<1e-10,"exact second-order dressing");identities++;
    if(m===0){
     ck(mx(J)<1e-12&&mx(N)<1e-12,"no rest current term");
     const remainder=mx(actual)/(g**3);
     ck(Math.abs(remainder-mx(comm(U,Q)))<2e-6,"rest cubic remainder");
     rest++;if(L===4)restRemainders.push(remainder);
    }
   }
  }
 }
 for(let i=0;i<301;i++){
  const u=(i-150)/31,v=(i-150)**2/859;
  const k=[Math.cos(u),Math.sin(u)],l=[Math.cos(v),Math.sin(v)],kl=[Math.cos(u+v),Math.sin(u+v)];
  for(let j=0;j<2;j++){
   const a=(+(j===0)+k[j]+l[j]+kl[j])/4-(+(j===0)+k[j])/2;
   const b=(l[j]+kl[j]-+(j===0)-k[j])/4;
   ck(Math.abs(a-b)<1e-13,"opposite-edge phase geometry");phase++;
  }
 }
 return {status:"PASS",graded,identities,rest,localCurrent,phase,restRemainders};
}

console.log(JSON.stringify(verify()));
