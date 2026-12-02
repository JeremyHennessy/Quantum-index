// Geometry-independent centered-score Hessian checks.
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0), avg=a=>a.reduce((s,v)=>s+v,0)/a.length;
let seed=19,nchecks=0,worst=Infinity;
const rnd=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return (seed/4294967296)*2-1};
for(const n of [2,3,8,27,64])for(let k=0;k<20;k++){
 const center=a=>a.map(v=>v.map((x,i)=>x-avg(a.map(w=>w[i]))));
 const u=center(Array.from({length:n},()=>[rnd()*.03,rnd()*.03,rnd()*.03]));
 const v=center(Array.from({length:n},()=>[rnd(),rnd(),rnd()]));
 const s=u.map(x=>Math.sqrt(1-dot(x,x))), norm=avg(v.map(x=>dot(x,x)));
 const p=u.map((x,i)=>dot(x,v[i])/s[i]);
 const h=2*avg(s)*avg(v.map((x,i)=>(dot(x,x)+p[i]**2)/s[i]))-2*avg(p)**2;
 if(h<1.9*norm)throw Error("centered Hessian bound");
 const f=t=>1-avg(u.map((x,i)=>{const a=x.map((y,j)=>y+t*v[i][j]);return Math.sqrt(1-dot(a,a));}))**2;
 const eps=.00015, fd=(f(eps)+f(-eps)-2*f(0))/(eps**2);
 if(Math.abs(fd-h)>2e-6)throw Error("Hessian finite difference");
 worst=Math.min(worst,h/norm);nchecks+=2;
}
console.log(nchecks+" Hessian checks; smallest normalized bound "+worst+".");
