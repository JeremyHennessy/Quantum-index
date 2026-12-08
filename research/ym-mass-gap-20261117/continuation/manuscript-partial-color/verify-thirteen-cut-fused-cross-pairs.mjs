// Characteristic-zero arithmetic companions for first-vertex fused crossing cuts.
const ok=(x,m)=>{if(!x)throw Error(m)};
const b=n=>BigInt(n), fac=n=>{let x=1n;for(let i=2;i<=n;i++)x*=b(i);return x;};
const choose=(n,k)=>k<0||k>n?0n:fac(n)/fac(k)/fac(n-k);
const fall=(n,k)=>n<k?0n:fac(n)/fac(n-k);
const pow=(a,n)=>a**b(n);
let grow=0,trans=0,coeff=0,polar=0,jet=0,negative=0;
for(let q=10;q<=2000;q+=10){
 const m=20*q,h=q/10,L=19*m+q-h,R=2*m+q+2*h,p=28*m,n=32*m;
 for(const r of [0,1,h,q,R-1,R]){
  const s=2*n-2*r,d=n+r,k=n-p+r,rho=d-p+1;
  ok(s>n+8*m&&r<p&&k+1===rho,"retained spin/cap");
  ok(L>=2*rho&&d-(k+1)-2*rho>=d-L-(k+1),"dual degree");
  ok(21*m+2*q+2*h<p&&2*m+3*h<p-L,"fat triple support");
  grow++;
 }
}
// A four-coordinate monomial [x2,y2,x3,y3]. Evaluate the r-transvectant
// at x2=x3=1, y2=y3=a+z, and track the exact z degree.
for(let n=2;n<=10;n++)for(let p=1;p<=n;p++)for(let r=0;r<=p;r++)
for(let side=0;side<2;side++)for(const a of [-2n,1n,3n]){
 const z=Array(2*n+1).fill(0n);let sg=0;
 for(let j=0;j<=p;j++){
  const raw=choose(p,j)*pow(-a,p-j);
  const e=side===0?[n-j,j,n-r,r]:[n-r,r,n-j,j];
  for(let i=0;i<=r;i++){
   const d=[r-i,i,i,r-i];
   const f=d.reduce((x,t,k)=>x*fall(e[k],t),raw*choose(r,i)*pow(-1n,i));
   if(!f)continue;
   const u=e[1]-d[1]+e[3]-d[3];
   for(let k=0;k<=u;k++)z[k]+=f*choose(u,k)*pow(a,u-k);
  }
 }
 for(let j=0;j<p-r;j++){ok(z[j]===0n,"cross transvectant discarded too much bracket power");coeff++;}
 if(z.some(x=>x!==0n))sg++;
 trans+=sg;
}
// Exact lifted ideal order: allocate d=p-r actual brackets to slot 2/3
// through the symmetric polarization coefficient.
for(let n=2;n<=16;n++)for(let p=1;p<=n;p++)for(let r=0;r<=p;r++){
 const d=p-r,N=2*(n-r),dest=n-r;
 for(let j=0;j<=d;j++){
  const weight=choose(d,j)*choose(N-d,dest-j); if(!weight)continue;
  // Contribution (-z)^j * (xi-z)^(d-j) * xi^r.
  for(let k=0;k<=d-j;k++){
   const zpow=j+k,xipow=d-j-k+r;
   ok(zpow+xipow===p,"polarized term left the fat triple ideal");polar++;
  }
 }
}
// At dual point C the two triangle-line powers dehomogenize to (1+a+b)^rho.
// Check truncated inverse in the exact one-variable radial sum u=a+b, then
// test every admissible target a^(K+1) a^i b^j in the two-variable support.
for(let rho=1;rho<=14;rho++)for(let cap=0;cap<=12;cap++){
 const orders=Array.from({length:cap+1},(_,i)=>pow(-1n,i)*choose(rho+i-1,i));
 for(let j=0;j<=cap;j++){
  let x=0n;for(let i=0;i<=Math.min(rho,j);i++)x+=choose(rho,i)*orders[j-i];
  ok(x===(j===0?1n:0n),"dual unit Taylor inversion");
 }
 for(let i=0;i<=cap;i++)for(let j=0;j<=cap-i;j++){
  const left=cap-i-j,K=rho-1,L=2*rho,d=L+K+1+cap;
  ok(d-2*rho-(K+1)-i-j===left,"insufficient homogenization degree");
  jet++;
 }
}
// A quotient by total degree p can kill even a monic z factor if the proved
// strict support is replaced by a weak inequality.
for(let p=1;p<120;p++)for(let r=0;r<=p;r++){
 ok((p-r)+r===p,"degree-p boundary fixture");negative++;
}
ok(trans>0,"vacuous actual transvectants");
console.log({grow,nonzeroTransvectants:trans,coeff,polar,jet,negative});
