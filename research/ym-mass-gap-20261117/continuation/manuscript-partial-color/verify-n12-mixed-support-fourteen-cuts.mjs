{
const pairs=a=>a.flatMap((i,k)=>a.slice(k+1).map(j=>[i,j]));
const triples=a=>a.flatMap((i,k)=>pairs(a.slice(k+1)).map(([j,l])=>[i,j,l]));
const all=[0,1,2,3,4,5], slots=pairs(all), find=(i,j)=>slots.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
const cuts=[...slots,...triples(all).filter(row=>row[0]===0)];
const n=12,K=3,D=1105;
const B=64, akeys=[1,B,B*B,0,0,0];
const diagrams=[];
function gen(i,stack,exps,levels){
 if(i===6){if(!stack.length)diagrams.push([exps,levels]);return;}
 for(let r=0;r<=Math.min(n,stack.length);r++){
  const L=stack.length-r;
  if(L+n-r>(5-i)*n)continue;
  const e=[...exps], ss=stack.slice(0,L);
  for(const j of stack.slice(L))e[find(i,j)]++;
  for(let j=0;j<n-r;j++)ss.push(i);
  gen(i+1,ss,e,[...levels,ss.length]);
 }
}
gen(0,[],slots.map(()=>0),[]);
if(diagrams.length!==D)throw Error('ambient basis');

function choose(a,k){return k===0?[[]]:a.flatMap((x,i)=>choose(a.slice(i+1),k-1).map(y=>[x,...y]));}
function cols(list){
 const map=new Map;
 for(const a of list){const ord=[...a,...all.filter(x=>!a.includes(x))];for(const [e,l] of diagrams)if(l[a.length-1]<=K){
 const v=slots.map(()=>0);for(let i=0;i<slots.length;i++)v[find(ord[slots[i][0]],ord[slots[i][1]])]=e[i];
 map.set(v.join(),v);
 }} return [...map.values()];
}
const P=cols(slots), W=cols(cuts.slice(15));
function run(prime,seed){
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>7)%prime;};
 const size=690;
 const point=Array.from({length:size},()=>all.slice(0,4).map(()=>rand()));
 const evaluate=es=>es.map(e=>Uint16Array.from(point,t=>{
  let out=1;
  for(let k=0;k<15;k++){const [a,b]=slots[k];if(b===5||!e[k])continue;
   let f=(b===4?0:t[b])-t[a];if(f<0)f+=prime;
   for(let j=0;j<e[k];j++)out=out*f%prime;
  }return out;
 }));
 const inv=[0,1];for(let i=2;i<prime;i++)inv[i]=prime-(Math.floor(prime/i)*inv[prime%i])%prime;
 function pivot(evs,existing=[]){
  const B=existing.slice();let rank=B.filter(Boolean).length;
  for(const src of evs){const v=src.slice();for(let i=0;i<size;i++){const x=v[i];if(!x)continue;
   const b=B[i];if(!b){const z=inv[x];for(let j=i;j<size;j++)v[j]=v[j]*z%prime;B[i]=v;rank++;break;}
   for(let j=i;j<size;j++){const delta=(v[j]-x*b[j])%prime;v[j]=delta<0?delta+prime:delta;}
  }}return {rank,B};
 }
 const WP=pivot(evaluate(W));
 const pc=evaluate(P), pd=pivot(pc);
 const fp=pivot(pc,WP.B);
 console.log({prime,pairColumns:P.length,tripleColumns:W.length,pd:pd.rank,wd:WP.rank,fp:fp.rank});
 const tests=[[[0,1],[2,3]],[[0,1],[0,2]],[[0,1],[0,2],[1,2]],[[0,1],[0,2],[0,3],[0,4]],[[0,1],[0,2],[0,3],[0,4],[0,5]],pairs([0,1,2,3]),slots.filter(([a,b])=>(a<3)!==(b<3)),slots.filter(([a,b])=>b<5),slots.slice(0,14)];
 const small=tests.map(es=>{const evs=evaluate(cols(es)),r=pivot(evs).rank,s=pivot(evs,WP.B).rank;return [es.length,r,s,r+WP.rank-s];});
 console.log({prime,small});
 return {prime,pairColumns:P.length,tripleColumns:W.length,pd:pd.rank,wd:WP.rank,fp:fp.rank,small};
}
const r1=run(1009,824491),r2=run(1013,83769);
for(const r of [r1,r2])if(r.pd!==540||r.wd!==100||r.fp!==635||JSON.stringify(r.small.at(-1))!==JSON.stringify([14,512,611,1]))throw Error("rank certificate");

}
{

const range=n=>Array.from({length:n},(_,i)=>i), labels=range(6);
const perms=a=>a.length?a.flatMap(x=>perms(a.filter(i=>i!==x)).map(t=>[x,...t])):[[]];
const p6=perms(labels);
const sign=p=>p.reduce((u,x,i)=>u*p.slice(i+1).reduce((v,y)=>v*(x>y?-1:1),1),1);
const choose=(a,k)=>k===0?[[]]:a.flatMap((x,i)=>choose(a.slice(i+1),k-1).map(y=>[x,...y]));
const pairs=choose(labels,2), triples=choose(labels,3).filter(a=>a[0]===0);
const comp=a=>labels.filter(x=>!a.includes(x));
const key=a=>[...a].sort((x,y)=>x-y).join();
const match=choose(pairs,3).filter(x=>new Set(x.flat()).size===6);
const n=12,q=1,K=2;
function cycles(g,X){
 let rest=new Set(X),t=[];
 while(rest.size){let i=rest.values().next().value,l=0;while(rest.delete(i)){l++;i=g[i];}t.push(l);}
 return t.sort((a,b)=>a-b);
}
function highest(g,X,k){
 const h=(X.length*n-k)/2;
 let a=[1];
 for(const d of cycles(g,X)){let b=Array(h+1).fill(0); a.forEach((v,i)=>{for(let j=0;j<=n&&i+j*d<=h;j++)b[i+j*d]+=v});a=b;}
 return (a[h]||0)-(a[h-1]||0);
}
function character(c,lam){
 let words=new Map([["0,0,0,0,0,0",1]]);
 for(const l of c){const nw=new Map;for(const [k,v] of words)for(const i of labels){let a=k.split(",").map(Number);a[i]+=l;const b=a.join();nw.set(b,(nw.get(b)||0)+v);}words=nw;}
 return p6.reduce((s,p)=>{const a=labels.map(i=>(lam[i]||0)+p[i]-i);return s+sign(p)*(a.some(v=>v<0)?0:(words.get(a.join())||0));},0);
}
const chA=new Map, chB=new Map;
const result={pa:0,pb:0,fa:0,fb:0,dimP:0,dimF:0};
const js=[...range(3).flatMap(x=>range(3).flatMap(y=>range(3).map(z=>[x,y,z])))].filter(t=>t.filter(x=>x<=1).length>=2 && 2*Math.max(...t)<=t.reduce((a,b)=>a+b,0));
for(const g of p6){
 const c=cycles(g,labels),v=c.join();
 if(!chA.has(v)){chA.set(v,character(c,[2,2,2]));chB.set(v,character(c,[2,1,1,1,1]));}
 const a=chA.get(v),b=chB.get(v);
 if(b!==sign(g)*(g.filter((x,i)=>i===x).length-1))throw Error("standard check");
 let P=0,W=0,M=0; const H=highest(g,labels,0);
 for(const X of pairs){if(key(X.map(i=>g[i]))===key(X))for(const k of [0,K])P+=highest(g,X,k)*highest(g,comp(X),k);}
 for(const X of triples){const Y=comp(X),image=key(X.map(i=>g[i]));if(image===key(X)){for(const k of [0,K])W+=highest(g,X,k)*highest(g,Y,k);}else if(image===key(Y)){const g2=g.map(i=>g[i]);for(const k of [0,K])W+=highest(g2,X,k);}}
 for(const m of match){
  const p=m.map(x=>m.findIndex(y=>key(x.map(i=>g[i]))===key(y)));
  if(p.includes(-1))continue;
  const orientation=m.map(([x,y])=>g[x]>g[y]);
  for(const j of js) if(j.every((x,i)=>x===j[p[i]])){
   const active=j.filter((x,i)=>x<=q&&p[i]===i).length;
   M+=(active-1)*Math.pow(sign(p),j.reduce((a,b)=>a+b))*Math.pow(-1,j.reduce((a,x,i)=>a+(orientation[i]?n-x:0),0));
  }
 }
 const vp=H-P+M,vf=vp-W;
 if(g.every((x,i)=>x===i)){result.dimP=vp;result.dimF=vf;}
 result.pa+=vp*a;result.pb+=vp*b;result.fa+=vf*a;result.fb+=vf*b;
}
for(const k of ["pa","pb","fa","fb"]){if(result[k]%720)throw Error(k); result[k]/=720;}
if(result.fb!==-1||result.pb!==1)throw Error('character check'); console.log(result);

}
{

const require=x=>{if(!x)throw Error("assert");};
let checks=0,last;
for(let n=4;n<=80;n+=2){
 const dp=Array.from({length:5},()=>Array(4*n+1).fill(0));dp[0][0]=1;
 for(let i=0;i<=n;i++)for(let k=4;k>0;k--)for(let z=4*n;z>=i;z--)dp[k][z]+=dp[k-1][z-i];
 let a=dp[4][2*n-1],b=dp[4][2*n-2];
 require(a===b);
 let left=0,right=0;
 for(let x=0;x<=n;x++)for(let y=0;y<=n;y++){
  if(2*n-7-2*x-3*y>=0&&(2*n-7-2*x-3*y)%4===0)left++;
  if(n-5-2*x-3*y>=0)right++;
 }
 require(left===right);
 if(n===12){require(a===41);last={weight0:dp[4][24],weight2:a,weight4:b};}
 checks++;
}
const slots=Array.from({length:6},(_,i)=>Array.from({length:5-i},(_,j)=>[i,i+1+j])).flat();
const weights=slots.map(e=>Array.from({length:6},(_,i)=>e.includes(i)?2:-1));
let distinct=0;
for(let i=0;i<weights.length;i++)for(let j=i+1;j<weights.length;j++){
 require(weights[i].some((x,k)=>x*weights[j][0]!==weights[j][k]*weights[i][0]));distinct++;
}
console.log({checks,last,distinct});

}
