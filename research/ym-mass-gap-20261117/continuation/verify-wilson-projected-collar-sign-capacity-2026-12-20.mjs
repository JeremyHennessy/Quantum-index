"use strict";
let checks=0;const ck=(ok,a="assertion")=>{if(!ok)throw Error(a);checks++};
const L=5,N=L**4,h=[1,L,L**2,L**3],x=(n,i)=>Math.floor(n/h[i])%L,up=(n,i)=>n+h[i]*(x(n,i)===L-1?1-L:1);
const P=[],C=[], index=new Map(), star=Array.from({length:4*N},()=>[]);
for(let n=0;n<N;n++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 const e=[4*n+i,4*n+j,4*up(n,i)+j,4*up(n,j)+i],id=P.length;P.push({n,i,j,e});index.set([n,i,j].join(),id);
 for(const q of e)star[q].push(id);
}
const adj=P.map(()=>new Set()),incident=P.map(()=>[]),p=(n,i,j)=>index.get([n,i,j].join());
for(let n=0;n<N;n++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++){
 const c=[p(n,i,j),p(up(n,k),i,j),p(n,i,k),p(up(n,j),i,k),p(n,j,k),p(up(n,i),j,k)];
 for(const a of c){incident[a].push(C.length);for(const b of c)if(a!==b)adj[a].add(b)}C.push(c);
}
const inLink=e=>x(e>>2,0)<=3&&x(up(e>>2,e%4),0)<=3;
const shared=P.map(({e})=>e.every(inLink));
const observed=P.map(({n,i})=>x(n,0)===2&&i!==0);
const outside=P.map((v,i)=>!shared[i]&&v.i!==0);
const safe=P.map((q,j)=>shared[j]&&incident[j].every(c=>C[c].every(k=>shared[k])));
const poly=(a,k)=>1+((Math.imul(a+1,1234337)+31*k)>>>7)%127;
let goodStars=0,exchanges=0,unsafe=0;
for(let e=0;e<star.length;e++){
 const rel=star[e];if(!rel.some(k=>observed[k]))continue;
 const ok=rel.every(k=>safe[k]);if(!ok){unsafe++;continue}
 goodStars++;
 ck(rel.every(i=>shared[i]||!outside[i]),"a switched face touches source");
 ck(rel.every(i=>rel.every(j=>i===j||adj[i].has(j)||rel.some(k=>adj[i].has(k)&&adj[k].has(j)))),"relative star not connected");
 const active=new Set(rel);
 for(const c of C)ck(c.filter(j=>active.has(j)).length%2===0,"cut star is not closed");
 // The exterior source is deliberately a function of actual signed plaquettes, not only Q.
 for(let seed=0;seed<2;seed++){
  let A=0,B=0,F1=0,F2=0,G1=0,G2=0,E1=0,E2=0;
  for(let k=0;k<P.length;k++){
   const s=(poly(k,seed)%2)?1:-1, t=active.has(k)?-s:shared[k]?s:((k%3)?s:-s);
   const a=poly(k,seed),b=shared[k]?a:poly(k+55,seed+2);
   const u=active.has(k)?-s:s,v=active.has(k)?-t:t;
   A+=a*s+b*t;B+=a*u+b*v;
   if(observed[k]){E1+=s;E2+=t;G1+=u;G2+=v}
   if(outside[k]){F1+=a*(s+u);F2+=b*(t+v);ck(s===u&&t===v)}
  }
  ck(A===B&&E1===G2&&E2===G1);exchanges++;
 }
}
// Adversarial near-boundary link star; it must not be used as an interior certificate.
for(let e=0;e<star.length;e++)if(star[e].some(k=>shared[k]&&!safe[k])&&star[e].some(k=>!shared[k]))unsafe++;
ck(goodStars>0&&exchanges>0&&unsafe>0);
let wCases=0,wNonzero=0,maxLeakNum=0;
for(let a=0;a<5;a++)for(let b=0;b<5;b++)for(let c=0;c<5;c++)for(let d=0;d<5;d++){
 const dt=[a,b,c,d],m=dt.map(k=>BigInt(2*k-6)), sum=m.reduce((a,b)=>a+b,0n), centered=m.map(x=>4n*x-sum); // m_F−m0 = centered/48
 const states=dt.flatMap((k,i)=>[[i,1,0,3],[i,-1,0,5],[i,1,1,k],[i,-1,1,4-k]].map(([d,f,b,w])=>({d,f:BigInt(f),bad:b,w:BigInt(w)})));
 let cross=0n,good=0n,failedWeight=0n,weighted=0n;
 const joint=Array.from({length:4},()=>[0n,0n]),marg=[0n,0n];
 for(const u of states){const j=Number((u.f+1n)/2n);joint[u.d][j]+=u.w;marg[j]+=u.w;}
 let tv=0n;for(const j of joint)for(let c=0;c<2;c++){const d=4n*j[c]-marg[c];tv+=d<0n?-d:d}
 for(const u of states)for(const v of states){
  const w=u.w*v.w,fd=u.f-v.f,jd=centered[u.d]-centered[v.d],val=w*fd*jd;
  cross+=val;
  if(u.bad||v.bad){failedWeight+=w;weighted+=w*fd**2n;}
  else good+=val;
 }
 const v=centered.reduce((s,x)=>s+x*x,0n);
 ck(good===0n,"no exact signed cancellation on safe mixed record");
 ck(cross===24n*v,"conditional covariance identity");
 // Var(m_F−m0) = v/(4·48²), and (1/2) E[(F1−F2)²_bad] = weighted/(2·48²).
 ck(v<=2n*weighted,"source-weighted failed event too small");
 // TV = tv/(8·48), event probability = failedWeight/(48²).
 ck(tv*6n<=failedWeight,"total conditional dependence bound failed");
 wCases++;if(v)wNonzero++;maxLeakNum=Math.max(maxLeakNum,Number(tv));
}
ck(wNonzero>0);
console.log(JSON.stringify({checks,L,goodStars,exchanges,unsafe,mixedProbabilityCases:wCases,nonzeroConditionalVariance:wNonzero,maxTVNumeratorOver384:maxLeakNum}));
