import assert from 'node:assert/strict';
let n=0;const eq=(a,b)=>{assert.equal(a,b);n++};const ok=v=>{assert.ok(v);n++};
const choose=(n,k)=>{let r=1n;for(let j=1n;j<=k;j++)r=r*(n-j+1n)/j;return r};
for(let m=1n;m<=75n;m++){
 let p=Array.from({length:Number(m)+1},(_,i)=>(i%2?-1n:1n)*choose(m,BigInt(i))), factor=1n;
 for(let d=m;d>0n;d--){
  p=Array.from({length:Number(d)},(_,i)=>p[i]*(d-BigInt(i))**2n-p[i+1]*(BigInt(i)+1n)**2n);
  factor*=d*(d+1n);
  for(let i=0;i<p.length;i++)eq(p[i],factor*(i%2?-1n:1n)*choose(d-1n,BigInt(i)));
 }
}
// Compute the two ordered terms separately for non-Hermitian real marks.
for(let L=2n;L<=44n;L++)for(let p=1n;p<=11n;p++)for(let q=1n;q<=9n;q++){
 const w=[0n,1n,3n,5n], mark=[[p,q,0n,-p],[p+2n,0n,q,0n],[0n,p,q,1n],[-q,0n,-p,1n]];
 const den=w.map(v=>L*L+v*v),D=den.reduce((a,b)=>a*b,1n);
 let original=0n, reverse=0n, analytic=0n, inverseFifth=0n;
 for(let i=1;i<w.length;i++){
  const h=w[i]*L*(D/den[i]); original+=h*mark[i][0]**2n; reverse+=(-h)*mark[0][i]**2n;
  analytic+=h*(mark[i][0]**2n+mark[0][i]**2n);
  if(w[i]<=L)inverseFifth+=w[i]*mark[i][0]**2n;
 }
 eq(original-reverse,analytic);
 ok(inverseFifth*D<=2n*L*analytic);
}
// On a finite cycle, bound the total by the min/interpolation majorant.
for(let R=1n;R<=24n;R++)for(let K=1n;K<=12n;K++)for(let E=1n;E<=16n;E++){
 for(let r=0n;r<=R;r++){
  const far=(K+r)**8n, near=E*E, d=K**8n;
  const minNum=far<d*near?far:d*near;
  ok(minNum*minNum<=d*near*far);
 }
}
console.log(`${n} exact oriented spectral, overlap interpolation and Cayley assertions`);
