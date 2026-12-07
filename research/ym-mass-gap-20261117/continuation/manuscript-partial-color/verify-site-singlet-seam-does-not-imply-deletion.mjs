let checks=0;const near=(a,b)=>{if(Math.abs(a-b)>1e-10)throw Error(a+" vs "+b);checks++;};
for(let n=2;n<=30;n++)for(let K=0;K<n;K++){
 const q=Math.floor(K/2), p=(q+1)**2/(n+1)**2;
 near(Array.from({length:q+1},(_,j)=>2*j+1).reduce((s,z)=>s+z,0)/(n+1)**2,p);
 for(const sign of [-1,1]){
  const f=Math.sqrt(p),b=Math.sqrt(1-p);
  near((f+sign*b)**2/2,.5+sign*Math.sqrt(p*(1-p)));
 }
}
for(let r=2;r<=24;r++){
 for(const typ of ["I","J"]){
  const I=(i,j)=>+(i===j), U=(i,j)=>1/r;
  const X=(i,j)=>typ==="I"?I(i,j)/Math.sqrt(r):U(i,j);
  const Y=(i,j)=>typ==="I"?Math.sqrt(1-1/r)*I(i,j):I(i,j)-U(i,j);
  const cols=(i,j)=>i<r?(j<r?X(i,j):-Y(i,j-r)):(j<r?Y(i-r,j):X(i-r,j-r));
  for(let i=0;i<2*r;i++)for(let j=0;j<2*r;j++){
   let z=0;for(let k=0;k<2*r;k++)z+=cols(k,i)*cols(k,j);near(z,I(i,j));
   if(i===j){let a=0;for(let k=0;k<r;k++)a+=cols(k,i)**2;near(a,i<r?1/r:1-1/r);}
  }
  let z=0;for(let i=0;i<r;i++){let b=0;for(let j=0;j<r;j++)b+=X(i,j)/Math.sqrt(r);z+=b*b;}
  near(z,typ==="I"?1/r:1);
  for(const N of [1,3,4,32]){let s=0,e=0;
    for(let j=0;j<2*r;j++){let d=0;for(let k=0;k<r;k++)d+=cols(k,j)**2;let w=(1-j/(2*r+1))**N;s+=w*d;e+=w*(j<r?1/r:1-1/r);}
    near(s,e);
  }
 }
}
console.log(checks+" checks passed.");
