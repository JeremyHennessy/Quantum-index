import assert from 'node:assert/strict';
let checks=0;
function eq(a,b){assert.equal(a,b);checks++}
for(let b=-5n;b<=5n;b++)for(let a=-6n;a<=6n;a++)for(let v=0n;v<=10n;v++)for(let d=0n;d<=10n;d++){
 // Multiply all coefficients by 45; the moments of 1,r²,r⁴ are 1,1,5.
 const I=p=>p[0]+p[1]+5n*p[2];
 eq(I([135n*b*b,90n*b*a+20n*v,15n*a*a+2n*d+20n*v]),
   135n*b*b+90n*b*a+75n*a*a+10n*d+120n*v);
 eq(I([45n*d,30n*d+100n*v,30n*a*a+4n*d+40n*v]),
   150n*a*a+95n*d+300n*v);
 assert.ok(135n*b*b+90n*b*a+75n*a*a+10n*d+120n*v>=0n);checks++;
}
for(let N=-8n;N<=8n;N++)for(let Z=-7n;Z<=7n;Z++){
 // Traceless norm of bI + Z n n^T in n-aligned coordinates, times 3.
 const trace=3n*N+Z;
 eq(3n*(2n*N*N+(N+Z)**2n)-trace**2n,2n*Z**2n);
}
console.log(checks+" exact rational sector and norm checks passed.");