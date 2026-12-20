import assert from 'node:assert/strict';
// Exact rational thermal trace at the original schedule. Eigenvalues are integers
// after irrelevant common rescaling. Test both orientations and the full centering.
let checks=0;
for(let a=3;a<10;a++)for(let b=2;b<a;b++)for(let c=1;c<b;c++)
for(let N=5;N<=16;N++)for(let d=1;d<N;d++){
 const lam=[a,b,c].map(BigInt), nn=BigInt(N), dd=BigInt(d);
 const D=[[3n,2n,7n],[2n,5n,11n],[7n,11n,13n]];
 const Z=lam.reduce((s,t)=>s+t**nn,0n);
 const muNumer=lam.reduce((s,t,i)=>s+t**(nn-1n)*D[i][i],0n);
 const cent=D.map((row,i)=>row.map((v,j)=>Z*v-(i===j?muNumer*lam[i]:0n)));
 let trace=0n, grouped=0n;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)
   trace+=lam[i]**(nn-dd-1n)*lam[j]**(dd-1n)*cent[i][j]**2n;
 for(let i=0;i<3;i++)for(let j=i;j<3;j++){
   const [la,lb]=[lam[i],lam[j]],u=cent[i][j];
   grouped+=u*u*(la**(nn-dd-1n)*lb**(dd-1n)+(i===j?0n:la**(dd-1n)*lb**(nn-dd-1n)));
   if(i===j)continue;
   // Cross-multiply: M=(la+lb)D/(2la lb), coefficient 4r^(d+1)/(1+r)^2.
   const positiveNumer=4n*lb**(dd+1n)*la**2n * (la+lb)**2n * u*u * la**nn;
   const positiveDenom=la**(dd+1n)*(la+lb)**2n *4n*la**2n*lb**2n;
   assert.equal(positiveNumer,positiveDenom*u*u*la**(nn-dd-1n)*lb**(dd-1n));checks++;
 }
 assert.equal(trace,grouped);checks++;
 assert.equal(lam.reduce((s,t,i)=>s+t**(nn-1n)*cent[i][i],0n),0n);checks++;
}
console.log(checks+' exact thermal slot / signed-source assertions');
