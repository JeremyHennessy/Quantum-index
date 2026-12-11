import assert from "node:assert/strict";
const dot=(x,y)=>x.reduce((s,a,i)=>s+a*y[i],0), norm=x=>Math.hypot(...x);
const scale=(a,x)=>x.map(v=>a*v), plus=(x,y)=>x.map((a,i)=>a+y[i]);
const unit=x=>scale(1/norm(x),x);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const eps=(a,k)=>2*Math.asinh(Math.hypot(...k.map(x=>Math.sin(a*x/2))))/a;
const add=(a,x,b,y)=>plus(scale(a,x),scale(b,y));
const dirs=[[1,0,0],[1,1,0],[1,1,1],[3,-2,1],[1,.013,-.29],[-1,2,-3]].map(unit);
let scatter=0, hessian=0, shells=0,min=Infinity,max=0;
function crossing(f,y){
 let l=0,h=.65;
 assert.ok(f(l)<y&&y<f(h),[f(l),y,f(h)].join(" "));
 for(let i=0;i<65;i++){const m=(l+h)/2;if(f(m)<y)l=m;else h=m;}
 return (l+h)/2;
}
for(const a of [.15,.08,.04,.02,.01])for(const n of dirs)for(const q of [.75,1.2,1.7]){
 const p=scale(q,n),x=unit(cross(n,Math.abs(n[0])>.9?[0,1,0]:[1,0,0])),y=cross(n,x);
 for(let i=0;i<258;i++){
   const k=[.313,.517,.767].map((z,j)=>Math.PI/a*(2*((z*(i+0.137)*(j+1))%1)-1));
   assert.ok(Math.abs(eps(a,plus(k,p))-eps(a,k))<=q+1e-10);scatter++;
 }
 for(const frac of [.25,.325,.5,.675,.75])for(let h=0;h<8;h++){
  const e=add(Math.cos(h*Math.PI/4),x,Math.sin(h*Math.PI/4),y),u=frac*q;
  const F=(r)=>eps(a,add(u,n,r,e))+eps(a,add(q-u,n,-r,e));
  for(const r of [.01,.05,.15,.28]){
   const t=.0003, v=(F(r+t)+F(r-t)-2*F(r))/(t*t);
   assert.ok(v>.7);hessian++;
  }
  for(const d of [1e-9,1e-7,1e-5,1e-3,1e-2,.033]){
    const r1=crossing(F,q+d/2),r2=crossing(F,q+d);
    const area=(r2*r2-r1*r1)/d;
    assert.ok(area>.07&&area<1.2);
    min=Math.min(min,area);max=Math.max(max,area);shells++;
  }
 }
}
console.log({scatter,hessian,shells,range:[min,max]});
