import assert from "node:assert/strict";
let checks=0,blocks=0,cols=0,rows=0,literal=0;
const eq=(a,b)=>{assert.equal(a,b); checks++};
const F=[1n];const fac=n=>{if(n<0)throw Error("negative factorial");while(F.length<=n)F.push(F.at(-1)*BigInt(F.length));return F[n]};
const bin=(n,k)=>k<0||k>n?0n:fac(n)/(fac(k)*fac(n-k));
const rr=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>i+a);
function det(M){
 const A=M.map(x=>x.slice());let den=1n;
 for(let k=0;k<A.length-1;k++){
  const p=A[k][k];if(!p)throw Error("missing pivot");
  for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){
   const t=A[i][j]*p-A[i][k]*A[k][j];if(t%den)throw Error("division");A[i][j]=t/den;
  }
  den=p;
 }
 return A.at(-1).at(-1);
}
for(let D=0;D<=16;D++)for(let b=0;b<=D;b++)for(let h=1;h<=9;h++){
 const J=rr(0,h-1),a=det(J.map(i=>J.map(j=>bin(D,b+i-j))));
 const P=J.reduce(([u,v],j)=>[u*fac(D+j)*fac(j),v*fac(b+j)*fac(D-b+j)],[1n,1n]);
 eq(a*P[1],P[0]);
}
for(let q=1;q<=24;q++)for(let z=0;z<8;z++)for(let d=0;d<=q;d++){
 const n=8*q+z,m=n-q,s=q+1,A=s-d,p=m+d,k0=n-4*s+d;
 if(n<Math.max(7*q+6-2*d,6*q+d+4))continue;
 for(let b=1;b<=Math.max(0,5-z-4*d);b++){
  const w=p-2*A+b-1;
  if(n<7*q+2*b+4){
   blocks++;
   for(let i=0;i<=q;i++)for(let j=0;j<=q;j++)if(w-i-j>=s+d&&w-i-j<p)cols++;
   for(let r=3*s-d;r<p;r++){
    const l=w+2*A-r,S=m-2*s-2*A+l;
    rows+=rr(Math.max(0,S-k0),Math.min(k0,S)).length;
   }
  }
  for(let l=b;l<=2*q+b;l++){
   const S=m-2*s-2*A+l,lo=Math.max(0,S-k0),hi=Math.min(k0,S);
   eq(hi-lo+1,Math.min(l+n-5*q-3+2*d,n-3*q-3-l));
   if(n>=7*q+2*b+4)eq(hi-lo>=l,true);
   for(const x of new Set([lo,hi])){
    const y=S-x,Z=x+s+A,R=m+l-Z;
    for(const i of new Set([0,q>>1,q]))for(const j of new Set([0,q>>1,q]))if(w-i-j>=s+d&&w-i-j<p){
     const low=Math.max(0,l-i-j-A),high=Math.min(A,l-i-j);if(low>high)continue;
     for(const g of new Set([low,high])){
      const h=l-i-j-g,k=Z-g-i,UX=Z-g,UY=R-h;
      const v=bin(m,k)*fac(UX)*fac(n-UX)*fac(UY)*fac(n-UY);
      const poly=(fac(UX)/fac(UX-i))*(fac(UY)/fac(UY-j))*(fac(n-Z+g)/fac(n-Z))*(fac(n-R+h)/fac(n-R));
      eq(v,fac(m)*fac(n-Z)*fac(n-R)*poly);
      eq((k-Z-i-g)%2===0,true);literal++;
     }
    }
   }
  }
 }
}
eq(blocks,42);eq(cols,2993);eq(rows,20402);
console.log(JSON.stringify({checks,blocks,cols,rows,literal}));