const ok=(x)=>{if(!x)throw Error("failed exact control");n++}; let n=0;
const mm=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,x,k)=>s+x*b[k][j],0n)));
const tr=a=>a[0].map((_,i)=>a.map(r=>r[i]));
const pow=(a,m)=>{let p=[[1n,0n],[0n,1n]];while(m--)p=mm(p,a);return p};
const sm=a=>a[0][0]+a[1][1];
for(let d=4n;d<=36n;d++){
  const A=[[d*d,d],[d,2n]], U=[[3n,-4n],[4n,3n]], B=mm(U,A), R=A.map(r=>r.map(x=>5n*x)), T=mm(tr(R),R);
  ok(B.flat().every(x=>x>0n));ok(A[0][0]*A[1][1]-A[1][0]*A[0][1]===d*d);
  const m=mm(tr(B),B);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++){ok(m[i][j]===T[i][j]);ok(4n*B[1][i]*B[1][j]>T[i][j]);}
  for(let k=1;k<=8;k++){
    const M=pow(T,k), z=sm(M);const E=mm(mm(B,pow(T,k-1)),tr(B));
    ok(sm(E)===z); ok(4n*E[1][1]>z);ok(M[1][1]*d*d<2n*z);
    // Direct site-ring enumeration with one specified midpoint held at 2.
    let e=0n,s=0n;
    for(let mask=0;mask<2**k;mask++){
      const x=Array.from({length:k},(_,i)=>(mask>>i)&1);
      let u=1n;
      for(let i=1;i<k;i++)u*=T[x[i]][x[(i+1)%k]];
      s+=u*T[x[0]][x[k===1?0:1]];
      e+=u*B[1][x[0]]*B[1][x[k===1?0:1]];
    }
    ok(z===s && E[1][1]===e);
  }
}
console.log(n+" exact checks");
