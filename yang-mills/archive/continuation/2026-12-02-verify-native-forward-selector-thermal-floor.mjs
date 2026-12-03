import assert from "node:assert/strict";
// Numerical radial integrals and exact offset geometry, not Wilson field simulation.
let checks=0;
const ok=x=>{assert.ok(x);checks++;};
function logZ(x) {
  let s=0;
  for(let i=0;i<2400;i++){
    const t=Math.PI*(i+.5)/2400;
    s+=Math.sin(t)**2*Math.exp(x*(Math.cos(t)-1));
  }
  return x+Math.log(s);
}
for(const l of [1,2,4,10,50,180,500])
for(const a of [.004,.02,.06,.3,.5,1,2,3]){
  const d2=4*Math.sin(a/2)**2;
  const C=Math.exp(-l+logZ(2*l)-logZ(l));
  const deficit=C*(-Math.expm1(logZ(l*Math.sqrt(4-d2))-logZ(2*l)));
  ok(deficit>.04*Math.min(1,l*d2));
}
function square(L,z) {
  const [x,y,t,w]=z, S=new Set();
  for(let i=0;i<L;i++){
    S.add([0,x+i,y,t,w].join(","));
    S.add([1,x+L,y+i,t,w].join(","));
    S.add([0,x+i,y+L,t,w].join(","));
    S.add([1,x,y+i,t,w].join(","));
  }
  assert.equal(S.size,4*L);
  return S;
}
for(const L of [3,5,7,9]) for(let j=2;j<12;j++){
  const A=square(L,[1,2,0,0]),B=square(L,[j%4,j%5,j%3+1,0]);
  ok([...A].every(e=>!B.has(e)));
  let p=[1];
  for(let k=0;k<j;k++){
    const next=Array(p.length+L-1).fill(0);
    for(let x=0;x<p.length;x++) for(let y=0;y<L;y++)next[x+y]+=p[x]/L;
    p=next;
  }
  ok(Math.max(...p)<=1/L+1e-12);
  ok(p.reduce((a,x)=>a+x*x,0)<=1/L+1e-12);
}
console.log(checks+" bounded radial test and native offset checks");
