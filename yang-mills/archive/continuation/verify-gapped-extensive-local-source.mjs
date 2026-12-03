import assert from 'node:assert/strict';
let checks=0;
for(const L of [4,5,7,9])for(const m of [1.7,2.8])for(const J of [.1,.3])for(const P of [1.4,3,6]){
  const g=.37,h=P-g,mu=m-2*J;
  const A=[[.17,.71,-.05,.21],[-.13,.3,.59,.8],[.4,-.2,.09,.7],[.3,.09,-.18,.23]];
  const frob=A.flat().reduce((s,x)=>s+x*x,0);
  const E=x=>Array.from({length:L},(_,i)=>{const t=(x>>i)&1,w=(x>>((i+1)%L))&1;return m*t+J*(t-w)**2;}).reduce((a,b)=>a+b,0);
  const energies=Array.from({length:2**L},(_,i)=>E(i)), Z=energies.reduce((s,x)=>s+Math.exp(-P*x),0);
  const thermal=energies.reduce((s,x,i)=>s+Math.exp(-P*x)*A[i&3][i&3],0)/Z;
  const rhs=(1+Math.exp(-h*mu))**2-1+6*Math.exp(-P*mu);
  for(const f of [()=>1,x=>x>0&&x<mu?1:0,x=>Math.exp(-.2*x)]) {
    let water=0, ground=0;
    for(let outside=0;outside<2**(L-2);outside++)for(let i=0;i<4;i++)for(let j=0;j<4;j++){
      const x=energies[4*outside+i],y=energies[4*outside+j];
      water+=Math.exp(-g*x-h*y)*A[i][j]**2*f(Math.abs(x-y))/Z;
    }
    for(let i=0;i<4;i++)ground+=Math.exp(-g*energies[i])*A[i][0]**2*f(energies[i]);
    assert.ok(Math.abs(water-ground)<=frob*rhs+2e-12);checks++;
  }
  assert.ok(Math.abs(thermal-A[0][0])<=4*Math.sqrt(frob)*Math.exp(-P*mu)+2e-12);checks++;
  assert.ok(Z>=(1+Math.exp(-P*(m+2*J)))**L-2e-12);checks++;
}
console.log(checks+' finite interacting transfer/source comparisons passed');
