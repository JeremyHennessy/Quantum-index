
const range=n=>Array.from({length:n},(_,i)=>i), labels=range(6);
const perms=a=>a.length?a.flatMap(x=>perms(a.filter(i=>i!==x)).map(t=>[x,...t])):[[]];
const p6=perms(labels);
const sign=p=>p.reduce((u,x,i)=>u*p.slice(i+1).reduce((v,y)=>v*(x>y?-1:1),1),1);
const choose=(a,k)=>k===0?[[]]:a.flatMap((x,i)=>choose(a.slice(i+1),k-1).map(y=>[x,...y]));
const pairs=choose(labels,2), triples=choose(labels,3).filter(a=>a[0]===0);
const comp=a=>labels.filter(x=>!a.includes(x));
const key=a=>[...a].sort((x,y)=>x-y).join();
const match=choose(pairs,3).filter(x=>new Set(x.flat()).size===6);
const n=8,q=1,K=2;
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
console.log(result);
