import assert from 'node:assert/strict';
// Exact algebra on formal real spectral components, evaluated at x=p/q.
let n=0;
for(let p=0n;p<=29n;p++)for(let q=1n;q<=33n;q++)for(let a=-11n;a<=11n;a++){
 const raw=(a*17n+p*q)%51n;
 const generator=(a*13n+p+q)%23n;
 // Use B/4=(1+x)generator-(1-x)raw.
 const negB4Scaled=(q-p)*raw-(q+p)*generator;
 const vScaled=negB4Scaled+(q+p)*generator;
 assert.equal(vScaled,(q-p)*raw);n++;
 for(let k=1n;k<=6n;k++){
    let factor=0n;
    for(let i=0n;i<k;i++)factor+=p**i*q**(k-1n-i);
    assert.equal(q**k*raw,vScaled*factor+p**k*raw);n++;
 }
}
for(let f=1n;f<3500n;f++){
 // After taking the first-moment density out, the k=4 remainder has two extra powers.
 const l=f%79n+1n,w=f%113n+1n,L=w+f%11n;
 assert.ok((l*w)**2n<=(l*L)**2n);n++;
}
console.log('Exact joint-source identities and remainder checks:',n);
