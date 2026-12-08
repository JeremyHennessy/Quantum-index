const B=(n,k)=>{if(k<0||n<k)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r;};
const sgn=i=>i%2?-1n:1n;
const ck=(b,m)=>{if(!b)throw Error(m)};
let points=0,slots=0;
for(let q=2;q<=15;q++)for(let m=1;m<q;m++)for(let a=q+2;a<=q+m+1;a++){
 const c=2*q+2+m-a,U=a-1,V=c,ds=Array.from({length:q+1},(_,i)=>B(U,i)*B(V,q+1-i)),D=ds.reduce((x,y)=>x*y,1n);
 const F=(x,y)=>ds.reduce((z,d,i)=>z+sgn(i)*B(q,i)*B(x,i)*B(y,q+1-i)*(D/d),0n);
 for(let x=0;x<=q;x++)for(let y=0;x+y<=q;y++){ck(F(x,y)===0n,"low");points++;}
 for(let r=0;r<=q;r++)for(let s=0;r+s<=q;s++){
   const z=F(U-r,V-s);ck(r+s<q?z===0n:sgn(s)*z>0n,"upper-grid sign");points++;
 }
 for(let i=0;i<=q-m-1;i++){
  const x=a-q-1+i,y=c-q+q-m-1-i,r=m+1;let sum=0n;
  for(let j=0;j<=r;j++)sum+=sgn(j)*B(r,j)*F(x+r-j,y+j);
  ck(sum!==0n,"monomial image nonzero");slots++;
 }
}
console.log({points,slots});
