import assert from "node:assert/strict";
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
const scale=(x,c)=>x.map(v=>v*c);
function Bessel(n,b){let t=1;for(let k=1;k<=n;k++)t*=b/(2*k);let s=t;for(let k=1;k<=160;k++){t*=b*b/(4*k*(n+k));s+=t;if(t<1e-16*s)break;}return s;}
function trial(b,N){
 const n=Array.from({length:N},(_,i)=>i);
 const r=i=>Bessel(i+2,b)/Bessel(i+1,b);
 const c=n.map(i=>(Bessel(i+1,b)/Bessel(1,b))**4);
 const d=n.map(i=>i+b*(r(i)-r(0)));
 assert.ok(d[0]===0 && d.slice(1).every((v,i)=>v>d[i]));
 const join=(x,y)=>x.map((v,i)=>v*y[i]);
 const adj=x=>n.map(i=>(x[i-1]||0)+(x[i+1]||0));
 function m(x){let term=x, out=x.slice();for(let k=1;k<=110;k++){term=scale(adj(term),b/(4*k));out=out.map((v,i)=>v+term[i]);}return out;}
 const rr=x=>m(join(c,m(x)));
 let omega=n.map(i=>i===0?1:0);
 for(let k=0;k<600;k++){const z=rr(omega);omega=scale(z,1/Math.sqrt(dot(z,z)));}
 const lambda=dot(omega,rr(omega));
 const K=x=>scale(rr(x),1/lambda);
 const g=m(omega),xi=scale(join(g,c.map(Math.sqrt)),1/Math.sqrt(lambda));
 const residual=K(omega).map((v,i)=>v-omega[i]);
 assert.ok(dot(residual,residual)<1e-24);
 const mean=dot(xi,join(d,xi));
 const xi0=join(d.map(v=>v-mean),xi);
 const variance=dot(xi0,xi0);
 const q=scale(m(join(c,join(d.map(v=>v-mean),g))),1/lambda);
 assert.ok(variance>0 && Math.abs(dot(q,omega))<1e-10);
 let z=q,prev=variance;
 const corr=[];
 for(let l=0;l<7;l++){let v=dot(q,z);assert.ok(v>0 && (v<prev*(1+1e-8)||v<1e-24));corr.push(v);prev=v;z=K(z);}
 return [variance,...corr];
}
let count=0;
for(const b of [.3,1,4,12,28,60]){
 const small=trial(b,36),large=trial(b,52);
 for(let k=0;k<small.length;k++){assert.ok(Math.abs(small[k]-large[k])<1e-9*Math.max(1,large[k]));count++;}
}
console.log(count+" separate cutoff comparisons passed; one open spatial square only");
