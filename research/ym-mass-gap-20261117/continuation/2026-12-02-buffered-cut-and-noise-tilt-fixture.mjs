// Finite buffered cut channel and exact circular tilt identities.
const B=[-1,1], F=[-1,1], obs=[-1,1], total=[];
for(const b of B)for(const f of F)for(const g of F)for(const s of obs) {
 const get=(x,p)=>x===b?p:1-p;
 total.push({b,f,g,s,p:.5*get(f,.83)*get(g,.83)*get(s,.61)});
}
const E=f=>total.reduce((z,x)=>z+x.p*f(x),0);
const df=x=>x.b*.66, sf=x=>x.s*.22*.66;
const split=E(x=>sf(x)*sf(x))+E(x=>(df(x)-sf(x))*(df(x)-sf(x)));
if(Math.abs(E(x=>x.f*x.g)-E(x=>df(x)**2))>1e-13)throw Error("separated cut norm");
if(!(E(x=>sf(x)**2)<E(x=>df(x)**2)))throw Error("data processing");
if(Math.abs(split-E(x=>df(x)**2))>1e-13)throw Error("stopped residual");
let checks=3,max=0;
for(const n of [13,43,101])for(const l of [.2,2,8,27])for(const j of [1,2,3]){
 const cos=Array.from({length:n},(_,i)=>Math.cos(2*Math.PI*i/n));
 const raw=cos.map(x=>Math.exp(l*(x-1))), z=raw.reduce((a,b)=>a+b,0);
 const p=raw.map(x=>x/z), r=p.reduce((a,x,i)=>a+x*cos[i],0);
 const kl=p.reduce((a,x,i)=>a+x*Math.log(x/p[(i+j)%n]),0);
 const err=Math.abs(kl-l*r*(1-cos[j]));max=Math.max(max,err);
 if(err>2e-13)throw Error("right tilt relative entropy");checks++;
}
console.log(checks+" finite cut and tilt identities passed; max tilt residual "+max+".");
