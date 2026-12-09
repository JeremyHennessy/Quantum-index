import assert from 'node:assert/strict';
const unit=(n,i)=>Array.from({length:n},(_,j)=>i===j?1n:0n);
const add=(x,y,s=1n)=>x.map((d,j)=>d+s*y[j]);
const abs=x=>x<0n?-x:x;
const cos=j=>[1n,0n,-1n,0n][(j%4+4)%4];
let laws=0,marginals=0,phases=0,coefs=0,signs=0,sectorZeros=0,blocks=0,tiny=0;
for(let n=4;n<=7;n++){
 const energy=[0,0,1,2,3,1,0].slice(0,n),q=[0,0,0,1,0,1,0].slice(0,n),T=energy.map(e=>1n<<BigInt(10-e));
 const singleton=T.slice(),frame=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(q[i]===q[j]){
  frame.push({v:add(unit(n,i),unit(n,j)),w:1n,q:q[i]},{v:add(unit(n,i),unit(n,j),-1n),w:1n,q:q[i]});
  singleton[i]-=2n;singleton[j]-=2n;
 }
 for(let i=0;i<n;i++){assert(singleton[i]>0n);frame.push({v:unit(n,i),w:singleton[i],q:q[i]});}
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)assert.equal(frame.reduce((s,x)=>s+x.w*x.v[i]*x.v[j],0n),i===j?T[i]:0n);
 for(let p=1;p<=4;p++){
  const N=2*p+2,Z=T.reduce((s,x)=>s+x**BigInt(N),0n),z=T.map(x=>x**BigInt(p));
  const rho=frame.map(x=>x.w*x.v.reduce((s,c,i)=>s+c*c*T[i]**BigInt(N-1),0n));
  const kernel=(phase)=>frame.map(x=>frame.map(y=>{
   let k=0n;
   for(let i=0;i<n;i++)for(let j=0;j<n;j++)k+=phase(energy[i]-energy[j])*z[i]*z[j]*x.v[i]*y.v[i]*x.v[j]*y.v[j];
   return x.w*y.w*k;
  }));
  const checkLaw=(k,d)=>{
   let sum=0n;
   for(let i=0;i<frame.length;i++){
    assert.equal(k[i].reduce((a,b)=>a+b,0n),d*rho[i]);marginals++;
    for(let j=0;j<frame.length;j++){
     assert(k[i][j]>=0n);assert.equal(k[i][j],k[j][i]);
     if(frame[i].q!==frame[j].q){assert.equal(k[i][j],0n);sectorZeros++;}
     sum+=k[i][j];
    }
   }
   assert.equal(sum,d*Z);laws++;
  };
  const plateau=kernel(delta=>delta===0?1n:0n);checkLaw(plateau,1n);
  for(let t=0;t<4;t++){
   const P=kernel(d=>cos(t*d));checkLaw(P,1n);
   // Independent squared complex amplitude, exact at quarter-period times.
   for(let j=0;j<frame.length;j++)for(let k=0;k<frame.length;k++){
    const x=frame[j],y=frame[k];
    const re=z.reduce((s,b,i)=>s+b*x.v[i]*y.v[i]*cos(energy[i]*t),0n);
    const im=z.reduce((s,b,i)=>s+b*x.v[i]*y.v[i]*cos(energy[i]*t-1),0n);
    assert.equal(P[j][k],x.w*y.w*(re*re+im*im));phases++;
   }
  }
  const bilinear=(P,f,g)=>P.reduce((s,row,i)=>s+row.reduce((v,k,j)=>v+k*f[i]*g[j],0n),0n);
  const mark=(f)=>energy.map((_,i)=>energy.map((_,j)=>frame.reduce((sum,x,k)=>sum+x.w*f[k]*x.v[i]*x.v[j],0n)));
  const signed=frame.map((_,k)=>BigInt((k*17+p)%11-5)), pure=frame.map(x=>x.v[0]!==0n&&x.v[2]!==0n?x.v[2]:0n);
  assert(bilinear(kernel(d=>cos(2*d)),pure,pure)<0n);
  assert.equal(bilinear(plateau,pure,pure),0n);
  for(const E of [1n,2n,3n,4n]){
   const weights=d=>{const a=abs(BigInt(d));return a<E?E-a:0n};
   const P=kernel(weights);checkLaw(P,E);
   const D=P.map((r,i)=>r.map((v,j)=>v-E*plateau[i][j]));
   if(D.some(r=>r.some(t=>t<0n)))signs++;
   for(const g of [signed,pure,frame.map(x=>BigInt(x.q))]){
    const B=mark(g);
    let expected=0n;
    for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(energy[i]!==energy[j])expected+=z[i]*z[j]*B[i][j]*B[i][j]*weights(energy[i]-energy[j]);
    assert(expected>=0n);assert.equal(bilinear(D,g,g),expected);coefs++;
   }
   assert(D.every(r=>r.reduce((a,b)=>a+b,0n)===0n));
   assert.equal(bilinear(D,frame.map(x=>BigInt(x.q)),frame.map(x=>BigInt(x.q))),0n);blocks++;
  }
 }
}
assert(signs>0);
for(const power of [10,16,20,24,27])for(const t of [0,1,2,4,8]){
 const e=2**(-power),eps=16*e;
 assert.equal(1-e/eps,.9375);assert(Math.abs(1-Math.cos(t*e))<=t*t*e*e/2+1e-16);tiny++;
}
console.log(JSON.stringify({laws,marginals,phases,coefs,signs,sectorZeros,blocks,tiny}));
