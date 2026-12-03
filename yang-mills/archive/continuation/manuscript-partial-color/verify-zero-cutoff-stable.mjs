import assert from 'node:assert/strict';
const comb=(n,k)=>{let y=1;for(let i=1;i<=k;i++)y=y*(n-i+1)/i;return y;};
let checks=0;
for(const n of [2,4,6,8,10]){
 const d=n+1,q=n/2,K=(i,j,k)=>i+d*j+d*d*k,u=new Float64Array(d**3);
 for(let a=0;a<=q;a++)for(let b=0;b<=q;b++)for(let c=0;c<=q;c++){
   const i=a+b,j=q-a+c,k=2*q-b-c;
   u[K(i,j,k)]+=(-1)**(a+b+c)*comb(q,a)*comb(q,b)*comb(q,c)/Math.sqrt(comb(n,i)*comb(n,j)*comb(n,k));
 }
 const norm=Math.hypot(...u);for(let i=0;i<u.length;i++)u[i]/=norm;
 for(let i=0;i<d;i++)for(let j=0;j<d;j++){
   let s=0;for(let k=0;k<d;k++)for(let l=0;l<d;l++)s+=u[K(i,k,l)]*u[K(j,k,l)];
   assert.ok(Math.abs(s-(i===j?1/d:0))<1e-12);checks++;
 }
 let tripleSwap=0, crossMatch=0;
 for(let i=0;i<d;i++)for(let j=0;j<d;j++)for(let k=0;k<d;k++){
   crossMatch+=(-1)**(i+j+k)*u[K(i,j,k)]*u[K(n-i,n-j,n-k)]/(d**1.5);
   for(let l=0;l<d;l++)for(let p=0;p<d;p++)for(let r=0;r<d;r++)
    tripleSwap+=u[K(i,j,k)]*u[K(l,p,r)]*u[K(i,j,l)]*u[K(k,p,r)];
 }
 assert.ok(Math.abs(tripleSwap-1/d)<1e-9 && Math.abs(Math.abs(crossMatch)-d**(-1.5))<1e-12);checks+=2;
}
for(let d=19;d<=200;d++){
 const gamma=1-9/d,b=90/(d*(d-8))+60/(d*(d*d-6*d-8));
 assert.ok(gamma>b);checks++;
}
console.log(checks);
