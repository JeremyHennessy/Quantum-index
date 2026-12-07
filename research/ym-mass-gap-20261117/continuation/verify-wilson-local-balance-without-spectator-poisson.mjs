// Exact transfer iterations and local signed cancellation on coupled finite fixtures.
let ct=0;
const check=x=>{if(!x)throw Error("assert "+ct);ct++};
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((z,x,k)=>z+x*b[k][j],0n)));
const max=(a,b)=>a>b?a:b,min=(a,b)=>a<b?a:b,abs=a=>a<0n?-a:a;
for(let i=1n;i<=32n;i++)for(let j=1n;j<=12n;j++){
 const Q=[[5n,3n],[3n,5n]],B=[[1n+i,j],[j,5n+i*j]];
 const st=[0,1,2,3],d=st.map(k=>100n+(i*BigInt(k+1)+j*BigInt(k*k+3))%10n);
 const lo=d.reduce(min),hi=d.reduce(max),A=hi**2n,Z=lo**2n;
 const T=st.map(k=>st.map(l=>d[k]*d[l]*Q[k>>1][l>>1]*B[k%2][l%2]));
 const den=8n*Z-2n*A;
 check(den>0n);
 const u=6n*A,v=8n*Z-2n*A; // H <= u/v from c=3/4
 let H=[[1n],[1n],[1n],[1n]];
 for(let n=0;n<12;n++){
   H=mul(T,H);
   for(const z of [0,1]){
      const a=H[z][0],b=H[2+z][0];
      check(max(a,b)*v<=min(a,b)*u);
   }
   const S=[[3n,-5n],[-5n,3n]];
   for(const k of st){
     const x=k>>1;
     let tot=0n, charge=0n;
     for(const l of st){const q=T[k][l]*H[l][0];tot+=q;charge+=S[x][l>>1]*q}
     check(abs(charge)*8n*v*Z <= tot*30n*(u*A-v*Z));
   }
 }
}
// Differentiate the normalized row by independent spin enumeration.
for(let k=2n;k<=29n;k++)for(let r=1n;r<k;r++)for(let s=1n;s<k;s++){
 const den=k*k-r*s;
 for(let x of [-1n,1n])for(let z of [-1n,1n]){
  let num=0n;
  for(let y of [-1n,1n])for(let w of [-1n,1n])
   num+=(k+r*x*y)*(k+s*z*w)*(k*x*y-r)*y*w;
  // The derivative is num / (4 k den).
  check(num===4n*s*(k*k-r*r)*x*z);
  check(den>0n);
 }
}
console.log(ct+" exact inequalities passed");
