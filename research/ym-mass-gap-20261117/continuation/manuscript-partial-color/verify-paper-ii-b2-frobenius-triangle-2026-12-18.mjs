import assert from "node:assert/strict";
let checks=0; const ok=b=>{assert.ok(b);checks++};
const count=q=>BigInt(2*q**3+6*q*q+7*q+3)/3n;
for(let q=1;q<=40;q++){
 let k=0n;const ex=new Set();
 for(let a=0;a<=q;a++)for(let b=0;b<=q;b++)for(let c=0;c<=q;c++){
   const d=2*q-a-b-c;if(d<0||d>q)continue;
   k++; ex.add([a,b,c,d].map(r=>q-r).join(","));
 }
 ok(k===count(q));ok(k===BigInt(ex.size));
}
const mod=(a,p)=>(a%p+p)%p;
const pow=(a,n,p)=>{let x=1n;a=mod(a,p);for(;n;n>>=1n,a=mod(a*a,p)) if(n&1n)x=mod(x*a,p);return x;};
const d=(u,v)=>u[0]*v[1]-u[1]*v[0];
for(const pp of [2,3,5,7,11,13,17,31,101,65521]){
 const p=BigInt(pp);let m=1n;
 for(let k=1;k<=12;k++){
  m*=p; if(m<7n) continue;
  const q=m/7n,n=m+q;
  ok(n/8n===q);ok(2n*m>n);ok(n>=2n*q);
  for(let j=-17n;j<=17n;j++){
   const x=[j,1n],y=[1n,2n*j+1n],a=[3n-j,2n],b=[2n*j,1n-j];
   const z=[d(x,y)*d(a,b),d(x,a)*d(y,b),d(x,b)*d(y,a)];
   ok(z[0]-z[1]+z[2]===0n);
   ok(mod(pow(z[0],m,p)-pow(z[1],m,p)+pow(z[2],m,p),p)===0n);
  }
  if(m<1000n)ok((-2n)**m-(-1n)**m+1n!==0n);
 }
}
console.log(checks+" exact arithmetic checks");
