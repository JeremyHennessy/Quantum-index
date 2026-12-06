import assert from 'node:assert/strict';
let markov=0,wick=0;
for(let seed=1n;seed<=96n;seed++){
 const w=(i,j,k)=>1n+(seed*(i+2n)*(j+3n)+seed*seed*(k+1n)+j*k*7n)%13n;
 const Z=(x,s)=>x*5n-s*2n, T=(y,t)=>y*3n+t*7n;
 let den=0n,m1=0n,m2=0n,raw=0n,ret=0n;
 for(let s=0n;s<3n;s++)for(let t=0n;t<3n;t++){
  let dl=0n,dr=0n,al=0n,ar=0n,block=0n;
  for(let x=0n;x<3n;x++){ const u=w(x,s,1n);dl+=u;al+=u*Z(x,s); }
  for(let y=0n;y<3n;y++){ const v=w(t,y,3n);dr+=v;ar+=v*T(y,t); }
  for(let x=0n;x<3n;x++)for(let y=0n;y<3n;y++)
   block+=w(x,s,1n)*w(t,y,3n)*Z(x,s)*T(y,t);
  const c=w(s,t,2n);
  den+=dl*dr*c;m1+=al*dr*c;m2+=dl*ar*c;
  raw+=block*c;ret+=al*ar*c;
 }
 assert.equal(raw*den-m1*m2,ret*den-m1*m2);markov++;
}
const val=[-1n,0n,1n],p=[1n,4n,1n];
for(let j=1n;j<=120n;j++){
 const a=[j%5n-2n,(j*3n)%7n-3n,j%4n-1n], b=[j%6n-3n,j%7n-4n,(j*9n)%5n-2n];
 let m1=0n,m2=0n,mix=0n;
 for(let i=0;i<3;i++)for(let k=0;k<3;k++)for(let l=0;l<3;l++){
  const x=[val[i],val[k],val[l]],dot=(u,v)=>u.reduce((w,s,z)=>w+s*v[z],0n);
  const q=dot(a,x)**2n,r=dot(b,x)**2n,w=p[i]*p[k]*p[l];
  m1+=w*q;m2+=w*r;mix+=w*q*r;
 }
 const c=a.reduce((w,s,i)=>w+s*b[i],0n);
 assert.equal(9n*(216n*mix-m1*m2),2n*216n**2n*c*c);wick++;
}
console.log({markov,wick});

