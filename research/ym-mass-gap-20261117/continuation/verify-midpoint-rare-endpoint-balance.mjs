// Exact geometry, Walsh projection and envelope checks. Run with node.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d;}if(d===0n)throw Error("zero denominator");const g=gcd(n,d);return [n/g,d/g]};
const sum=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), neg=a=>[-a[0],a[1]], sub=(a,b)=>sum(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const pow=(a,k)=>Q(a[0]**BigInt(k),a[1]**BigInt(k));
const cmp=(a,b)=>{const u=a[0]*b[1]-b[0]*a[1];return u<0n?-1:u>0n?1:0};
const exact=a=>a.reduce(sum,Q(0));
const pop=x=>{let n=0;while(x){x&=x-1;n++;}return n};
const chi=(s,x)=>Q(pop(s&x)%2?-1:1);
const q=Q(1,2), beta=Q(8,17), qq=pow(q,2);
const checks={tensor:0,projection:0,originalRow:0,shell:0,envelope:0,smallBinomial:0,largeBinomial:0,bridge:0};
function ok(t,c){checks[t]++;if(!c)throw Error(t+" check "+checks[t]);}
for(let r=1;r<=6;r++){
 const d=2**r, states=Array.from({length:d},(_,x)=>x);
 function kernel(s,x,y){
  const k=pop(x^y);return mul(pow(div(sum(Q(1),s),Q(2)),r-k),pow(div(sub(Q(1),s),Q(2)),k));
 }
 const t=states.map(x=>states.map(y=>kernel(q,x,y)));
 const m=states.map(x=>states.map(y=>kernel(qq,x,y)));
 const norm=pow(Q(17,32),r);
 for(const x of states){
  ok("tensor",cmp(exact(t[x]),Q(1))===0&&cmp(exact(m[x]),Q(1))===0);
  ok("originalRow",cmp(exact(m[x].map(w=>pow(w,2))),norm)===0);
  for(const y of states){
   ok("originalRow",cmp(div(pow(m[x][y],2),norm),kernel(beta,x,y))===0);
   if(r<=4)ok("tensor",cmp(m[x][y],exact(states.map(b=>mul(t[x][b],t[b][y]))))===0);
  }
 }
 for(let mode=0;mode<4;mode++){
  const f=states.map(s=>Q(((s*17+pop(s)*mode+mode*mode)%11)-5,5));
  const hs=states.map(S=>mul(div(exact(states.map(x=>mul(f[x],chi(S,x)))),Q(d)),div(pow(q,pop(S)),sum(Q(1),pow(qq,pop(S))))));
  const h=states.map(x=>exact(states.map(S=>mul(hs[S],chi(S,x)))));
  for(const x of states)ok("projection",cmp(sum(h[x],exact(states.map(y=>mul(m[x][y],h[y])))),exact(states.map(y=>mul(t[x][y],f[y]))))===0);
  if(r<=4){
   for(const x of states){
    const g=states.map(y=>div(exact(states.map(z=>mul(t[x][z],mul(f[z],t[z][y])))),m[x][y]));
    ok("bridge",g.every(v=>cmp(v,Q(-1))>=0&&cmp(v,Q(1))<=0));
    ok("bridge",cmp(exact(states.map(y=>mul(m[x][y],g[y]))),exact(states.map(y=>mul(t[x][y],f[y]))))===0);
    ok("bridge",cmp(exact(states.map(y=>mul(m[x][y],sub(sub(g[y],h[x]),h[y])))),Q(0))===0);
   }
  }
  for(const s of states){
   const j=pop(s);
   ok("originalRow",cmp(exact(states.map(x=>mul(kernel(beta,0,x),chi(s,x)))),pow(beta,j))===0);
  }
 }
}
for(let K=3;K<=60;K++){
 const n=Q(16n**BigInt(K)), z=j=>Q(1,2n**BigInt(2*j+1)), s=j=>mul(n,pow(z(j),2));
 let loss=Q(0);
 for(let j=0;j<=K-3;j++){
  const center=z(j), outside=mul(beta,center), gap=mul(Q(1,8),center);
  const left=mul(Q(9,8),z(j+1)),right=mul(Q(7,8),center);
  ok("shell",cmp(sub(outside,left),gap)>0 && cmp(sub(right,outside),gap)>0);
  ok("shell",cmp(left,right)<0);
  loss=sum(loss,div(Q(64),s(j)));
 }
 ok("envelope",cmp(s(K-3),Q(1024))===0&&cmp(loss,Q(1,15))<=0);
 ok("envelope",cmp(s(K),Q(1,4))===0);
 for(let j=K;j<K+12;j++)ok("envelope",cmp(s(j),Q(1,4n*16n**BigInt(j-K)))===0);
}
function exactExpected(n,p,F){
 let comb=1n,res=Q(0);const one=sub(Q(1),p);
 for(let j=0;j<=n;j++){
  res=sum(res,mul(Q(comb*BigInt(F(j))),mul(pow(p,j),pow(one,n-j))));
  if(j<n)comb=comb*BigInt(n-j)/BigInt(j+1);
 }
 return res;
}
// Independent scaled-binomial recurrence verified at small d against exact sums.
function E(n,z,F){
 const p=(1+z)/2, mode=Math.floor((n+1)*p), ratio=p/(1-p);
 let w=1,value=F(mode), norm=1;
 for(let x=mode;x<n;){
  w*=((n-x)/(x+1))*ratio;x++;norm+=w;value+=w*F(x);if(w<1e-20)break;
 }
 w=1;
 for(let x=mode;x>0;){
  w*=(x/(n-x+1))/ratio;x--;norm+=w;value+=w*F(x);if(w<1e-20)break;
 }
 return value/norm;
}
for(let n=1;n<=20;n++)for(let j=1;j<=7;j++){
 const z=Q(j-4,8),F=k=>(k%3)-1, a=exactExpected(n,div(sum(Q(1),z),Q(2)),F);
 const expected=Number(a[0])/Number(a[1]);
 ok("smallBinomial",Math.abs(E(n,Number(z[0])/Number(z[1]),F)-expected)<1e-13);
}
const values=[];
for(let K=3;K<=6;K++){
 const n=16**K,z=j=>2**(-2*j-1);
 const F=x=>{const u=2*x/n-1;for(let j=0;j<=K-3;j++)if(Math.abs(u-z(j))<=z(j)/8)return j%2?-1:1;return 0};
 const mean=E(n,0,F);
 const h=b=>{let s=mean/2;for(let j=0;j<K+10;j++)s+=(j%2?-1:1)*(E(n,b*z(j),F)-mean);return s};
 const hx=h(1), averaged=h(8/17);
 ok("largeBinomial",hx>=K-9&&Math.abs(averaged)<7);
 ok("largeBinomial",Math.abs(hx-(K-2))<0.01&&Math.abs(averaged)<0.01);
 values.push({K,n,hx,averageWhenEndpointHasOriginalConditionalLaw:averaged});
}
console.log(JSON.stringify({checks,values}));
