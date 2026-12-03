// Flat-rate four-state Markov transfer: exact Ward-order/S^(-5/2) comparator.
import assert from "node:assert/strict";
const w = [[1,1,1,1],[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1]].map(row=>row.map(x=>x/2));
const dot=(x,y)=>x.reduce((sum,z,i)=>sum+z*y[i],0);
const lambda=2, P=2;
let cases=0;
for (let j=1;j<=16;j++){
  const d=2**(-j), theta=d*d, a=Math.PI/4-theta/2;
  const plus=w[1].map((x,i)=>Math.cos(a)*x+Math.sin(a)*w[2][i]);
  const minus=w[1].map((x,i)=>-Math.sin(a)*x+Math.cos(a)*w[2][i]);
  const U=[w[0],plus,minus,w[3]],E=[0,lambda+d/2,lambda-d/2,lambda];
  const H=Array.from({length:4},(_,i)=>Array.from({length:4},(_,k)=>U.reduce((v,u,m)=>v+u[i]*E[m]*u[k],0)));
  const B=w[3].map(x=>2*x);
  for(let i=0;i<4;i++){
    assert(Math.abs(H[i].reduce((s,x)=>s+x,0))<1e-14);
    for(let k=0;k<4;k++)if(i!==k)assert(-H[i][k]>=lambda/8-1e-14);
  }
  const Z=E.reduce((s,x)=>s+Math.exp(-P*x),0), expected=Math.exp(-P*lambda)*Math.sin(theta)**2/Z;
  const b=dot(plus,minus.map((x,i)=>x*B[i]));
  assert(Math.abs(b-Math.sin(theta))<1e-14);
  let highHigh=0, outside=0;
  for(let i=0;i<4;i++)for(let k=0;k<4;k++) if(E[i]>E[k]){
    const x=dot(U[i],U[k].map((v,m)=>v*B[m]));
    const weight=Math.exp(-P*(E[i]+E[k])/2)*x*x/Z;
    if(i===1&&k===2)highHigh+=weight; else if(i!==3||k!==0)outside+=weight;
  }
  assert(Math.abs(highHigh-expected)<=1e-13*Math.max(1,expected));
  assert(outside<1e-28);
  const c=Math.exp(-P*lambda)/Z;
  assert(expected/d**4<=c);
  assert(expected/d**5>=c/(4*d));
  cases++;
}
console.log(`${cases} exact-spectrum, pointwise rate and positive transition fixtures passed`);
