// Independent cubic and power checks (not a spectral simulation).
import assert from 'node:assert/strict';
let checks=0;
function lam(p){
 let c=p.map(x=>2*Math.cos(x/2)), t=c.reduce((s,x)=>s+x*x,0), u=c.reduce((s,x)=>s*x,1), x=4;
 for(let j=0;j<10;j++)x-=(x**3-t*x-2*u)/(3*x*x-t);
 return x*x;
}
for(let L=64;L<=192;L+=2){
 const h=2*Math.PI/L,p=[3*h,0,0],q=[2*h,2*h,h], v=lam(p)-lam(q);
 assert.ok(v>0);
 assert.ok(Math.abs(v/h**4-8/3)<0.05);checks+=2;
 const g=L**-10;
 assert.ok((g**4*L**12)/(g*g/L**4)<1e-6);checks++;
}
for(let a=0;a<=8;a++)for(let b=0;b<=8;b++)for(let c=0;c<=8;c++){
 const S=a+b+c,T=a*a+b*b+c*c;
 // Cubic coefficient identity: 864 times fourth-order coefficient of lambda.
 const rayleigh=6*T-S*S, cross=a*b+a*c+b*c;
 // 24[-12 x2^2 - S x2 + 3T/8 + cross/4], x2=-S/6.
 const cubic=-8*S*S+4*S*S+9*T+6*cross;
 assert.equal(cubic,rayleigh);checks++;
}
for(let C=40;C<=68;C++){assert.deepEqual(-20+6+4*6.5-(6.5-6)*C,12-C/2);checks++;}
console.log({checks});
