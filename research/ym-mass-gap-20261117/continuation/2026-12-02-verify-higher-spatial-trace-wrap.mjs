import assert from 'node:assert/strict';
let checks=0;const ck=x=>{assert.ok(x);checks++;};
function choose(n,k){let q=1;for(let i=1;i<=k;i++)q=q*(n-i+1)/i;return q;}
for(const m of [1,2,3,4,5])for(const r of [4,8,12])for(const diff of [.02,.17,.41]){
 const s=1,r0=4,P=80+(2*m+1)*2*r,u=r/2-s,v=P/2-(m+.5)*r-s;
 const x=Math.exp(-.13), y=Math.exp(-.13-diff), b=.73;
 const half=(i,j)=>i**v*j**u*b*
     Array.from({length:m+1},(_,k)=>(()=>((-1)**k)*choose(m,k)*i**((m-k)*r)*j**(k*r))()).reduce((p,c)=>p+c,0);
 const hs=half(x,y)**2+half(y,x)**2;
 const expect=Math.exp(-(P-4*s)*.13)*b*b*(-Math.expm1(-r*diff))**(2*m)*
   (Math.exp(-(r-2*s)*diff)+Math.exp(-(P-(2*m+1)*r-2*s)*diff));
 ck(Math.abs(hs-expect)<=1e-9*Math.max(1e-45,expect));
 const k=2*m;
 const ratio=(-Math.expm1(-r*diff))**k*Math.exp(-(P-(2*m+1)*r-r0)*diff);
 ck(ratio<=(4*k/Math.E)**k*(r/P)**k);
}
for(const m of [1,2,3,4])for(const E of [.001,.003,.01,.03]){
 let sum=0;
 for(let r=4;r*E<60;r+=2)sum+=(E*r)**6*Math.exp(-E*r)*(-Math.expm1(-E*r))**(2*m)*E*2;
 ck(sum>400&&sum<800);
}
console.log(checks+" commutator-power, wrapped-envelope and scaled-kernel checks passed");
