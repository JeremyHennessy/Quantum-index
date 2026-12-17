import assert from 'node:assert/strict';
let checks=0;const eq=(a,b)=>{assert.equal(a,b);checks++};const ok=a=>{assert.ok(a);checks++};
const mul=(A,x)=>A.map(row=>row.reduce((s,v,i)=>s+v*x[i],0n));
for(let q=2n;q<=33n;q++)for(let L=2n;L<=49n;L++)for(const k of [1n,2n,5n,11n]){
 const w=[q,q-1n,1n],S=2n*q*L, e=2n*q;
 const B=[[0n,0n,0n],[0n,1n,-1n],[0n,1n-q,q-1n]];
 const K=w.map((_,i)=>w.map((z,j)=>k*2n*L*B[i][j]+(i===j?2n*q:0n)-z));
 const inner=(a,b)=>a.reduce((s,v,i)=>s+w[i]*v*b[i],0n);
 const h=[-1n,1n,1n], fast=[0n,1n,1n-q], f=[0n,0n,1n], d=K[2][2], b=mul(K,f).map((x,i)=>x-d*f[i]);
 for(const [v,ev] of [[[1n,1n,1n],0n],[h,e],[fast,k*S+e]])mul(K,v).forEach((x,i)=>eq(x,ev*v[i]));
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){eq(w[i]*K[i][j],w[j]*K[j][i]);if(i!==j)ok(K[i][j]<0n)}
 eq(inner(h,h),2n*q);eq(inner(h,f),1n);eq(inner(h,b),e-d);eq(b[2],0n);ok(d*2n>=k*S);
 eq(inner(h,[1n,0n,q]),0n);eq(inner(h,[0n,1n,q*(q-1n)]),(q+1n)*(q-1n));
 let cub=mul(K,mul(K,mul(K,f))), rhs=mul(K,mul(K,b)), ab=mul(K,b);
 cub.forEach((x,i)=>eq(x,d*d*d*f[i]+d*d*b[i]+d*ab[i]+rhs[i]));
}
console.log(`${checks} exact rational-matrix assertions`);
