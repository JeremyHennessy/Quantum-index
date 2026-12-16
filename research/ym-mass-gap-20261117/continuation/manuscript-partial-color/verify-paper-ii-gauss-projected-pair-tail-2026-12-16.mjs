import assert from 'node:assert/strict';
let checks=0;const ok=(x,m)=>{assert.ok(x,m);checks++};
const bin=(n,k)=>{if(k<0||k>n)return 0;let b=1;for(let j=1;j<=k;j++)b=b*(n-j+1)/j;return b};
function tails(n){
 const a=[1];for(let j=0;j<=n;j++)a.push(a[j]*(n-j)*(2*n-j)/((n+j+1)*(2*n+j+1)));
 return a;
}
for(let n=1;n<=95;n++){
 const a=tails(n);let s=0;
 for(let j=0;j<=n;j++){
  const r=(2*j+1)*(3*n+1)/((n+j+1)*(2*n+j+1));
  ok(Math.abs(a[j]*r-(a[j]-a[j+1]))<1e-14);
  ok(a[j]>=a[j+1]);s+=a[j]-a[j+1];
 }
 ok(Math.abs(s-1)<1e-14);
}
for(let n=1;n<=12;n++){
 const a=tails(n),size=n+1,big=2*n+1;
 const ix=(r,s,i)=> (r*big+s)*size+i;
 const vec=new Float64Array(big*big*size);
 for(let r=0;r<=2*n;r++)for(let s=0;s<=2*n;s++)for(let i=0;i<=n;i++){
  const j=3*n-r-s-i;if(j<0||j>n)continue;
  const k=r+i;
  vec[ix(r,s,i)]=(-1)**k*Math.sqrt(bin(n,i)*bin(2*n,r)*bin(n,j)*bin(2*n,s)/(bin(3*n,k)**2*(3*n+1)));
 }
 const J2=(u)=>{
  const z=new Float64Array(u.length);
  for(let r=0;r<=2*n;r++)for(let s=0;s<=2*n;s++)for(let i=0;i<=n;i++){
   const j=3*n-r-s-i;if(j<0||j>n)continue;
   const v=u[ix(r,s,i)],l=n/2;
   z[ix(r,s,i)]+=(2*l*(l+1)+2*(l-i)*(l-j))*v;
   if(i<n&&j>0)z[ix(r,s,i+1)]+=Math.sqrt((n-i)*(i+1)*j*(n-j+1))*v;
   if(i>0&&j<n)z[ix(r,s,i-1)]+=Math.sqrt(i*(n-i+1)*(n-j)*(j+1))*v;
  }
  return z;
 };
 const dot=(u,v)=>u.reduce((x,y,i)=>x+y*v[i],0);
 let m=vec;
 for(let k=0;k<=Math.min(n,4);k++){
  const actual=dot(vec,m),predicted=a.slice(0,-1).reduce((x,p,j)=>x+(p-a[j+1])*(j*(j+1))**k,0);
  ok(Math.abs(actual-predicted)<2e-10*Math.max(1,predicted),JSON.stringify({n,k,actual,predicted}));m=J2(m);
 }
 if(n<=6)for(let j=0;j<=n;j++) {
  let w=vec;
  for(let k=0;k<=n;k++)if(k!==j){
   const v=J2(w);w=v.map((x,i)=>(x-k*(k+1)*w[i])/(j*(j+1)-k*(k+1)));
  }
  ok(Math.abs(dot(w,w)-(a[j]-a[j+1]))<2e-11);
 }
}
console.log(checks+' exact-form and independent Dicke-Casimir assertions');
