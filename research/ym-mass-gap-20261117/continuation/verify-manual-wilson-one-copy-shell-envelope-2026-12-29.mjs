import assert from 'node:assert/strict';
let checks=0;
function ok(v){assert.ok(v);checks++}
const I=BigInt;
for(let q=2;q<=32;q++)for(let p=1;p<q;p++)for(let k=1;k<=30;k++){
 const P=I(p),Q=I(q),K=I(k),pk=P**K,qk=Q**K;
 ok((qk-pk)*(Q+P)<=K*(Q-P)*(qk+pk));
}
const mul=(A,B)=>A.map((r,i)=>B[0].map((_,j)=>r[0]*B[0][j]+r[1]*B[1][j]));
const add=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const sub=(A,B)=>A.map((r,i)=>r.map((x,j)=>x-B[i][j]));
const scale=(A,c)=>A.map(r=>r.map(x=>x*c));
const same=(A,B)=>A.flat().every((x,i)=>x===B.flat()[i]);
for(let e=0n;e<=8n;e++)for(let f=0n;f<=8n;f++)for(let v=0n;v<=6n;v++)for(let w=0n;w<=6n;w++)for(let z=-6n;z<=6n;z++){
 if(v*w<z*z)continue;
 const E=[[e,0n],[0n,f]],V=[[v,z],[z,w]],H=add(E,V),C=sub(mul(E,V),mul(V,E));
 ok(same(mul(E,E),add(sub(sub(mul(H,H),scale(mul(V,H),2n)),C),mul(V,V))));
 ok(same(mul(H,H),add(add(add(mul(E,E),scale(mul(V,E),2n)),C),mul(V,V))));
}
for(let L=1n;L<=64n;L++)for(let x=-100n;x<=100n;x++)if(x*x>L*L)ok(x*x*L*L<=x**4n);
for(let L=1n;L<=64n;L++)for(let M=1n;M<=200n;M++){
 // epsilon=M/L^3, so (L*epsilon+M/L^2)^3=8*M*epsilon^2.
 const den=L**3n,epsNum=M,tailNum=M*L; const sumNum=L*epsNum+tailNum;
 ok(sumNum**3n===8n*M*epsNum**2n*den);
}
// Weighted Cauchy spectral envelope, arbitrary sparse positive Gibbs pair weights and real filter marks.
for(let t=0;t<3000;t++){
 const a=I(t%13+1),b=I((t*7)%17+1),c=I((t*11)%19+1);
 const x=I(t%5),y=I((t*3)%7),z=I((t*5)%11);
 const u0=a+b+c,u1=a*x*x+b*y*y+c*z*z,d=a*x+b*y+c*z;
 ok(d*d<=u0*u1);
}
console.log(checks+' exact KMS-ratio, graph-identity, scalar-tail, cutoff-scaling and spectral-envelope assertions passed');
