import assert from 'node:assert/strict';
let rng=6137;
const rnd=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng/2**32;};
const unit=()=>{const a=Array.from({length:4},()=>2*rnd()-1),s=Math.hypot(...a);return a.map(x=>x/s);};
const d=3-Math.sqrt(5), anchor=1-1/Math.sqrt(5);let tests=0,paths=0,cross=0;
for(let i=0;i<18000;i++){
 const x=unit(),y=unit(),dot=x.reduce((s,v,j)=>s+v*y[j],0);
 const cost=3-(x[0]+y[0])/2-Math.sqrt(2-2*dot);
 assert.ok(cost>=d-1e-13);tests++;
}
const co=1/Math.sqrt(5),si=2/Math.sqrt(5);
assert.ok(Math.abs((3-co-2*si)-d)<1e-15);
const Z=x=>{if(x===0)return 1;let t=1,s=1,y=x*x/4;
for(let j=1;j<500;j++){t*=y/(j*(j+1));s+=t;if(j>x/2&&t<1e-16*s)break;}return s;};
const n=32,zN=38,ang=Array.from({length:n},(_,i)=>Math.PI*(i+1)/(n+1)),H=ang.map(a=>2*Math.sin(a)**2/(n+1));
for(const b of [4,12,30,60,100]){
 const c=ang.map(Math.cos),s=ang.map(Math.sin),wall=c.map(x=>Math.exp(-b*(1-x))),qF=[],qA=[];
 for(let i=0;i<n;i++){
  const F=[],A=[];
  for(let j=0;j<n;j++){
   let f=0,a=0;
   for(let k=0;k<zN;k++){
    const u=c[i]*c[j]+s[i]*s[j]*((2*k+1)/zN-1);
    f+=Z(b*Math.sqrt(2+2*u))/zN;a+=Z(b*Math.sqrt(2-2*u))/zN;
   }
   F.push(f*Math.exp(-2*b)); A.push(a*Math.exp(-2*b));
  }qF.push(F);qA.push(A);
 }
 const start=wall.map((x,i)=>x*H[i]);let vals=[start,start],logs=[0,0];
 for(let T=1;T<=28;T++){
  vals=vals.map((old,k)=>{
   const next=(k?qA:qF).map((row,i)=>start[i]*row.reduce((sum,v,j)=>sum+v*old[j],0));
   const norm=next.reduce((a,b)=>a+b,0);logs[k]+=Math.log(norm);return next.map(x=>x/norm);
  });
  assert.ok(logs[0]<=1e-11 && logs[1]<=-d*b*T+1e-10);paths+=2;
  if(T%2===0){const LL=logs[0]-logs[1];
   const tau=Math.tanh(LL/2);
   assert.ok(LL>0&&tau>=0&&tau<=1);
   assert.ok(LL<=(d*b*T+anchor*b)+10*(T+1)*Math.log(b+2));cross++;
  }
 }
}
console.log({tests,paths,cross});
