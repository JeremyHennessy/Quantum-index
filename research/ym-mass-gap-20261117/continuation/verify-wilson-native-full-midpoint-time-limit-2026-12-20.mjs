import assert from 'node:assert/strict';
let checks=0;
const ok=x=>{assert.ok(x);++checks;};
for(let n=1n;n<=100n;n++)for(let a=1n;a<=n;a++){
 const m1=n-a<a?n-a:a;
 ok(m1*n<=2n*a*(n-a));
}
const exact=(u,v)=>{let o=0n;for(let i=0;i<u.length;i++)o+=u[i]*v[i];return o;};
for(let b=1n;b<=48n;b++)for(let j=0n;j<=96n;j++)for(let h=0n;h<=4n;h++){
 // Clebsch shift ratio recurrence upper bound from repeated +1 steps.
 const c=(b+2n*(j+h+1n))**h;
 let p=1n;
 for(let a=1n;a<=h;a++)p*=b+2n*(j+a+1n);
 ok(p<=c);
}
for(let l=1n;l<=8n;l++)for(let w=1n;w<=9n;w++)for(let k=1n;k<=9n;k++)for(let v=-4n;v<=4n;v++){
 // Exact scalar check of the vacuum's retained W,V,K smoothing algebra.
 const o=w*k, psi=w*o, lambda=w*w*k;
 ok(lambda*v*o===w*v*k*psi);
 ok(exact([o,psi],[lambda*v,-w*v*k])===0n);
}
console.log(checks+' exact arithmetic checks');
