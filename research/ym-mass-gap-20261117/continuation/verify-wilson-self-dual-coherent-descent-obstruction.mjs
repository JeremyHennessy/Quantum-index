import assert from 'node:assert/strict';
let checks=0;
const eq=(x,y)=>{assert.equal(x,y);checks++};
const ok=(x)=>{assert.ok(x);checks++};
for(let L=3;L<=15;L++){
 const M=L*L, mod=x=>(x%M+M)%M;
 const A=(x,i)=>i%2? x[i-1] : x[i]===L-1 ? -L*x[i+1]:0;
 const shift=(x,i,d)=>{let y=x.slice(); y[i]=(y[i]+L+d)%L;return y};
 const P=(x,i,j)=>mod(A(x,i)+A(shift(x,i,1),j)-A(shift(x,j,1),i)-A(x,j));
 for(let k=0;k<L**4;k++){
  let m=k,x=Array.from({length:4},()=>{let v=m%L;m=Math.floor(m/L);return v});
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j){
   eq(P(x,i,j),mod(i%2===0&&j===i+1?1:j%2===0&&i===j+1?-1:0));
   eq(mod(P(x,i,j)-P(shift(x,j,-1),i,j)),0);
  }
 }
}
// 799/14400 - 1/40 > 1/50; 22/7+1/20<4; sin 2 >= 2/3.
ok(799n*200n>9n*14400n);ok(22n*20n+7n<4n*140n);
eq(2n*6n-8n,4n);
// Numerical stress grid for the exact analytic scalar inequality (not its proof).
let probes=0;
for(let i=-20;i<=20;i++)for(let j=-150;j<=150;j++){
 const t=i/400,x=Math.PI*j/150,u=x-t;
 const d=2*Math.cos(t)*Math.sin(u/2)**2+Math.sin(t)*(Math.sin(u)-u);
 assert.ok(d>=u*u/50-1e-15);probes++;
}
console.log(checks+' exact integer checks; '+probes+' numerical scalar probes');
