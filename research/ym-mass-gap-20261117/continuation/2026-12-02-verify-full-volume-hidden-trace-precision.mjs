import assert from "node:assert/strict";
let ncheck=0; const ok=x=>{assert.ok(x);ncheck++;};
const du=.001,N=28000;
let m=[0,0,0,0],nodes=[];
for(let i=0;i<N;i++){
 const u=(i+.5)*du,s=Math.exp(-u),v=Math.exp(-u/2)*du/(1+u);
 nodes.push([s,s*s*v]);for(let j=0;j<m.length;j++)m[j]+=v*s**j;
}
const s0=Math.sqrt(m[2]/m[0]);
ok(s0>0&&s0<1);
ok(Math.abs(m[2]/(s0*s0)-m[0])<1e-12);
ok(m[2]/s0>m[1]);
for(const t of [0,.1,.2,1,2,3,10,25,100,400,1500]) {
 const soft=nodes.reduce((a,[s,v])=>a+v/(t+s),0),fast=m[2]/(t+s0);
 ok(Math.abs(soft-fast)*(1+t)**2<1);
}
for(const n of [8,12,16,20]){
 const a=1/n, d=Array.from({length:n},(_,i)=>4*Math.sin(Math.PI*i/n)**2/a**2);
 let sum=0;for(const x of d)for(const y of d)for(const z of d)for(const w of d)
   sum+=(1+x+y+z+w)**(-4);
 ok(sum<1.0004&&sum>=1);
 const x=1+a**4*m[1], y=1+a**4*m[2]/s0;
 const exact=(x-y)**2/(2*x*y);
 ok(exact/a**8>0);
 ok(Math.abs(exact/a**8-(m[2]/s0-m[1])**2/2)<.001);
}
for(const [u,v] of [[4,20],[5,100],[8,1000],[80,2000]]) {
 const newVar=Math.log((1+v)/(1+u));
 ok(newVar>0);
}
console.log(ncheck+" matched spectral weights and regulator precision checks");
