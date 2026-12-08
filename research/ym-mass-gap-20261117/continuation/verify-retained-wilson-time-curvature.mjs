// Retained-mean identity, plateau removal and time curvature on a positive finite-state ring.
// Exact arithmetic verifies the operator algebra, not the ambient SU(2) lattice.
const d=3, nvals=[6,7,8], A=[[4n,1n,1n],[1n,4n,1n],[1n,1n,4n]], id=A.map((row,i)=>row.map((_,j)=>BigInt(i===j)));
const mul=(X,Y)=>X.map((row)=>Y[0].map((_,j)=>row.reduce((s,v,k)=>s+v*Y[k][j],0n)));
const pow=n=>{let y=id;while(n--)y=mul(y,A);return y;};
const tr=m=>m.reduce((s,r,i)=>s+r[i],0n);
const diag=v=>v.map((a,i)=>v.map((_,j)=>i===j?a:0n));
const sub=(X,Y)=>X.map((r,i)=>r.map((x,j)=>x-Y[i][j]));
const transpose=X=>X[0].map((_,j)=>X.map(r=>r[j]));
const C=(n,l,v,w)=>tr(mul(mul(mul(pow(n-l),diag(v)),pow(l)),diag(w)));
function verify(x,msg){if(!x)throw Error(msg);}
let assertions=0, exteriorChecks=0, pathEntries=0, strict=0, cases=0;
const srcs=[[1n,0n,0n],[0n,1n,0n],[3n,-2n,4n],[1n,1n,1n],[3n,7n,4n]];
for(const n of nvals)for(let l=2;l<=n-2;l++)for(const v of srcs) for(const w of srcs){
  const alpha=sub(mul(A,diag(v)),mul(diag(v),A));
  const gamma=sub(mul(A,diag(w)),mul(diag(w),A));
  const dd=C(n,l+1,v,w)+C(n,l-1,v,w)-2n*C(n,l,v,w);
  verify(dd===tr(mul(mul(mul(pow(n-l-1),alpha),pow(l-1)),transpose(gamma))),"commutator polarization");
  assertions++;
  verify(dd===C(n,l+1,w,v)+C(n,l-1,w,v)-2n*C(n,l,w,v),"symmetry");
  assertions++;
  if(v===w){
    if(v.every(x=>x===v[0]))verify(dd===0n,"pure plateau");
    else {verify(dd>0n,"strict positive nonconstant");strict++;}
  }
}
for(const n of nvals)for(let l=2;l<=n-2;l++){
  // Sum out two separated time positions by exact product conditionals.
  // All 3^(n-2) exterior histories retain the endpoint-neighbor data.
  const v=srcs[2], w=srcs[4], assignment=Array(n).fill(0);
  let total=0n,normal=0n;
  for(let code=0;code<3**(n-2);code++){
    let q=code;
    for(let t=0;t<n;t++)if(t!==0&&t!==l){assignment[t]=q%3;q=Math.floor(q/3);}
    let base=1n;
    for(let t=0;t<n;t++){
      const j=(t+1)%n;
      if(t!==0&&t!==l&&j!==0&&j!==l)base*=A[assignment[t]][assignment[j]];
    }
    const row=(t,values)=>{let den=0n,num=0n;for(let x=0;x<3;x++){
      const force=A[assignment[(t+n-1)%n]][x]*A[x][assignment[(t+1)%n]];
      den+=force;num+=force*values[x];}
      return [den,num];
    };
    const [d1,n1]=row(0,v),[d2,n2]=row(l,w);
    let seen=0n,actual=0n;
    for(let x=0;x<3;x++)for(let y=0;y<3;y++){
      assignment[0]=x;assignment[l]=y;
      let p=1n;for(let t=0;t<n;t++)p*=A[assignment[t]][assignment[(t+1)%n]];
      seen+=p;actual+=p*v[x]*w[y];pathEntries++;
    }
    verify(seen===base*d1*d2 && actual===base*n1*n2,"exact marginal balance");
    normal+=base*d1*d2;total+=base*n1*n2;exteriorChecks++;
  }
  verify(total===C(n,l,v,w)&&normal===tr(pow(n)),"full conditional comparison");cases++;
}
console.log(JSON.stringify({assertions,exteriorChecks,pathEntries,periodLagCases:cases,strict}));
