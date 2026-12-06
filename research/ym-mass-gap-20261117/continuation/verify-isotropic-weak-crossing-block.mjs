// Fixed-geometry Gaussian limit only (not compact sampling).
function check(x,m){if(!x)throw Error(m)}
function inv(m,u,A){
 let a=u+4-1/A, d=a, factor=1/d;
 for(let k=1;k<m;k++){
  d=(k===m-1?a:u+4)-1/d;
  factor/=d;
 }
 return factor;
}
function dense(m,t,l){
 const n=m+2, b=Array.from({length:n},(_,i)=>i===n-1?1:0);
 const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{
  const d=x=>x===0||x===n-1?1:l;
  return i===j?t+4*d(i):Math.abs(i-j)===1?-Math.sqrt(d(i)*d(j)):0;
 }));
 for(let k=0;k<n;k++){
  const p=A[k][k];for(let i=k+1;i<n;i++){const q=A[i][k]/p;for(let j=k;j<n;j++)A[i][j]-=q*A[k][j];b[i]-=q*b[k];}
 }
 for(let i=n-1;i>=0;i--){for(let j=i+1;j<n;j++)b[i]-=A[i][j]*b[j];b[i]/=A[i][i];}
 return b[0];
}
function amp(m,l,n){
 let s=0;
 for(let k=0;k<n;k++){
  const t=(k+0.5)*Math.PI/(2*n);
  if(l){
   const z=4*Math.sin(t)**2;s+=z*inv(m,z/l,z+4)/(z+4)**2;
  }else{
   const z=Math.tan(t),u=z*z;
   s+=2*u*(1+u)*inv(m,u,4)/64;
  }
 }
 return s/n/(l?l**1.5:1);
}
let denseCount=0,integralCount=0;
for(let m=2;m<=32;m++)for(let j=0;j<32;j++)for(let k=0;k<16;k++){
 const l=2**(-j/3),t=(k+0.5)/4, a=inv(m,t/l,t+4)/(t+4)**2,b=dense(m,t,l);
 check(a>0&&Math.abs(a/b-1)<2e-12,"Schur");
 const u=t/l,r=inv(m,u,t+4);
 check(r>=(u+4)**(-m)*(1-1e-12) && r<=(2/(u+15/4))**(m-1)/(u+7/4)*(1+1e-12),"path upper/lower");denseCount++;
}
const exact=(Math.sqrt(19)-Math.sqrt(11))/128, rows=[];
for(const m of [2,3,4,6,10,16]){
 const n=65536,z=amp(m,0,n),w=amp(m,1e-6,n);
 check(z>0&&Math.abs(w/z-1)<0.005,"limit");
 if(m===2)check(Math.abs(z/exact-1)<1e-11,"analytic m=2");
 integralCount+=2*n;rows.push([m,z,w,1.5*z*z]);
}
console.log({denseCount,integralCount,exact,rows});
