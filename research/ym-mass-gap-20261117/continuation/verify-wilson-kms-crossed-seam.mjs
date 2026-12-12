// Independent checks of the thermal two-midpoint/local-commutator identity.
// Run: node verify-wilson-kms-crossed-seam.mjs
function ok(x,msg){if(!x)throw Error(msg);}
const gcd=(a,b)=>{a=a<0n?-a:a;while(b){[a,b]=[b,a%b];}return a||1n;};
const q=(n,d=1n)=>{if(!d)throw Error("bad rational");if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return[n/g,d/g];};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];
const sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
const p2=h=>h>=0?q(1n<<BigInt(h)):q(1n,1n<<BigInt(-h));
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function mm(a,b){const n=a.length;return a.map(row=>row.map((_,j)=>{
  let v=q(0n);for(let k=0;k<n;k++)v=add(v,mul(row[k],b[k][j]));return v;}));}
const wedge=(a,b)=>{const u=mm(a,b),v=mm(b,a);return u.map((row,i)=>row.map((x,j)=>sub(x,v[i][j])));};
function tr(...a){const m=a.reduce(mm);return m.reduce((v,r,i)=>add(v,r[i]),q(0n));}
const from=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>q(f(i,j))));
const diag=(e,t)=>from(e.length,()=>0n).map((r,i)=>r.map((v,j)=>i===j?p2(-e[i]*t):v));
const Q=[[-2n,1n,3n],[1n,-2n,1n],[0n,3n,-1n]],
      P=[[3n,1n,-1n],[3n,-1n,2n],[-2n,2n,1n]];
let exact=0,staticRows=0,nonzero=0;
for(const e of [[0,0,1],[0,2,5],[1,3,9],[0,12,23],[0,1,2]])
for(let seed=0;seed<11;seed++)
for(const s of [1,2,4,8,15]) for(const r of [1,4,7])
for(let i=0;i<3;i++) for(let j=0;j<3;j++){
  const F=from(3,(k,l)=>Q[(k+seed)%3][l]+BigInt(seed%4-2)*(k===l?1n:0n)),
        G=from(3,(k,l)=>P[l][(k+2*seed)%3]+BigInt(seed%6-3)*(k===l?1n:0n));
  const W=from(3,(k,l)=>(k===i&&l===j)?1n:0n);
  const S=diag(e,s), R=diag(e,r), S2=diag(e,2*s),R2=diag(e,2*r);
  const cs=tr(W,S,G,R2,F,S),cr=tr(W,R,F,S2,G,R);
  const l1=tr(wedge(W,F),S2,G,R2), l2=tr(wedge(W,G),R2,F,S2);
  const w=e[i]-e[j],a=p2(s*w),b=p2(r*w);
  const rhs=div(sub(mul(a,l2),mul(b,l1)),add(mul(a,b),q(1n)));
  ok(eq(sub(cs,cr),rhs),"exact midpoint KMS identity");
  if(w===0)staticRows++;
  if(cs[0]*cr[1]!==cr[0]*cs[1])nonzero++;
  exact++;
}
ok(nonzero>1000&&staticRows>1000,"too many trivial fixtures");
function integrate(xmax,h,fn){
  const n=2*Math.ceil(xmax/(2*h)),d=xmax/n;let v=fn(0)+fn(xmax);
  for(let j=1;j<n;j++)v+=(j%2?4:2)*fn(j*d);
  return v*d/3;
}
let kernels=0, tails=0, maxError=0;
for(const angle of [0,0.11,-0.11,0.37,-0.37,0.47,-0.47,0.495,-0.495]){
  const c=Math.cos(Math.PI*angle),s=Math.sin(Math.PI*angle);
  for(const xi of [-12,-3,-1,-0.1,0,0.1,1,3,12]){
    const numerical=integrate(36,1/1024,x=>{
      const r=c*Math.cosh(x),i=s*Math.sinh(x),phi=2*xi*x/Math.PI;
      return (r*Math.cos(phi)+i*Math.sin(phi))/(Math.PI*(r*r+i*i));
    });
    const expected=Math.exp(2*angle*xi)/(2*Math.cosh(xi));
    maxError=Math.max(maxError,Math.abs(numerical-expected));
    ok(Math.abs(numerical-expected)<2e-8,"complex Fourier normalization/orientation");
    kernels++;
  }
  for(const m of [0,1,2,3,4]) {
    const moment=integrate(36,1/1024,x=>x**m/(Math.PI*Math.hypot(Math.sinh(x),c)));
    const upper=m===0?(Math.asinh(1/c)+2*Math.exp(-1)/(1-Math.exp(-2)))/Math.PI:
      (1/m+2*Array.from({length:m+1},(_,j)=>Array.from({length:m},(_,i)=>i+1).slice(j).reduce((v,t)=>v*t,1)).reduce((x,y)=>x+y,0)*Math.exp(-1)/(1-Math.exp(-2)))/Math.PI;
    ok(moment<=upper+2e-8,"uniform KMS moment envelope");
    tails++;
  }
}

function circle(e,B,events,slot,prepend){
  const out=[];
  for(const [t,F] of events){const d=(t-slot+B)%B;if(d!==0)out.push([d,F]);}
  out.sort((u,v)=>u[0]-v[0]);
  let cursor=0;const word=[prepend];
  for(const [d,F] of out){word.push(diag(e,d-cursor),F);cursor=d;}
  word.push(diag(e,B-cursor));
  return tr(...word);
}
let words=0,zeroWords=0;
for(const e of [[0,0],[0,3],[2,11]])
for(let S=5;S<=8;S++)
for(let seed=0;seed<30;seed++)
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  const B=2*S,w=e[i]-e[j],W=from(2,(k,l)=>(k===i&&l===j)?1n:0n);
  const events=[];
  for(let t=1;t<B;t++)if(t!==S&&(t+seed)%3!==0)
    events.push([t,from(2,(k,l)=>BigInt(((k+2)*(l+3)+seed*t+3*k*t+l*seed)%11-5))]);
  const exact=sub(circle(e,B,events,0,W),circle(e,B,events,S,W));
  let sum=q(0n);
  for(const [t,F] of events){
    const u=t<S?t:t-S, sign=t<S?1n:-1n;
    const m=div(mul(q(sign),p2(u*w)),add(p2(S*w),q(1n)));
    sum=add(sum,mul(m,circle(e,B,events,t,wedge(W,F))));
  }
  ok(eq(exact,sum),"thermal arbitrary-word identity");
  words++;if(w===0)zeroWords++;
}
console.log(JSON.stringify({exact,staticRows,nonzero,words,zeroWords,kernels,tails,maxError}));
