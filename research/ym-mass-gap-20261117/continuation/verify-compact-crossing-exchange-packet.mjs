
import assert from 'node:assert/strict';
const zeros=[1n,2n,3n,4n,5n],weights=[13n,17n,19n,23n,29n],chosen=1;
const mul=(a,b)=>{const c=Array(a.length+b.length-1).fill(0n);a.forEach((v,i)=>b.forEach((w,j)=>c[i+j]+=v*w));return c;};
const evalp=(p,x)=>p.reduceRight((u,v)=>u*x+v,0n);
const good=zeros.filter((_,i)=>i!==chosen).reduce((m,x)=>mul(m,[-x,1n]),[1n]);
const P=mul(good,good),Q=mul(P,mul([-zeros[chosen],1n],[-zeros[chosen],1n]));
const T=[[1n],[0n,1n]];
for(let n=2;n<=10;n++){
 const curr=[0n,...T[n-1].map(v=>2n*v)];T[n-2].forEach((v,i)=>curr[i]-=v);T.push(curr);
}
function cheb(x,k){
 let a=1n,b=x;
 for(let j=1;j<k;j++)[a,b]=[b,2n*x*b-a];
 return k===0?a:b;
}
function check(p,atoms){
 const tmp=p.map(v=>v*1024n),coef=Array(11).fill(0n);
 for(let deg=tmp.length-1;deg>=0;deg--){
  const d=T[deg].at(-1);assert.ok(tmp[deg]%d===0n);
  const c=tmp[deg]/d;coef[deg]=c;T[deg].forEach((v,i)=>tmp[i]-=c*v);
 }
 assert.ok(tmp.every(v=>v===0n));
 const l=atoms.reduce((s,[x,w])=>s+1024n*w*evalp(p,x),0n);
 const r=coef.reduce((s,c,k)=>s+c*atoms.reduce((u,[x,w])=>u+w*cheb(x,k),0n),0n);
 assert.ok(l===r);
 return l/1024n;
}
const atoms=zeros.map((x,i)=>[x,weights[i]]),scale=evalp(P,2n);
assert.ok(check(P,atoms)===weights[chosen]*scale && check(Q,atoms)===0n);
let exact=0;
for(let j=2n;j<256n;j++)for(const x of [1n,6n,7n,8n,9n,10n]){
 const pert=[...atoms,[x,j]];
 const pv=check(P,pert),qv=check(Q,pert);
 assert.ok(qv===(x-2n)**2n*(pv-weights[chosen]*scale));
 exact+=2;
}
const a=Math.sqrt(11)/2,b=Math.sqrt(19)/2, Tper=1;
const q=Math.exp(-a*Tper),r=Math.exp(-b*Tper),ex=a*b/4096*2*q*(q+r)/((1-q*q)*(1-r*r));
const mid=2*Math.exp(-Tper*(b-a)/2)*ex;
console.log({exact,degree:[P.length-1,Q.length-1],rescaledFrequency:b-a,positiveLowerEndpointWeight:ex,midpointPacketWeight:mid,fifthPacketCoefficient:ex/(b-a)**5});
