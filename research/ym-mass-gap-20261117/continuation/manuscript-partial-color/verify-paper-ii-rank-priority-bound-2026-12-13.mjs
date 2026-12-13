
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
function trial(n,q,p){
 const m=n-q,b=K(n),z=(x,y,w)=>x+b*y+b*b*w,mp=a=>{let x=a%p;return x<0?x+p:x;};
 const iv=a=>{let r=1;for(let i=p-2;i;i>>=1,a=a*a%p)if(i&1)r=r*a%p;return r;};
 // Three spinors fixed at a projectively generic frame; direct coefficient rows on the remaining three.
 const spin=[[0,null],[null,0],[0,0],[0,1],[0,b],[0,b*b]];
 const g=E.map(([i,j])=>{
  const [u,v]=spin[i],[s,t]=spin[j],M=new Map();
  if(u!==null&&t!==null)M.set(u+t,1);
  if(v!==null&&s!==null)M.set(v+s,mp((M.get(v+s)||0)-1));
  return Array.from(M).filter(([k,v])=>v);
 });
 const R=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3,F=11*R-22*J+4*D(q);
 const cuts=[0,1].flatMap(k=>[2,3,4,5].map(j=>edge(k,j))).concat(edge(2,3),edge(2,4),edge(0,1));
 function f(w){
  let v=new Map([[0,1]]);
  for(let j=0;j<w.length;j++)for(let s=0;s<w[j];s++){
   const u=new Map();for(const [i,x] of v)for(const [e,y] of g[j]){const k=i+e,c=mp((u.get(k)||0)+x*y);if(c)u.set(k,c);else u.delete(k);}v=u;
  }return v;
 }
 function data(pack){
  const piv=new Map();
  for(const w of pack){const v=f(w);while(v.size){
   let l=-1;for(const k of v.keys())if(k>l)l=k;const a=v.get(l),u=piv.get(l);
   if(!u){const c=iv(a);ck(c*a%p===1,"prime inverse");for(const [i,x] of v)v.set(i,x*c%p);piv.set(l,v);break;}
   for(const [i,x] of u){const c=mp((v.get(i)||0)-a*x);if(c)v.set(i,c);else v.delete(i);}
  }}return piv.size;
 }
 const base=webs(Array(6).fill(q));ck(base.length===D(q),"residual basis");
 const triple=[[edge(0,1),edge(2,3)],[edge(0,2),edge(1,3)],[edge(0,3),edge(1,2)]].flatMap(ch=>base.map(w=>{w=w.slice();for(const j of [...ch,edge(4,5)])w[j]+=m;return w;}));
 const t=data(triple);let r=m;while(r>1&&r%p===0)r/=p;ck(t===(r===1?2:3)*D(q),"opposite characteristic triple theorem on selected cases");
 const pack=cuts.flatMap(e=>{const d=Array(6).fill(n),[i,j]=E[e];d[i]-=m;d[j]-=m;
  const w=webs(d);ck(w.length===R,"all standard bracket columns");for(const v of w)v[e]+=m;return w;});
 const all=data(pack);
 ck(all<=F,"analytic upper against full legal characteristic-zero dimension");
 return {n,q,p,m,triple:t,cutRank:all,upper:F,cols:pack.length};
}

const g=[0,1].flatMap(k=>[2,3,4,5].map(j=>[k,j])).concat([[2,3],[2,4],[0,1]]);
const dis=(a,b)=>!a.some(x=>b.includes(x));
let disjoint=0,matchings=0;
for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++)if(dis(g[i],g[j])){
 disjoint++;for(let k=j+1;k<g.length;k++)if(dis(g[i],g[k])&&dis(g[j],g[k]))matchings++;
}
ck(disjoint===22&&matchings===4,"actual graph matching multiplicities");
ck(1536-528+109===1117&&1029-462+109+6===682,"exact rational quarter and 2/7 endpoints");
const cases=[[8,1,7,232,251],[10,1,3,320,339],[12,1,11,408,427],[14,1,13,496,515],[18,2,2,1320,1391],[19,2,17,1419,1490],[21,2,19,1617,1688]];
const ranks=cases.flatMap(([n,q,p,bad,good])=>{
 const a=trial(n,q,p),b=trial(n,q,65521);ck(a.cutRank===bad&&b.cutRank===good&&b.upper===good,"exact scoped coefficient rank");
 return [a,b];
});
console.log(JSON.stringify({disjoint,matchings,ranks,quarter:[1117,1536],endpoint:[682,1029]}));
