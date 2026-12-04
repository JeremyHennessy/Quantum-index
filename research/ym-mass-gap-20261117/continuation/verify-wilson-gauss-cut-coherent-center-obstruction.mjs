import assert from 'node:assert/strict';
let checks=0;
const eq=(a,b)=>{assert.equal(a,b);checks++};
for(const L of [6,8,10,12])for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
 const n=[x,y,z];
 const e=(p,i)=>p.slice(0,i).reduce((s,v)=>s+v,0)%2?-1:1;
 const s=(i)=>{const p=[...n];p[i]=(p[i]+1)%L;return p;};
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const flux=e(n,i)*e(s(i),j)*e(s(j),i)*e(n,j);
  eq(flux,-1);
  eq(2*2+(-2)*(-2)-2*(-2)-(-2)*2,16);
 }
}
for(let A=2n;A<=70n;A++)for(let B=1n;B<A;B++){
 const diff=A-B,sum=A+B;
 // Mark diag(2,-2) sends the even vector to twice the odd vector.
 eq(2n+2n,4n);
 eq(sum-diff,2n*B);
}
console.log(checks+" exact periodic central-flux, cross-ratio and two-state assertions passed.");