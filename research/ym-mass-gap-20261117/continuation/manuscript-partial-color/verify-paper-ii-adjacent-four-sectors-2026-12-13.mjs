
const ck=(v,msg)=>{if(!v)throw Error(msg);};
const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);const edge=(i,j)=>E.findIndex(([a,b])=>a===i&&b===j);
function webs(deg){
 const out=[];
 function go(i,stack,w){
  if(i===6){if(stack.length===0)out.push(w);return;}
  for(let k=0;k<=Math.min(deg[i],stack.length);k++){
   const p=stack.slice(),v=w.slice();for(let j=0;j<k;j++)v[edge(p.pop(),i)]++;
   for(let j=k;j<deg[i];j++)p.push(i);
   if(p.length<=deg.slice(i+1).reduce((a,b)=>a+b,0))go(i+1,p,v);
  }
 }go(0,[],new Uint8Array(15));return out;
}
const D=n=>((n+1)**3+n+1)/2,K=n=>3*n+1;

const amb=n=>D(n), eps=n=>1-(n&1), powm=n=>(n&1)?-1:1;
const C=n=>Math.floor((n+1)**2/4), L=q=>Math.floor(q/2)+1, U=q=>Math.ceil(q/2);
const R=(n,q)=>(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=q=>(q+1)**2+q*(q+1)*(2*q+1)/3;
const F=(n,q)=>11*R(n,q)-22*J(q)+4*D(q);
const a=n=>C(n)+eps(n), ambB=n=>eps(n)?n+1:(n+1)/2;
function closed(n,q){
 return [amb(n)-F(n,q),
 a(n)-2*(C(q)+eps(n)*eps(q))+powm(n-q)*(7*C(q)+2*eps(q)-(n+1)*(q+1)),
 a(n)-5*(C(q)+eps(n)*eps(q))+2*powm(n)*eps(q),
 ambB(n)-2*(q+1)-eps(n-q)*L(q)-eps(n)*U(q)];
}
const perm=[[0,1,2,3,4,5],[1,0,2,3,4,5],[0,1,2,4,3,5],[1,0,2,4,3,5]];
const chars=[[1,1,1,1],[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1]];
const cuts=[0,1].flatMap(k=>[2,3,4,5].map(j=>edge(k,j))).concat(edge(2,3),edge(2,4),edge(0,1)).sort((a,b)=>a-b);
const dis=(a,b)=>!E[a].some(x=>E[b].includes(x));
const M=[[],[],[],[]];M[0].push([]);for(const e of cuts)M[1].push([e]);
for(const e of cuts)for(const f of cuts)if(e<f&&dis(e,f)){
 M[2].push([e,f]);for(const h of cuts)if(f<h&&dis(e,h)&&dis(f,h))M[3].push([e,f,h]);
}
ck(M.map(l=>l.length).join()==="1,11,22,4","matching counts");
const swap=(g,e)=>{const [a,b]=E[e].map(x=>g[x]);return [edge(Math.min(a,b),Math.max(a,b)),a>b?-1:1];};
const fixed=(g,w,m)=>{
 const ee=w.map(e=>swap(g,e));if(ee.map(x=>x[0]).sort((a,b)=>a-b).join()!==w.join())return 0;
 let s=ee.reduce((v,[_,r])=>v*powm(r===-1?m:0),1);
 ee.forEach(([e],i)=>{for(let j=0;j<i;j++)if(ee[j][0]>e)s=-s;});return s;
};
const counts=perm.map(g=>M.map(v=>v.filter(w=>fixed(g,w,0)).length));
ck(JSON.stringify(counts)===JSON.stringify([[1,11,22,4],[1,3,2,0],[1,5,2,0],[1,1,2,0]]),"fixed signed-slot counts");
function traceWeights(g,deg){
 const seen=new Set();let v=new Map([[0,1]]);
 for(let i=0;i<6;i++)if(!seen.has(i)){
  let j=i,s=0;do{ck(deg[i]===deg[j],"label is constant around cycles");seen.add(j);s++;j=g[j];}while(j!==i);
  const out=new Map();for(let t=-deg[i];t<=deg[i];t+=2)for(const [k,a] of v){const w=k+s*t;out.set(w,(out.get(w)||0)+a);}
  v=out;
 }return (v.get(0)||0)-(v.get(2)||0);
}
function byChain(n,q){
 return perm.map(g=>M.reduce((sum,pack,j)=>sum+powm(j)*pack.reduce((s,w)=>{
  const a=fixed(g,w,n-q);if(!a)return s;
  const d=Array(6).fill(n);for(const e of w)for(const i of E[e])d[i]=q;
  return s+a*traceWeights(g,d);
 },0),0));
}
let exactCharacterFixtures=0;
for(let n=13;n<=40;n++)for(let q=1;8*q+5<=n;q++){
 const x=closed(n,q),y=byChain(n,q);
 ck(x.join()===y.join(),"independent exact six-weight trace "+[n,q,x,y]);
 ck(chars.every(g=>{const s=x.reduce((t,v,i)=>t+v*g[i],0);return s>=0&&s%4===0;}),"nonnegative integral characters");exactCharacterFixtures++;
}
function sectorRanks(n,q,p){
 const m=n-q,b=K(n),mp=a=>{let x=a%p;return x<0?x+p:x;};
 const iv=a=>{let r=1;for(let i=p-2;i;i>>=1,a=a*a%p)if(i&1)r=r*a%p;return r;};
 const spin=[[0,null],[null,0],[0,0],[0,1],[0,b],[0,b*b]];
 const bp=E.map(([i,j])=>{
  const [u,v]=spin[i],[s,t]=spin[j],M=new Map();
  if(u!==null&&t!==null)M.set(u+t,1);
  if(v!==null&&s!==null)M.set(v+s,mp((M.get(v+s)||0)-1));
  return Array.from(M).filter(([k,v])=>v);
 });
 const acts=perm.map(g=>E.map((_,i)=>swap(g,i)));
 function evaluate(w){
  let v=new Map([[0,1]]);
  for(let j=0;j<w.length;j++)for(let s=0;s<w[j];s++){
   const u=new Map();for(const [i,x] of v)for(const [e,y] of bp[j]){const k=i+e,c=mp((u.get(k)||0)+x*y);if(c)u.set(k,c);else u.delete(k);}v=u;
  }return v;
 }
 function orbit(w){
  return acts.map(act=>{
   const z=new Uint8Array(15);let sign=1;
   act.forEach(([e,r],j)=>{z[e]=w[j];if(r<0&&(w[j]&1))sign=-sign;});
   return [evaluate(z),sign];
  });
 }
 const cols=cuts.flatMap(e=>{const d=Array(6).fill(n);for(const i of E[e])d[i]=q;
  const w=webs(d);ck(w.length===R(n,q),"integral residual standard basis");for(const v of w)v[e]+=m;return w;});
 const pi=chars.map(()=>new Map()),seenOrbits=new Set();
 for(const w of cols){
  const key=acts.map(act=>{const k=new Uint8Array(15);act.forEach(([e],i)=>{k[e]=w[i];});return k.join(',');}).sort()[0];
  if(seenOrbits.has(key))continue;seenOrbits.add(key);
  const o=orbit(w);
  chars.forEach((chi,k)=>{
   const v=new Map(),P=pi[k];
   o.forEach(([f,s],i)=>{for(const [j,a] of f){const x=mp((v.get(j)||0)+s*chi[i]*a);if(x)v.set(j,x);else v.delete(j);}});
   while(v.size){
    let l=-1;for(const e of v.keys())if(e>l)l=e;const a=v.get(l), h=P.get(l);
    if(!h){const s=iv(a);ck(a*s%p===1,"field inverse");for(const [k,v0] of v)v.set(k,s*v0%p);P.set(l,v);break;}
    for(const [k,x] of h){const c=mp((v.get(k)||0)-a*x);if(c)v.set(k,c);else v.delete(k);}
   }
  });
 }
 const d=closed(n,q),g=[amb(n),a(n),a(n),ambB(n)];
 const wanted=chars.map(s=>s.reduce((t,v,i)=>t+v*(g[i]-d[i]),0)/4), got=pi.map(s=>s.size);
 ck(got.join()===wanted.join(),"exact literal projected cut-span ranks "+[n,q,got,wanted]);
 ck(got.reduce((a,b)=>a+b,0)===F(n,q),"sum exhausts analytic characteristic-zero aggregate");
 return {n,q,cols:cols.length,cutRank:got,survivor:chars.map(s=>s.reduce((t,v,i)=>t+v*d[i],0)/4)};
}

let debitWeights=0,debitColumns=0,orderChecks=0;
for(let q=1;q<=100;q++)for(let rho=0;rho<=7;rho++){
 const n=8*q+rho,h=Math.max(0,5-rho),m=n-q;
 if(n<7*q+6)continue;
 let first=0,diag=0;
 for(let w=n-3*q-2;w<=5*q+2;w++){
  let size=0,di=0;
  for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
   const r=w-i-j;if(r>=q+1&&r<=n-q-1){size++;if(i===j)di++;}
  }
  ck(size===(q+1)**2&&di===q+1,"actual unhandled center-swap monomial incidence");
  first+=size;diag+=di;debitWeights++;debitColumns+=size;
 }
 ck(first===h*(q+1)**2&&diag===h*(q+1),"weighted trace of reflection in actual residue");
 if(q>=64){
  const c=closed(n,q),dims=chars.map(s=>s.reduce((t,v,i)=>t+v*c[i],0)/4);
  const ordering=(m&1)?[0,1,2,3]:[0,2,1,3];
  for(let j=0;j<3;j++)ck(dims[ordering[j]]-dims[ordering[j+1]]>h*(q+1)*(q+2)/2,"strict math margin beyond largest allowed correction");
  orderChecks++;
 }
}

console.log(JSON.stringify({phase:"exact traces and debit",counts,exactCharacterFixtures,debitWeights,debitColumns,orderChecks}));
const sectorFixtures=[[13,1]].map(([n,q])=>sectorRanks(n,q,65521));
console.log(JSON.stringify({counts,exactCharacterFixtures,debitWeights,debitColumns,orderChecks,sectorFixtures}));
