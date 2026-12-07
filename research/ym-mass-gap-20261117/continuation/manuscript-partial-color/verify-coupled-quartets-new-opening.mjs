function feasible(n,o){let b=0;for(let i=0;i<6;i++){if(b<n-o[i])return false;b+=2*o[i]-n;}return b===0}
function pair(n,o,k){const T=n-Math.floor(k/2);for(let i=0;i<5;i++)for(let j=i+1;j<6;j++){if(o[i]<T||n-o[j]<T)continue;let p=0,ok=true;for(let v=0;v<j;v++){if(v>i&&p-(n-o[v])<T)ok=false;p+=2*o[v]-n;}if(ok)return true;}return false}
const masks=[];for(let a=1;a<5;a++)for(let b=a+1;b<6;b++)masks.push(1+(1<<a)+(1<<b));
function triples(n,o,K,mask){
 let states=new Map([[0,0]]),size=0;
 for(let i=0;i<6;i++){
  const next=new Map(),d=n-o[i],t=(mask>>i)&1;
  for(const [a,c] of states){const own=t?a:size-a,other=size-own;
   for(let l=Math.max(0,d-other);l<=Math.min(d,own);l++){
    const cost=c+d-l;if(cost>K)continue;
    const key=a+(t?o[i]-l:-(d-l));
    if(cost<(next.get(key)??Infinity))next.set(key,cost);
   }
  }
  states=next;size+=o[i]-d;if(!states.size)return false;
 }
 return states.has(0);
}
function direct(n){let r=0,d=0;const K=n>>2;
 for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)for(let c=0;c<=n;c++){
  const v=2*n-a-b-c;if(v<0||v>n)continue;
  const o=[n,a,v,b,c,0];if(!feasible(n,o))continue;d++;
  if(pair(n,o,K)||masks.some(m=>triples(n,o,K,m)))r++;
 }
 return [r,d]
}
;
const n=4,K=1,N=5;
const seq=Array.from({length:6},(_,i)=>i);const pairCuts=[];for(let i=0;i<5;i++)for(let j=i+1;j<6;j++)pairCuts.push([i,j]);const cuts=[...pairCuts,...masks.map(m=>seq.filter(i=>(m>>i)&1))];
const enc=a=>a.reduce((s,x)=>s*N+x,0),dec=x=>{const a=[];for(let i=0;i<6;i++){a.unshift(x%N);x=Math.floor(x/N);}return a;};
const P=(i)=>N**(5-i);
function col(edges){
 let q=new Map([[0,1]]);
 for(const [i,j] of edges){const r=new Map();for(const [k,v] of q){r.set(k+P(i),(r.get(k+P(i))??0)+v);r.set(k+P(j),(r.get(k+P(j))??0)-v);}q=new Map([...r].filter(x=>x[1]));}
 return q;
}
const cols=[];
for(const cut of cuts){const order=[...cut,...seq.filter(i=>!cut.includes(i))];
 function dfs(k,st,ed){if(k===6){if(!st.length){const edges=ed.map(x=>[...x].sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);cols.push({cut,edges,e:edges.map(x=>x.join('')).join(' '),q:col(edges),o:enc(seq.map(i=>edges.filter(e=>e[0]===i).length))});}return;}
 const i=order[k];for(let a=0;a<=Math.min(n,st.length);a++){const l=st.length+n-2*a;if(k+1===cut.length&&l>K)continue;
  dfs(k+1,[...st.slice(0,st.length-a),...Array(n-a).fill(i)],[...ed,...st.slice(st.length-a).map(j=>[j,i])]);}}
 dfs(0,[],[]);
}
const D=o=>pair(n,dec(o),K)||masks.some(m=>triples(n,dec(o),K,m));
function sub(A,B,s=1){const q=new Map(A);for(const [k,v] of B){const u=(q.get(k)??0)-s*v;if(u)q.set(k,u);else q.delete(k);}return q;}

const top=q=>Math.max(...q.keys());
const a=cols.find(x=>x.e==="02 02 02 02 13 15 15 15 34 34 34 45");
const b=cols.find(x=>x.e==="03 05 05 05 12 12 12 12 34 34 34 45");
const q=sub(a.q,b.q), o=dec(top(q));
if(a.o!==b.o||q.get(top(q))!==4||o.join(",")!=="4,3,1,3,1,0"||D(top(q))) throw Error("chosen pair witness");
const histories=[],edges=pairCuts;
function fiber(v,open,dem,g){
 if(v===6){if(open.every(x=>!x))histories.push(g);return;}
 function alloc(i,d,x,es){
  if(i===v){if(d===0)fiber(v+1,x,dem,es);return;}
  for(let k=0;k<=Math.min(d,x[i]);k++){const y=x.slice();y[i]-=k;
   alloc(i+1,d-k,y,k?[...es,[i,v,k]]:es);}
 }
 alloc(0,dem[v],open,g);
}
fiber(0,o,o.map(x=>n-x),[]);
const min=cuts.map(c=>Math.min(...histories.map(g=>g.reduce((s,[i,j,k])=>s+(c.includes(i)!==c.includes(j)?k:0),0))));
if(min.some(x=>x<=K))throw Error("exact bracket graph refutes witness");
const prime=65521,mod=x=>((x%prime)+prime)%prime;
function inv(x){let y=1,p=prime-2;for(;p;p>>=1,x=x*x%prime)if(p&1)y=y*x%prime;return y;}
const piv=new Map();
for(const v of cols){const r=new Map([...v.q].map(([a,b])=>[a,mod(b)]));while(r.size){const k=top(r),z=r.get(k);if(!z)throw Error("untrimmed");if(!piv.has(k)){const p=inv(z);piv.set(k,new Map([...r].map(([a,b])=>[a,p*b%prime])));break;}for(const [i,x] of piv.get(k)){const y=mod((r.get(i)??0)-z*x);if(y)r.set(i,y);else r.delete(i);}}}
const ranks=new Map([[4,55],[8,335],[12,635],[16,1835],[20,2375]]);const table=[];
for(const [n,r] of ranks){const [d,a]=direct(n);if(d>r)throw Error("inconsistent ranks");table.push([n,a,d,r,r-d]);}
if(piv.size!==55||[...piv.keys()].filter(k=>!D(k)).length!==25)throw Error("missing n=4 pivots");
console.log({cols:cols.length,fiber:histories.length,min,pivots:piv.size,table});
