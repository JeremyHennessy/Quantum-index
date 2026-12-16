import assert from 'node:assert/strict';
let checks=0;const ok=(x)=>{assert.ok(x);checks++};
const q=[];for(let i=0;i<4;i++)for(const s of [-1,1])q.push(Array.from({length:4},(_,k)=>i===k?s:0));
const dot=(x,y)=>x.reduce((a,t,i)=>a+t*y[i],0);
let mass=0,zero=0;
for(const a of q)for(const b of q){
 // For fixed private products a,b the two characters are 2 a·u,2 b·u.
 const avg=q.reduce((x,u)=>x+4*dot(a,u)*dot(b,u),0)/q.length;
 ok(avg===dot(a,b));
 zero+=avg*avg;
 // Integrate private product variables first when computing total squared mass.
 mass+=q.reduce((x,u)=>x+(4*dot(a,u)*dot(b,u))**2,0)/q.length;
}
ok(zero/q.length**2===1/4);ok(mass/q.length**2===1);
const cross=1/4*((1/4)/(6-9)+(3/4)/(6-13));
const diag=(1/4)/(6-0)+(1/4)/(6-16)+cross, kap=(1/4)/(6-0)+cross;
ok(Math.abs(cross+1/21)<1e-15);ok(Math.abs(diag+13/420)<1e-15);ok(Math.abs(kap+1/168)<1e-15);
for(let k=1;k<=80;k++)for(let j=1;j<=30;j++){
 const l=k/17,g=j*1e-4,delta=Math.hypot(l,2*kap),th=Math.atan2(2*kap,-l)/2;
 const x=[Math.cos(th),Math.sin(th)],y=[-x[1],x[0]];
 const A=([u,v])=>[diag*u+kap*v,kap*u+diag*v];
 const AH=([u,v])=>[diag*u+kap*v,kap*u+(diag+l)*v];
 ok(Math.abs(dot(y,AH(x)))<1e-15);
 ok(Math.abs(Math.abs(-4*g*g*dot(y,A(x)))-4*g*g*Math.abs(kap)*l/delta)<1e-18);
}
console.log(checks+' Haar, resolvent and signed-shell assertions');
