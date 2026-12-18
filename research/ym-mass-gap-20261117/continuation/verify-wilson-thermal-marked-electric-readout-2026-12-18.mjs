import assert from "node:assert/strict";
let checks=0;
const ck=(ok)=>{assert(ok);checks++;};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),mul=(s,a)=>a.map(x=>s*x),add=(a,b)=>a.map((x,i)=>x+b[i]);
const norm=a=>Math.sqrt(dot(a,a)),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const binary=p=>(p<=0||p>=1)?0:-p*Math.log(p)-(1-p)*Math.log1p(-p);
const S=a=>binary((1+Math.min(1,norm(a)))/2),rotate=(v,n,t)=>add(add(mul(Math.cos(t),v),mul(Math.sin(t),cross(n,v))),mul((1-Math.cos(t))*dot(n,v),n));
const filt=(d,e,r)=>{
 const z0=d*d*(1+r[2])/2,z1=e*e*(1-r[2])/2,p=z0+z1;
 return [p,[d*e*r[0]/p,d*e*r[1]/p,(z0-z1)/p]];
};
const logc=x=>Math.abs(x)+Math.log1p(Math.exp(-2*Math.abs(x)));
for(let i=1;i<=20;i++)for(let j=1;j<=17;j++)for(let k=1;k<=6;k++){
 const n0=[.31+i/19,.16+.07*k,-.41+j/27],n=mul(1/norm(n0),n0);
 const r=mul(.18+i/29,n),B=.13+.26*j,h=Math.atanh(norm(r))/B;
 const M=[.17+j/14,.2+Math.sin(k)*.3,.4-i/34],m0=norm(M)+.34;
 const relative=v=>-S(v)+logc(B*h)-B*h*dot(n,v);
 const v=.49*(i-10.5)/10,w=.49*(j-8.5)/10;
 const [p,f]=filt(v,w,r),[q,g]=filt(Math.sqrt(1-v*v),Math.sqrt(1-w*w),r);
 const mix=add(mul(p,f),mul(q,g));
 ck(Math.abs(p+q-1)<1e-13);
 const heat=-h*dot(n,add(mix,mul(-1,r)));
 const bound=B*heat+binary(p);
 ck(S(mix)+1e-13>=S(r));
 ck(Math.abs(p*relative(f)+q*relative(g)-relative(mix)-(S(mix)-p*S(f)-q*S(g)))<1e-12);
 ck(p*relative(f)+q*relative(g)<=bound+1e-12);
 const delta=.19,s=B*delta,ins=s*m0+logc(norm(add(mul(B*h,n),mul(s,M))))-logc(B*h);
 for(const t of [0,.1,1.6,7.1,99.3]){
  const ft=rotate(f,n,t),gt=rotate(g,n,t);
  ck(Math.abs(p*relative(ft)+q*relative(gt)-p*relative(f)-q*relative(g))<1e-12);
  ck(p*s*(m0+dot(M,ft))<=bound+p*ins+1e-12);
 }
}
for(let j=2;j<190;j++){
 const p=1/j,D=Math.log(1/p);
 ck(p*D<=binary(p));
 ck(Math.abs(p*D+p*Math.log(p))<1e-13);
}
console.log(JSON.stringify({checks,fixture:"Noncommuting Bloch states, thermal pressure, flagged instrument, time evolution and rare outcome cost."}));
