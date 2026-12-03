import assert from 'node:assert/strict';
let checks=0;
for(let n=2;n<=32;n++)for(let l=1;l<=n;l++)for(let j=1;j<=16;j++){
 const a=j/17,d1=(j%2===0)?1:0,d2=(j%3===0)?1:0;
 const Z=1+a**n,h=Z**(1/n);
 const rare=(d1+d2*a**n)**(1/n);
 const half=(d1+d2*a**n)**(1/(2*n));
 const direct=(d1+d2*a**n)**(l/n);
 assert.ok(Math.abs(half**2-rare)<1e-12);
 assert.ok(direct<=half*h**(l-.5)+1e-12);
 assert.ok(Math.abs(1/(2*n)+(l-.5)/n-l/n)<1e-14);checks+=3;
}
console.log(checks);
