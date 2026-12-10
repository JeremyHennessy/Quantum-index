// Independent exact Racah factorial sum, hypergeometric and scaling checks.
let exact=0,numeric=0;function ck(x,m,w="exact"){if(w==="exact")exact++;else numeric++;if(!x)throw Error(m)}
const gcd=(a,b)=>b?gcd(b,a%b):a>=0n?a:-a;
const q=(a,b=1n)=>{if(b<0n){a=-a;b=-b}const g=gcd(a,b);return {a:a/g,b:b/g}};
const add=(x,y)=>q(x.a*y.b+y.a*x.b,x.b*y.b),mul=(x,y)=>q(x.a*y.a,x.b*y.b);
const fact=[1n];for(let i=1;i<=200;i++)fact.push(fact.at(-1)*BigInt(i));
const sg=i=>i%2?-1n:1n;
function standard(n,i,j){
 let val=q(0n);
 for(let z=n+Math.max(i,j);z<=Math.min(n+i+j,2*n);z++){
  const den=fact[z-n-i]**2n*fact[z-n-j]**2n*fact[2*n-z]*fact[n+i+j-z]**2n;
  val=add(val,q(sg(z)*fact[z+1],den));
 }
 return mul(val,q(fact[n-i]*fact[i]**2n*fact[n-j]*fact[j]**2n,fact[n+i+1]*fact[n+j+1]));
}
function hy(n,i,j){
 let s=q(1n),t=q(1n);
 for(let k=0;k<Math.min(i,j);k++){
 const a=BigInt(i*(i+1)-k*(k+1)),b=BigInt(j*(j+1)-k*(k+1)),den=BigInt(n-k)*BigInt(n+2+k)*BigInt((k+1)*(k+1));
 t=mul(t,q(-a*b,den));s=add(s,t);
 }
 return mul(s,q(sg(n+i+j),BigInt(n+1)));
}
const exactTable=[];
for(let n=1;n<=26;n++)for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
 const a=standard(n,i,j),b=hy(n,i,j);
 ck(a.a===b.a&&a.b===b.b,"two exact independent 6j routes");
}
function R(n,i,j){
 let s=1,t=1;
 for(let k=0;k<Math.min(i,j);k++){
  t*=-((i-k)*(i+k+1))*((j-k)*(j+k+1))/((n-k)*(n+2+k)*(k+1)**2);s+=t;
 }
 return s;
}
function J(z){
 let s=1,t=1;
 for(let k=1;k<=90;k++){t*=-z/(k*k);s+=t;if(Math.abs(t)<1e-18)break;}
 return s;
}
function jacobiNorm(a){
 const m=a.length;
 let v=Array.from({length:m},(_,i)=>1+Math.sin(i)*0.21);
 function mul(a,v){return a.map(r=>r.reduce((s,x,j)=>s+x*v[j],0))}
 function L(v){return Math.hypot(...v)}
 for(let i=0;i<85;i++){v=mul(a,mul(a,v));const u=L(v);v=v.map(x=>x/u);}
 return L(mul(a,v));
}
const out=[];
for(const n of [511,2047,8191,32767,131071]){
 const d=n+1,h=1/Math.sqrt(d);
 for(const c of [.25,.5,.9,1.2,1.55]){
  const qn=Math.floor(c/h)-1, len=qn+1,C=len*h;
  let err=0;
  const a=Array.from({length:len},(_,i)=>Array.from({length:len},(_,j)=>{
   const x=(i+.5)*h,y=(j+.5)*h, r=R(n,i,j),f=J((x*y)**2);
   err=Math.max(err,Math.abs(r-f));return h*2*Math.sqrt(x*y)*r;
  }));
  ck(err*n<100,"uniform factorial-vs-Bessel rates (illustrative)","numeric");
  const s=jacobiNorm(a);
  ck(s<1+1e-10&&s<=C*C+1e-8,"two known norm constraints","numeric");
  if(c<=.5)ck(Math.abs(s/(C*C)-(1-C**4/4))<C**8/4+0.05/d,"small-window correction","numeric");
  out.push({n,c,scaledWidth:C,norm:s,err});
 }
}
console.log(JSON.stringify({exact,numeric,examples:out.filter(a=>a.n===131071)}));

let incidence=0;
function ckInc(x,m){++incidence;if(!x)throw Error(m)}
const pairs=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)pairs.push([i,j]);
function allMatch(S){if(!S.length)return [[]];return S.slice(1).flatMap(i=>allMatch(S.filter(x=>x!==S[0]&&x!==i)).map(x=>[[S[0],i],...x]));}
const mt=allMatch([0,1,2,3,4,5]);
const triples=[];for(let i=1;i<6;i++)for(let j=i+1;j<6;j++)triples.push(new Set([0,i,j]));
const cross=(t,[i,j])=>t.has(i)!==t.has(j);
for(const t of triples){ckInc(pairs.filter(e=>cross(t,e)).length===9,"triple pair degree");ckInc(mt.filter(m=>m.every(e=>cross(t,e))).length===6,"triple matching degree");for(const m of mt)ckInc([1,3].includes(m.filter(e=>cross(t,e)).length),"parity of crossing");}
for(const m of mt)ckInc(triples.filter(t=>m.every(e=>cross(t,e))).length===4,"matching triple degree");
for(const e of pairs)ckInc(triples.filter(t=>cross(t,e)).length===6,"pair triple degree");
ckInc(Math.max((56*20+24*9+8*6)/20,(24*20+8*9+6*6)/9,(12*20+9*9+9*6)/6)===346/5,"rational spectral upper");
console.log(JSON.stringify({incidence}));
