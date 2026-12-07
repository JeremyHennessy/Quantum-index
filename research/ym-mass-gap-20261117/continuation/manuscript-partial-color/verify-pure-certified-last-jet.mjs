const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
const edge=(a,b)=>E.findIndex(([i,j])=>i===Math.min(a,b)&&j===Math.max(a,b));
const ck=(x,m)=>{if(!x)throw Error(m)};
function serve(o,a,b,T){
 const n=o[0],u=o.slice(),v=o.map(z=>n-z);
 if(u[a]<T||v[b]<T)return false;
 u[a]-=T;v[b]-=T;
 let have=0;for(let i=0;i<6;i++){if(have<v[i])return false;have+=u[i]-v[i];}return have===0;
}

let graphs=0, endpoints=0, trips=0, checked=0, ncases={};
for(const n of [4,7,8,16,24,28,32])for(let a=0;a<6;a++)for(let b=a+1;b<6;b++)for(let c=b+1;c<6;c++)for(let d=c+1;d<6;d++){
 const Q=[a,b,c,d], internal=E.filter(([i,j])=>Q.includes(i)&&Q.includes(j)),outside=[0,1,2,3,4,5].filter(x=>!Q.includes(x));
 const K=Math.floor(n/4),k=Math.floor(K/2),T=n-k,g=Array(15).fill(0),rem=Array(6).fill(0);
 for(let delta=0;delta<=2*k;delta++){
  const m=n-delta,h=delta-k;
  for(const v of Q)rem[v]=delta;
  function loop(i){
   if(i<6){const [v,w]=internal[i];for(let z=0;z<=Math.min(rem[v],rem[w]);z++){g[edge(v,w)]=z;rem[v]-=z;rem[w]-=z;loop(i+1);rem[v]+=z;rem[w]+=z;}return;}
   const p=Math.max(g[edge(a,c)],g[edge(b,d)]),q=Math.max(g[edge(a,d)],g[edge(b,c)]);
   if(p<h||q<h||Math.max(g[edge(a,b)],g[edge(c,d)])<h)return;
   const half=Q.reduce((sum,v)=>sum+rem[v],0)/2;
   function ext(i,left){
    if(i<4){const v=Q[i];for(let z=0;z<=Math.min(left,rem[v]);z++){g[edge(v,outside[0])]=z;g[edge(v,outside[1])]=rem[v]-z;ext(i+1,left-z);}return;}
    if(left)return;
    g[edge(...outside)]=n-half;
    const R=p+q-2*h+1,o=Array(6).fill(0);
    E.forEach(([i],j)=>o[i]+=g[j]);o[a]+=m;o[b]+=m;
    const O=r=>o.map((x,i)=>x+(i===b?-r:i===c?r:0));
    const oR=O(R),edges=E.filter(([i,j])=>serve(oR,i,j,T));
    ck(edges.length>0,JSON.stringify({n,Q,g,R,oR}));
    endpoints++; graphs++; ncases[n]=(ncases[n]??0)+1;
    const [v,w]=edges[0];
    for(let r=0;r<R;r++){ck(serve(O(r),v,w,T),"endpoint reservation did not transport");checked++;}
    if(g[edge(...outside)]>=T){ck(serve(oR,...outside,T),"outside edge criterion");trips++;}
   }ext(0,half);
  }loop(0);
 }
}
console.log({graphs,endpoints,earlierSameEdgeChecks:checked,outsideCriterionChecks:trips,ncases});
