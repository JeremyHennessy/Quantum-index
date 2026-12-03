import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
const mult=(m,n)=>{
 const w=new Array(m.length+n).fill(0);
 for(let u=0;u<m.length;u++)if(m[u]){
  for(let j=Math.abs(u-n);j<=u+n;j+=2)w[j]+=m[u];
 }
 return w;
};
for(let n=1;n<=70;n++){
 const d=n+1,u0=[1],u1=mult(u0,n),u2=mult(u1,n),u3=mult(u2,n),u4=mult(u3,n);
 const D=u3.reduce((s,x)=>s+x*x,0);
 ok(D>=d**3/64);
 for(let j=0;j<u3.length;j++)ok(u3[j]<=j+1);
 for(let j=0;j<u4.length;j++)ok(u4[j]<=d*(j+1));
 for(let L=0;L<n;L++){
  let ac=0,bc=0;for(let j=0;j<=L;j++){ac+=u2[j]*u4[j];bc+=u3[j]**2;}
  ok(ac<=d*(L+1)**2);ok(bc<=(L+1)**3);
  if(L+1<=d/100)ok(30*ac+20*bc<D);
 }
}
console.log(k+' exact representation multiplicity checks passed');
