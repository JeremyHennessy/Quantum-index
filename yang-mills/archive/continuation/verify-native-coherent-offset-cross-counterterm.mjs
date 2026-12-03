import assert from 'node:assert/strict';
const W=(L,J)=>{let a=[1];for(let j=0;j<J;j++){const b=Array(a.length+L-1).fill(0);for(let x=0;x<a.length;x++)for(let t=0;t<L;t++)b[x+t]+=a[x]/L;a=b;}return a;};
let checks=0;
for(const L of [3,5,7,9])for(const J of [4,7,12,20])for(const phi of [.001,.005,.021,.09]){
 const w=W(L,J),s=(w.length-1)/2,avg=f=>w.reduce((v,x,i)=>v+x*f((i-s)/L),0);
 const h=avg(z=>Math.cos(phi*z)),v=J*(1-L**-2)/12;
 assert.ok(Math.abs(avg(z=>z*z)-v)<1e-12);checks++;
 assert.ok(Math.abs(h-1+phi**2*v/2)<phi**4*J**2+.000000000001);checks++;
 const deficit=(h**4-1)*Math.cos(phi);
 assert.ok(Math.abs(deficit+phi**2*J*(1-L**-2)/6)<4*phi**4*J**2+1e-12);checks++;
 // f(x,y)=x*y with independent versus common offsets; its mixed Hessian is one.
 const g=avg(z=>Math.sin(phi*z)*Math.sin(2*phi*z)),f=avg(z=>Math.sin(phi*z))*avg(z=>Math.sin(2*phi*z));
 const c=avg(z=>(Math.sin(phi*z)-avg(y=>Math.sin(phi*y)))*(Math.sin(2*phi*z)-avg(y=>Math.sin(2*phi*y))));
 assert.ok(Math.abs(g-f-c)<1e-12);checks++;
}
console.log(checks+" coherent native offset moment and quadratic correction checks passed");
