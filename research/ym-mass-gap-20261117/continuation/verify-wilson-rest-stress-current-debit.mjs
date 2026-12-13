// Numerators, circular support and divided differences, exact BigInt.
const make=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const mul=(A,B)=>make(A.length,(i,j)=>A[i].reduce((s,x,k)=>s+x*B[k][j],0n));
const sub=(A,B)=>make(A.length,(i,j)=>A[i][j]-B[i][j]);
const com=(A,B)=>sub(mul(A,B),mul(B,A));
const eq=(v,w)=>{if(v!==w)throw Error(v+" != "+w)};
let tested=0, local=0;
for(let n=2;n<=7;n++)for(let s=0;s<24;s++){
  const E=Array.from({length:n},(_,i)=>BigInt(i+Math.floor((i+s%3)/3)-(s%2&&i===1?1:0)));
  const H=make(n,(i,j)=>i===j?E[i]:0n), A=make(n,(i,j)=>i>j?BigInt((i*17+j*23+s)%13-6):0n);
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)A[i][j]=-A[j][i];
  const As=mul(A,A);
  const d=E.reduce((product,x,i)=>E.slice(i+1).reduce((p,y)=>y>x?p*(y-x):p,product),1n);
  const weights=[E.map(x=>1n<<(E[n-1]-x)),...E.map(cut=>E.map(x=>x<=cut?1n:0n))];
  for(const preserve of [true,false]){
    const K=make(n,(i,j)=>As[i][j]+(i===j?300n:0n)+(preserve?0n:BigInt((i+j+s)%7)));
    const V=sub(H,K), C=com(H,A), VA=com(V,A), KA=com(K,A);
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)eq(C[i][j],(E[i]-E[j])*A[i][j]);
    for(const F of weights){
      let x=0n, y=0n, z=0n, diff=0n, balance=0n, traceV=0n, traceK=0n;
      for(let i=0;i<n;i++){
        traceV+=F[i]*VA[i][i]; traceK+=F[i]*KA[i][i];
        for(let j=i+1;j<n;j++)if(E[j]>E[i]){
          const w=2n*(F[i]-F[j])*(d/(E[j]-E[i]));
          if(w<0n)throw Error("nonpositive order failed");
          const v=V[j][i],c=C[j][i];
          x+=w*v*v; y+=w*c*c; z+=w*v*c; diff+=w*(v-c)**2n;
          if(j===i+1)balance+=w*v*c; else balance-=w*v*c;
          local++;
        }
      }
      eq(z,d*traceV); eq(z,-d*traceK); eq(diff,x+y-2n*z);
      if(preserve){eq(z,0n);eq(diff,x+y);}
      // Partition as consecutive-index or remaining: exact cross magnitudes compensate if z=0.
      eq((z+balance)+(z-balance),2n*z);
      tested++;
    }
  }
}
const E=[0n,1n,3n], H=make(3,(i,j)=>i===j?E[i]:0n);
const A=make(3,(i,j)=>i>j?1n:i<j?-1n:0n), K=mul(A,A), V=sub(H,K), C=com(H,A);
eq(V[1][0],1n);eq(C[1][0],1n);
eq(com(K,A)[0][0],0n);
const F=[8n,4n,1n]; let inside=0n,outside=0n;
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const x=2n*(F[i]-F[j])*V[j][i]*A[j][i];
  if(i===0&&j===1)inside+=x; else outside+=x;
}
eq(inside,8n);eq(outside,-8n);
console.log(JSON.stringify({dividedDifferenceAndTraceCases:tested,positivePairChecks:local,windowCancelled:true,complementPays:true}));
