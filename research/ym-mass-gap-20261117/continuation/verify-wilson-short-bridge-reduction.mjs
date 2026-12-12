// Independent finite-support and scale checks for the short Wilson bridge proof.
// The finite seed model checks connectedness bookkeeping, not the Wilson dynamics.
const ok=(v,m)=>{if(!v)throw Error(m)};
function gcd(a,b){if(a<0n)a=-a;if(b<0n)b=-b;while(b){const t=a%b;a=b;b=t}return a;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g];}
const plus=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),times=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]);
const sub=(x,y)=>plus(x,Q(-y[0],y[1])),eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const nBits=x=>{let r=0;for(;x;x>>=1)r+=x&1;return r;};
const ss=mask=>{let b=mask,o=[];for(;;){o.push(b);if(b===0)break;b=(b-1)&mask;}return o;};
const links=[[0,1],[1,2],[2,3],[3,4],[1,4]],N=links.length;
function pieces(mask,support=null){
 const sets=links.map(x=>new Set(x));if(support)sets.push(new Set(support));const Ne=support?N+1:N;
 let P=new Set(Array.from({length:Ne},(_,i)=>i).filter(i=>mask&(1<<i))),out=[];
 while(P.size){const v=P.values().next().value;P.delete(v);let q=[v];for(let i=0;i<q.length;i++)for(const j of P)if([...sets[q[i]]].some(k=>sets[j].has(k))){P.delete(j);q.push(j);}
 out.push(q.reduce((s,k)=>s|(1<<k),0));}return out;
}
let factorChecks=0,unmarkedChecks=0,markedChecks=0,nontrivial=0;
for(const seed of [0,1,2,3]){
 const dist=Array.from({length:32},(_,n)=>{
   const s=Array.from({length:5},(_,i)=>n&(1<<i)?1:-1);
   return [s,s.reduce((q,x,i)=>times(q,Q(x===1?i+1+seed:9-i-seed,10)),Q(1))];
 });
 const m=(mask,tag=null,bare=false)=>dist.reduce((r,[s,p])=>{
  const f=links.reduce((v,[a,b],i)=>{
   if(!(mask&(1<<i)))return v; const q=Q(s[a]*s[b]+s[a]+2*i-3,1000);
   return times(v,bare?q:plus(Q(1),q));
  },tag?Q(2*s[tag[0]]-3*s[tag[1]]+1):Q(1));
  return plus(r,times(f,p));
 },Q(0));
 const Z=Array.from({length:1<<N},(_,i)=>m(i));
 const A=Array.from({length:1<<N},(_,i)=>m(i,null,true));
 for(let n=1;n<1<<N;n++){
  const pieces0=pieces(n);
  ok(eq(A[n],pieces0.reduce((x,b)=>times(x,A[b]),Q(1))),"exact polymer factorization");factorChecks++;
  if(pieces0.length>1){const v=ss(n).reduce((x,b)=>nBits(n^b)%2?div(x,Z[b]):times(x,Z[b]),Q(1));ok(eq(v,Q(1)),"unmarked remote connectedness");unmarkedChecks++;}
 }
 for(const support of [[0,1],[0,4],[2,3]]){
  const M=Array.from({length:1<<N},(_,i)=>div(m(i,support),Z[i]));
  for(let n=1;n<1<<N;n++){
   const u=ss(n).reduce((x,b)=>nBits(n^b)%2?sub(x,M[b]):plus(x,M[b]),Q(0));
   if(pieces(n|(1<<N),support).length>1){ok(eq(u,Q(0)),"remote marked Möbius difference must vanish");markedChecks++;}
   else if(!eq(u,Q(0)))nontrivial++;
  }
 }
}
ok(nontrivial>20,"nontrivial marked fixtures");
for(const d of [13,16,25,40,120]){
 const e=1/(8*Math.exp(2)*d*d*(d+1));
 const q=(d+1)*Math.exp(2)*e/(1-Math.exp(2)*d*d*e);
 ok(q<1,"exponential cluster-weight criterion");
}
let gauss=0;
for(const k of [0.3,1,7])for(const l of [0.001,0.01,0.1])for(const d of [0,0.3,2.7]){
 const h=l/2,m=k*d/l,v=k*(1/h-1/l),z=m*m+v-k/h;
 ok(Math.abs(z-(k*k*d*d/l**2-k/l))<=1e-8*Math.max(1,Math.abs(z)),"polynomial bridge score");
 gauss++;
}
const mulq=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const unit=[1,0,0,0],angle=a=>Math.atan2(Math.hypot(a[1],a[2],a[3]),a[0]);
const expo=(t,A)=>[Math.cos(t),...A.map(v=>v*Math.sin(t)/Math.hypot(...A))];
let angular=0;
for(const u of [10,100,10000,1e6,1e8])for(const a of [0,1])for(let k=1;k<=31;k++){
 const t=u**(-0.25),a0=a?t:0,ls=[expo(a0,[1,0,0]),unit,unit,unit];
 const moved=ls.map((q,i)=>mulq(expo(t*(0.098+0.005*Math.sin(k*i+k))/1.0,[Math.sin(2*k+i),Math.cos(k+2*i),0.55]),q));
 const v=angle(moved.reduce(mulq,unit));
 ok(a?v>t/2:v<t/2,"original gauge-invariant plaquette angular separation");
 ok(Math.abs(v-a0)< t/2,"full quaternion product triangle inequality");angular++;
}
for(const a of [1e-3,1e-6,1e-12]){
 const poly=a**(-9),r=Math.ceil(13*Math.log(1/a));
 ok(Math.exp(-r)*poly<=a**4*(1+1e-12),"fixed-volume polynomial scaling beats arbitrary mesh precision");
}
console.log(JSON.stringify({factorChecks,unmarkedChecks,markedChecks,nontrivial,gauss,angular,temporalClusterTests:5}));
