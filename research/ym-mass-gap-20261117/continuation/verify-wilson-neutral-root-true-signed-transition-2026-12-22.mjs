import assert from 'node:assert/strict';
let checks=0;const ok=x=>{assert.ok(x);checks++};
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const R=(n,d=1n)=>{assert.notEqual(d,0n);if(d<0n){n=-n;d=-d}const k=gcd(n,d);return[n/k,d/k]};
const add=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>add(a,neg(b)), mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]), div=(a,b)=>R(a[0]*b[1],a[1]*b[0]), cmp=(a,b)=>a[0]*b[1]-a[1]*b[0], sq=a=>mul(a,a), abs=a=>a[0]<0n?neg(a):a,sum=a=>a.reduce(add,R(0n)),min=(a,b)=>cmp(a,b)<0n?a:b,max=(a,b)=>cmp(a,b)>0n?a:b;
const C0=R(1n,512n),C1=R(1n,2304n),C2=R(1n,3072n);
ok(cmp(sub(sub(C0,C1),mul(R(2n),C2)),R(1n,1152n))===0n);
const sg=[-1n,1n],moves=sg.flatMap(a=>sg.flatMap(b=>sg.map(c=>[a,b,c])));
const T=(u,v,w)=>u>=0n&&v>=0n&&w>=0n&&u+v>=w&&u+w>=v&&v+w>=u&&(u+v+w)%2n===0n;
const alpha=(u,e)=>R(u+e+1n,2n);
const cas=u=>u*(u+2n);
const fusion=(u,v,w,e,f)=>div(sub(mul(alpha(u,e),alpha(v,f)),R(e*f*(cas(w)-cas(u)-cas(v)),8n)),R((u+1n)*(v+1n)));
function step(n,l,p,q,m,a,b,c){
 if(!T(p+a,q+b,2n*l)||!T(p+a,m+c,n)||!T(q+b,m+c,n))return R(0n);
 return mul(R(8n*(p+1n)*(q+1n)*(m+1n),(p+a+1n)*(q+b+1n)*(m+c+1n)),mul(fusion(p,q,2n*l,a,b),mul(fusion(p,m,n,a,c),fusion(q,m,n,b,c))));
}
const isqrt=x=>{let l=0n,r=1n;while(r*r<=x)r*=2n;while(r-l>1n){let m=(r+l)/2n;if(m*m<=x)l=m;else r=m}return l};
const scale=10n**15n;
function fourthBounds(D,l){
 const n=D-1n, de=(r,s,m)=>2n*D*(r+s)+r*r+s*s+2n*m*(m+2n);
 const mid=new Map(), t1=[], t2=[], first=[];
 for(const [a,b,c] of moves){
  const z=step(n,l,n,n,0n,a,b,c);
  ok(cmp(z,R(0n))>=0n);if(!z[0])continue;
  first.push(z);
  const d=de(a,b,c);ok(d!==0n);t1.push(div(z,R(d)));t2.push(div(z,R(d*d)));
  if(a+b===0n){ok(d===8n);ok(cmp(z,R(l*(l+1n),2n*D*D))===0n)}
  for(const [u,v,w] of moves){
   const t=[a+u,b+v,c+w],z2=step(n,l,n+a,n+b,c,u,v,w);
   ok(cmp(z2,R(0n))>=0n);if(!z2[0]||t.every(x=>x===0n))continue;
   const dd=de(...t);ok(dd!==0n);
   if(t[0]+t[1]===0n){ok(t[2]===2n);ok(dd===(t[0]===0n?16n:24n))}
   const amp=div(mul(z,z2),R(d*d)), k=t.join(',');
   if(!mid.has(k))mid.set(k,{d:dd,values:[]});
   mid.get(k).values.push(amp);
  }
 }
 ok(cmp(sum(first),R(1n))===0n);
 let lo=mul(sum(t1),sum(t2)), hi=lo;
 for(const {d,values} of mid.values()){
  const roots=values.map(([n,q])=>{const i=isqrt(n*scale*scale/q);return[R(i,scale),R(i+1n,scale)]});
  const upper=sum(roots.map(v=>v[1]));
  const lower=roots.reduce((b,v,i)=>max(b,sub(v[0],sum(roots.filter((_,j)=>j!==i).map(h=>h[1])))),R(0n));
  const a=neg(div(sq(lower),R(d))),b=neg(div(sq(upper),R(d)));
  lo=add(lo,min(a,b));hi=add(hi,max(a,b));ok(cmp(lo,hi)<=0n);
 }
 return[lo,hi];
}
for(const D of [64n,100n,300n,1000n,2000n,5000n,20000n]){
 const l=[0n,isqrt(D*D/2n),D-1n], xs=l.map(v=>R(v*(v+1n),D*D));
 for(let i=0;i<3;i++)ok(cmp(xs[i],R(0n))>=0n&&cmp(xs[i],R(1n))<0n);
 const bounds=l.map(v=>fourthBounds(D,v));
 const weight=xs.map((x,i)=>div(R(1n),xs.filter((_,j)=>j!==i).reduce((a,y)=>mul(a,sub(x,y)),R(1n))));
 const lb=sum(weight.map((w,i)=>mul(w,bounds[i][w[0]>=0n?0:1])));
 if(D>=300n){
  ok(cmp(lb,R(1n,1300n))>0n);
  const cy=R(9n*(68n*D**4n+23n*D**2n-55n),64n*(D**2n-1n)**3n*(D**2n-4n)*(4n*D**2n-1n)**3n);
  const ratio=R((D**2n-1n)*(4n*D**2n-1n),12n*(D**2n-4n));
  ok(cmp(mul(R(2n),lb),mul(R(D**4n),mul(sq(ratio),cy)))>0n);
 }
}
console.log(checks+' exact phase-agnostic SU(2) path and noncommutation assertions passed');
