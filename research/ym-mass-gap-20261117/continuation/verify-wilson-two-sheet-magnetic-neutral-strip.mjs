import assert from 'node:assert/strict';
const I=(n,b)=>{if(b===0)return n?0:1;let t=1;for(let j=1;j<=n;j++)t*=b/(2*j);let s=t;for(let k=1;k<500;k++){t*=b*b/(4*k*(k+n));s+=t;if(k>b/2&&t<=1e-16*s)break;}return s;};
const size=25,D=24, theta=i=>Math.PI*(i+1)/(size+1);
const C=Array.from({length:size},(_,i)=>Array.from({length:D+1},(_,n)=>Math.sin((n+1)*theta(i))/Math.sin(theta(i))));
const H=C.map((_,i)=>2*Math.sin(theta(i))**2/(size+1)),X=C.map(c=>c[1]/2);
let kernel=0,pair=0,chain=0;
for(const beta of [2,5,8,20,50,90]){
 const b0=I(1,beta), b=Array.from({length:D+1},(_,n)=>I(n+1,beta)/b0);
 const m0=Math.ceil(Math.log(1/8)/Math.log(b[1]));
 for(const m of [m0,m0+1,m0+2]){
  const lam=b.map(x=>x**m),r=lam[1], mu=lam.map((x,j)=>x*(j+1));
  const nu=C.map((c,i)=>H[i]*c.reduce((z,x,j)=>z+x*mu[j],0));
  assert.ok(nu.every(v=>v>0));
  const a=C[0].map((_,j)=>nu.reduce((z,p,i)=>z+p*(X[i]-r)*C[i][j],0));
  assert.ok(Math.abs(a[1]-2*((1+3*lam[2])/4-r*r))<1e-13);
  for(const t of [0,0.3,1,5,35]){
   const w=lam.map((k,j)=>(k*(t===0?(j===0?1:0):I(j+1,t)/I(1,t)))**2),u=w[1];
   const K=C.map(ci=>C.map(cj=>ci.reduce((z,p,j)=>z+w[j]*p*cj[j],0)));
   for(const row of K)for(const x of row){assert.ok(Math.abs(x-1)<=5*u+1e-14);kernel++;}
   const mult=f=>K.map(row=>row.reduce((z,k,j)=>z+k*nu[j]*f[j],0));
   const one=nu.map(()=>1), sum=(x,y)=>nu.reduce((z,p,i)=>z+p*x[i]*y[i],0);
   let F=one,G=X;
   for(let l=1;l<=5;l++){
    F=mult(F);G=mult(G);const z=sum(one,F),mean=sum(X,F)/z,cov=sum(X,G)/z-mean*mean;
    assert.ok(Math.abs(cov)<=(12*u)**l+1e-13);chain++;
    if(l===1){
     const A=w.reduce((z,w,j)=>z+w*a[j]*a[j],0),B=w.reduce((z,w,j)=>z+w*a[j]*mu[j],0);
     assert.ok(Math.abs(cov-(A/z-(B/z)**2))<1e-13);assert.ok(cov>=u*a[1]**2/z**2-1e-13);pair++;
    }
   }
  }
 }
}
console.log({kernel,pair,chain});
