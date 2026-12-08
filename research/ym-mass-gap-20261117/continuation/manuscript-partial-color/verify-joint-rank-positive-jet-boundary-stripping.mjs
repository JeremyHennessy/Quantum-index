const p=65521;
const mod=x=>(x%p+p)%p;
const pow=(x,k)=>{let a=1;while(k){if(k&1)a=mod(a*x);x=mod(x*x);k>>=1;}return a;};
const inv=x=>pow(x,p-2);
const choose=Array.from({length:60},(_,n)=>Array(n+1).fill(1));
for(let n=1;n<60;n++)for(let i=1;i<n;i++)choose[n][i]=mod(choose[n-1][i-1]+choose[n-1][i]);
const C=(n,k)=>(n>=0&&k>=0&&k<=n)?choose[n][k]:0;
const fac=Array(60).fill(1); for(let i=1;i<60;i++)fac[i]=mod(fac[i-1]*i);
const fall=(n,k)=>mod(fac[n]*inv(fac[n-k]));
const sgn=k=>k%2?-1:1;
let values=0, minors=0;
for(let q=2;q<=14;q++)for(let m=1;m<q;m++)for(let dlt of new Set([0,m-1,Math.floor(m/2)])){
  const U=q+1+dlt,V=q+m-dlt,d=q-m;
  const matrix=[];
  for(let r=0;r<d;r++){
    const W=[];
    for(let a=0;a<=q-r;a++)for(let b=0;b<=r;b++){
      const i=r+a,j=q+1+b-i;
      W.push([i,j,mod(mod(sgn(q-a-b)*C(q-r,a)*C(r,b))*mod(inv(C(U,i))*inv(C(V,j))))]);
    }
    const F=(x,y)=>mod(W.reduce((s,[i,j,w])=>s+mod(mod(w*C(x,i))*C(y,j)),0));
    for(let v=0;v<=q;v++){
      for(let u=0;u+v<=q;u++){
        const exact=u+v<q?0:mod(mod(sgn(q+v-r)*fac[q-r]*fac[r])*mod(C(v,r)*mod(inv(fall(U,u))*inv(fall(V,v)))));
        if(F(u,v)!==0||F(U-u,V-v)!==exact)throw Error('dual boundary');
        values+=2;
      }
    }
    // Rebuild determinant on the actual boundary points, not the rows of the analytic factorization.
    matrix[r]=Array.from({length:d},(_,t)=>mod(Array.from({length:m+2},(_,j)=>{
      const v=q-t-j, u=q-v; return mod(sgn(j)*C(m+1,j)*F(U-u,V-v));
    }).reduce((s,x)=>s+x,0)));
  }
  const M=matrix.map(a=>a.slice());
  for(let col=0;col<d;col++){
    let r=M.findIndex((a,i)=>i>=col&&a[col]!==0);
    if(r<0)throw Error('modular full rank');
    [M[col],M[r]]=[M[r],M[col]];
    for(r=col+1;r<d;r++){
      const f=mod(M[r][col]*inv(M[col][col]));
      for(let j=col;j<d;j++)M[r][j]=mod(M[r][j]-f*M[col][j]);
    }
    minors++;
  }
}
let stripCounts=0;
for(let A=1;A<=35;A++)for(let B=1;B<=40;B++){
  let layers=0;
  for(let i=0;i<Math.min(A,B);i++)layers+=A+B-2*i-1;
  if(layers!==A*B)throw Error('boundary layer count');
  stripCounts++;
}
console.log({values,independentPivots:minors,stripCounts});
