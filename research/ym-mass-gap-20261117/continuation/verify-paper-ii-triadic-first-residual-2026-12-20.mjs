import fs from "node:fs";
const [dualPath,payloadPath,...opts]=process.argv.slice(2);
if(!dualPath||!payloadPath)throw Error("pass scaled-dual JSON and first-residual repair JSON");
"use strict";
function matching(a){if(!a.length)return[[]];return a.slice(1).flatMap(v=>matching(a.slice(1).filter(x=>x!==v)).map(x=>[[a[0],v],...x]));}
const P=matching([0,1,2,3,4,5]),num=(x,n=81)=>(x%n+n)%n;
const sign=s=>s.flat().reduce((v,x,i,a)=>v*(a.slice(i+1).filter(y=>x>y).length%2?-1:1),1);
const masks=P.map(s=>Array.from({length:8},(_,b)=>{let flags=0,p=1;for(const [[i,j],k]of s.map((a,k)=>[a,k])){const first=(b>>k)&1;flags|=1<<(first?i:j);p*=first?1:-1}return[flags,p]}));
const G=masks.map(a=>masks.map(b=>a.reduce((t,[flag,v])=>t+v*(b.find(x=>x[0]===flag)?.[1]??0),0)));
let checks=0;function ck(v,k){if(!v)throw Error(k);checks++}
function exponents(M){
 const C=[];let n=1n;for(let j=0;j<=M;j++){C.push(num(Number(((M-j)%2?-n:n)%2187n),2187));n=n*BigInt(M-j)/BigInt(j+1);}
 const Pwith=P.map(p=>[p,sign(p)]);
 const dict=new Map(),theta=t=>{
  if(t.some(x=>x<0||x>M))return 0;
  const key=t.join(',');if(dict.has(key))return dict.get(key);
  let sum=0;for(const [p,sg] of Pwith){let c=sg;for(const [i,j] of p){if(t[i]+t[j]!==M){c=0;break}c=num(c*C[t[i]],2187);}sum=num(sum+c,2187);}
  ck(sum%27===0,"invalid p-content");const answer=sum/27;dict.set(key,answer);return answer;
 };
 return {theta,dict};
}
function evaluate(m,cert){
 const Q=m/9,E=Array.from({length:10},(_,i)=>i%2?m-Q*(i>>1):Q*(i>>1));
 const W=cert.witness.map(([k,w])=>[String(k).padStart(6,"0").split("").map(i=>E[+i]),w]);
 const {theta,dict}=exponents(m);
 const matrix=P.map(()=>P.map(()=>0));let prior=0;
 for(const [t,w] of W){
  const a=theta(t);prior=(prior+w*a)%81;
  // All matching masks have weight three. Prepare all product / output offsets once.
  const possible=[...new Set(masks.flatMap(L=>L.map(x=>x[0])))];
  const products=new Map();
  for(const δ of possible){
   const es=t.map((v,i)=>v+((δ>>i)&1));
   const derivative=num(es.reduce((v,x,i)=>num(v*(((δ>>i)&1)?x:(m+1-x))),1));
   const vals=P.map((_,i)=>{
    let value=0;for(const [ε,c]of masks[i]){
      const q=es.map((v,j)=>v-((ε>>j)&1));value=(value+c*theta(q))%81;
    }
    return value*derivative%81;
   });
   products.set(δ,vals);
  }
  for(let i=0;i<P.length;i++)for(const [flag,c]of masks[i]){
   const vals=products.get(flag);for(let j=0;j<P.length;j++)matrix[i][j]=(matrix[i][j]+w*c*vals[j])%81;
  }
 }
 ck(num(prior*3)===54,"equal target replay");
 const mat=matrix.map(row=>row.map(x=>num(x))), cmp=mat.flatMap((row,i)=>row.map((x,j)=>num(x-prior*G[i][j]))); 
 return {m,prior:num(prior),nonzeroCorrections:cmp.filter(x=>x).length,entries:mat,pfCoefficients:dict.size};
}
function smith(M,mod){
 const a=M.map(r=>r.map(x=>num(x,mod))), f=x=>{if(!x)return 99;let n=0;while(!(x%3)){n++;x/=3}return n};const pivots=[];
 for(let i=0;i<a.length;i++){
  let u=-1,v=-1,best=99;
  for(let j=i;j<a.length;j++)for(let k=i;k<a.length;k++)if(f(a[j][k])<best){u=j;v=k;best=f(a[j][k])}
  if(u<0)break;
  [a[i],a[u]]=[a[u],a[i]];for(const row of a)[row[i],row[v]]=[row[v],row[i]];
  const p=3**best;let inv=1;while(num(a[i][i]*inv/p,mod)!==1)inv++;
  for(let k=i;k<a.length;k++)a[i][k]=num(a[i][k]*inv,mod);
  for(let j=i+1;j<a.length;j++){ck(a[j][i]%p===0,"invalid residual division");const fac=a[j][i]/p;for(let k=i;k<a.length;k++)a[j][k]=num(a[j][k]-fac*a[i][k],mod);}
  for(let k=i+1;k<a.length;k++){ck(a[i][k]%p===0,"invalid residual division");const fac=a[i][k]/p;for(let j=i;j<a.length;j++)a[j][k]=num(a[j][k]-fac*a[j][i],mod);}
  pivots.push(best);
 }
 return pivots;
}

function det(m){if(!m.length)return 1n;return m[0].reduce((t,x,i)=>t+BigInt(i%2?-1:1)*BigInt(x)*det(m.slice(1).map(r=>r.filter((_,j)=>j!==i))),0n);}
const planar=[0,2,6,12,14];
ck(det(planar.map(i=>planar.map(j=>G[i][j])))===5184n,"exact planar Gram determinant");
const vec=L=>Array.from({length:64},(_,e)=>L.find(x=>x[0]===e)?.[1]??0),V=masks.map(vec), bv=planar.map(i=>V[i]);
const representations=V.map((v,k)=>{
 for(let a=0;a<243;a++){const z=Array.from({length:5},(_,i)=>(Math.floor(a/3**i)%3)-1);
  if(v.every((x,j)=>x===z.reduce((s,h,i)=>s+h*bv[i][j],0)))return z;
 }
 throw Error("no integral matching straightening for "+k);
});
function verifyCutDescent(m,cert){
 const q=m/9,E=Array.from({length:10},(_,i)=>i%2?m-q*(i>>1):q*(i>>1));
 const W=cert.witness.map(([k,w])=>[String(k).padStart(6,"0").split("").map(i=>E[+i]),w]);
 const X=Array.from({length:6},(_,i)=>32**i);
 const forms=planar.flatMap(i=>planar.map(j=>{
  const acc=new Map();
  for(const [a,w]of W)for(const [d,s]of masks[i]){
   const t=a.map((x,k)=>x+((d>>k)&1));
   const amp=t.reduce((v,x,k)=>num(v*(((d>>k)&1)?x:(m+1-x))),1);if(!amp)continue;
   for(const [e,g]of masks[j]){
    const l=t.map((x,k)=>x-((e>>k)&1));if(l.some(x=>x<0||x>m))continue;
    const key=l.reduce((z,x,k)=>z+x*X[k],0);
    acc.set(key,num((acc.get(key)||0)+w*s*g*amp));
   }
  }
  return [...acc].flatMap(([z,c])=>c?[[X.map(x=>Math.floor(z/x)%32),c]]:[]);
 }));
 const C=Array.from({length:m+1},(_,d)=>{let a=1n;return Array.from({length:d+1},(_,j)=>{let x=num(Number(((d-j)%2?-a:a)%81n));a=a*BigInt(d-j)/BigInt(j+1);return x})});
 const pow=[1,32,1024,32768],bad=[],records=[];let total=0,nonzero=0,first=null;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
  const other=X.map((_,k)=>k).filter(k=>k!==i&&k!==j);
  const grouped=forms.map(list=>{
   const by=new Map();for(const [x,w]of list){
    if(x[i]+x[j]!==m||!C[m][x[i]])continue;
    const t=other.reduce((v,k,b)=>v+x[k]*pow[b],0);
    by.set(t,num((by.get(t)||0)+C[m][x[i]]*w));
   }return [...by].filter(([,w])=>w);
  });
  for(let k=0;k<=m;k++){
   const h=m-k,cache=new Map();
   const eval4=key=>{
    if(cache.has(key))return cache.get(key);
    const [e,f,g,j]=pow.map(q=>Math.floor(key/q)%32);
    let ans=0;
    for(let a=Math.max(0,e-k,h-f,e+g-k-h);a<=Math.min(h,e,h-f+k,e+g-k);a++){
      const B=e-a,T=f-h+a,D=g-k+B;
      ans=num(ans+num(C[h][a]*C[h][D])*num(C[k][B]*C[k][T]));
    }
    cache.set(key,ans);return ans;
   };
   const all=[];for(let l=0;l<grouped.length;l++){
    const v=grouped[l].reduce((s,[key,w])=>num(s+w*eval4(key)),0);
    all.push(v); total++;if(v){nonzero++;first??={cut:[i,j],k,detector:planar[Math.floor(l/5)],residual:planar[l%5],v}}
   }
   for(let p=0;p<5;p++){const rule=planar.map((_,k)=>all[k*5+p]); if(rule.some(x=>x)){bad.push(rule);records.push({i,j,k,p:planar[p],rule})}}
  }
 }
 return {m,tested:total,nonzero,first,bad,records}
}

function mod3M27(d,eta){
 const orig=d.bad.map(x=>x.map(a=>{ck(a%27===0,"bad residue not multiple of 27");return a/27}));
 function rank(a){a=a.map(x=>x.slice());let e=0;for(let j=0;j<5;j++){
  const h=a.findIndex((row,k)=>k>=e&&row[j]);if(h<0)continue;[a[e],a[h]]=[a[h],a[e]];
  const u=a[e][j];a[e]=a[e].map(x=>num(x*u,3));for(let i=e+1;i<a.length;i++){const k=a[i][j];a[i]=a[i].map((x,l)=>num(x-k*a[e][l],3));}e++;
 }return e}
 const rankOrig=rank(orig), kept=[], list=[];
 for(let k=0;k<orig.length;k++)if(rank([...kept,orig[k]])>kept.length){kept.push(orig[k]);list.push(d.records[k]);}
 const v=planar.map(i=>num(G[i][planar[0]]*eta*3)/27);
 const inSpan=rank([...kept,v])===kept.length;
 const r={rankOrig,kept,list,target3:v,inSpan};console.log(JSON.stringify(r));return r;
}



function verifyRepairedPayload(cert,payload){
 const m=27,q=3,pow=Array.from({length:6},(_,i)=>32**i),encode=t=>t.reduce((a,x,i)=>a+x*pow[i],0), decode=k=>pow.map(p=>Math.floor(k/p)%32);
 const E=Array.from({length:10},(_,i)=>i%2?m-q*(i>>1):q*(i>>1));
 const W=cert.witness.map(([k,w])=>[String(k).padStart(6,"0").split("").map(i=>E[+i]),w]), select=payload.length?payload[0][1]?.length??1:0;
 const raw=planar.slice(0,select).map(p=>{
  const a=new Map();for(const [u,w]of W)for(const [δ,c]of masks[p]){
   const t=u.map((x,i)=>x+((δ>>i)&1)),n=encode(t),d=t.reduce((v,x,i)=>num(v*(((δ>>i)&1)?x:(m+1-x))),1);
   a.set(n,num((a.get(n)||0)+w*c*d));
  }
  return a;
 });
 for(const [key,value]of payload){const w=Array.isArray(value)?value:[value];ck(w.length===select,"bad payload width");for(let i=0;i<select;i++){ck(Number.isInteger(w[i])&&w[i]>=0&&w[i]<3,"noncorrect mod3 weight");raw[i].set(key,num((raw[i].get(key)||0)+27*w[i]));}}
 const data=raw.map(A=>planar.map(p=>{
  const shifted=new Map();
  for(const [key,v]of A){if(!v)continue;const a=decode(key);
   for(const [bits,s]of masks[p]){const x=a.map((n,i)=>n-((bits>>i)&1));if(x.some(n=>n<0||n>m))continue;
    const q=encode(x);shifted.set(q,num((shifted.get(q)||0)+v*s))}
  }
  return [...shifted].filter(([,v])=>v).map(([k,w])=>[decode(k),w]);
 }));
 const polyParts=Array.from({length:m+1},(_,k)=>{const h=m-k,pow=[1,32,1024,32768];let a=new Map([[0,1]]);
  for(const [u,v,n]of [[0,1,h],[2,3,h],[0,2,k],[1,3,k]])for(let z=0;z<n;z++){
   const b=new Map();for(const [p,c]of a){if(!c)continue;const g=p+pow[u],j=p+pow[v];b.set(g,num((b.get(g)||0)+c));b.set(j,num((b.get(j)||0)-c));}a=b;
  }return a;
 });
 const C=[];let n=1n;for(let j=0;j<=m;j++){C.push(num(Number(((m-j)%2?-n:n)%81n)));n=n*BigInt(m-j)/BigInt(j+1);}
 let tested=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
  const other=pow.map((_,k)=>k).filter(k=>k!==i&&k!==j);
  const row=data.flat().map(list=>{
   const a=new Map();for(const [t,w]of list){
    if(t[i]+t[j]!==m)continue;
    const k=other.reduce((s,x,l)=>s+t[x]*32**l,0);
    a.set(k,num((a.get(k)||0)+w*C[t[i]]));
   }return [...a].filter(([,x])=>x);
  });
  for(const [q,col]of polyParts.entries())for(const [k,l]of row.entries()){
    const val=l.reduce((s,[idx,w])=>num(s+w*(col.get(idx)||0)),0);ck(val===0,"repaired nonzero on actual column "+[i,j,q,k,val]);tested++;
  }
 }
 const {theta}=exponents(m), targets=data.map(L=>L.map(col=>col.reduce((s,[t,w])=>num(s+w*theta(t)),0)));
 const slots=select===5?smith(targets,81):null;
 console.log(JSON.stringify({independentExpandedChecks:tested,payloadRows:payload.length,targets,slots,checks}));
 return {tested,targets,slots,checks};
}

function witnessChecks(cert) {
 const m=27,q=3,E=Array.from({length:10},(_,i)=>i%2?m-q*(i>>1):q*(i>>1));
 const W=cert.witness.map(([k,w])=>[String(k).padStart(6,"0").split("").map(i=>E[+i]),w]),lan=[0,2,6,12,14];
 const samples=[[2,3,19,12,[0,54,0,54,0]],[2,3,22,12,[0,0,54,54,0]],[2,4,10,6,[54,27,54,27,54]],[2,4,13,6,[0,0,27,27,54]]];
 const C=[];let n=1n;for(let j=0;j<=m;j++){C.push(num(Number(((m-j)%2?-n:n)%81n)));n=n*BigInt(m-j)/BigInt(j+1)}
 const vars=[1,64,4096,262144],out=[];
 for(const [i,j,k,R,expected]of samples){
 const others=Array.from({length:6},(_,v)=>v).filter(x=>x!==i&&x!==j), h=m-k;let map=new Map([[0,1]]);
 for(const [a,b,d] of [[0,1,h],[2,3,h],[0,2,k],[1,3,k]])for(let s=0;s<d;s++){
  let next=new Map();for(const [x,w]of map){if(!w)continue;const u=x+vars[a],v=x+vars[b];next.set(u,num((next.get(u)||0)+w));next.set(v,num((next.get(v)||0)-w))}
  map=next;
 }
 const values=lan.map(p=>{
 let sum=0;for(const [a,w]of W)for(const [d,s]of masks[p]){
  const t=a.map((x,i)=>x+((d>>i)&1)), amp=t.reduce((v,x,i)=>num(v*(((d>>i)&1)?x:(m+1-x))),1);
  if(!amp)continue;
  for(const [e,z]of masks[R]){
   const u=t.map((x,i)=>x-((e>>i)&1));
   if(u.some(t=>t<0||t>27)||u[i]+u[j]!==m)continue;
   const k0=others.reduce((v,a,i)=>v+u[a]*vars[i],0);sum=num(sum+w*s*z*amp*C[u[i]]*(map.get(k0)||0));
  }
 }return sum;
 });
 ck(String(values)===String(expected),"explicit polynomial check differs");out.push(values);
 }
 return out;
}
function repairAll(cert){
 const pp=[1,3,9,27,81],pack=r=>r.reduce((v,x,i)=>v+pp[i]*x,0), digs=x=>pp.map(p=>Math.floor(x/p)%3);
 const neg=Array.from({length:243},(_,x)=>pack(digs(x).map(a=>num(-a,3)))), minus=[null,new Uint8Array(243*243),new Uint8Array(243*243)];for(let x=0;x<243;x++)for(let y=0;y<243;y++){const a=digs(x),b=digs(y);for(let p=1;p<=2;p++)minus[p][243*x+y]=pack(a.map((v,i)=>num(v-p*b[i],3)));}
 const which=0,expanded=true;
 const m=27,q=3,E=Array.from({length:10},(_,i)=>i%2?m-q*(i>>1):q*(i>>1));
 const W=cert.witness.map(([k,w])=>[String(k).padStart(6,"0").split("").map(i=>E[+i]),w]);
 const powers=Array.from({length:6},(_,i)=>32**i), encode=t=>powers.reduce((a,b,i)=>a+b*t[i],0), decode=k=>powers.map(p=>Math.floor(k/p)%32);
 const all=[...new Set(masks.flatMap(L=>L.map(x=>x[0])))];
 const base=verifyCutDescent(27,cert), map=new Map(base.records.map(r=>[[r.i,r.j,r.k,r.p].join(),pack(r.rule.map(a=>a/27))]));
 console.log(JSON.stringify({baseLeak:base.nonzero,rhs:base.records.filter(r=>r.rule[which]).length}));
 const pool=new Set();
 for(const [t]of W)for(const e of (expanded?all:masks[planar[which]].map(x=>x[0]))){
  const a=t.map((x,i)=>x+((e>>i)&1));
  if(a.some(x=>x>=27)&&a.some(x=>x<=1))pool.add(encode(a));
 }
 const array=[...pool].sort((a,b)=>a-b),idx=new Map(array.map((k,i)=>[k,i]));const varCount=array.length;
 const C=Array.from({length:28},(_,d)=>{let a=1n;return Array.from({length:d+1},(_,j)=>{let n=num(Number(((d-j)%2?-a:a)%3n),3);a=a*BigInt(d-j)/BigInt(j+1);return n})});
 const pivots=new Map(), mem=Array.from({length:28},()=>new Map());
 let equations=0,failed=null,done=0,cost=0;
 function coef4(k,t){
   if(t.some(x=>x<0||x>m)||t.reduce((s,x)=>s+x,0)!==54)return 0;
   const key=t.reduce((s,x,b)=>s+x*32**b,0), ca=mem[k];if(ca.has(key))return ca.get(key);
   const [e,f,g,v]=t,h=m-k;let a=0;
   for(let i=Math.max(0,e-k,h-f,e+g-k-h);i<=Math.min(h,e,h-f+k,e+g-k);i++){
     const b=e-i,c=f-h+i,d=g-k+b;a=(a+C[h][i]*C[h][d]*C[k][b]*C[k][c])%3;
   }
   ca.set(key,a);return a;
 }
 const cache=[];
 outer:for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
  const rel=Array.from({length:6},(_,p)=>p).filter(p=>p!==i&&p!==j);
  const list=array.map((key,id)=>[decode(key),id]).filter(([a])=>(a[i]<=1&&a[j]>=27)||(a[i]>=27&&a[j]<=1));
  for(let k=0;k<=27;k++)for(const p of planar){
   const coef=new Map();
   for(const [t,id]of list){let c=0;for(const [e,s]of masks[p]){
      const u=t[i]-((e>>i)&1),v=t[j]-((e>>j)&1);if(u<0||v<0||u+v!==m||!C[m][u])continue;
      c+=s*C[m][u]*coef4(k,rel.map(l=>t[l]-((e>>l)&1)));
   }c=num(c,3);if(c)coef.set(id,c);
   }
   let rhs=neg[map.get([i,j,k,p].join())||0];
   cache.push({coef:new Map(coef),rhs,id:[i,j,k,p]});equations++;
   while(coef.size){
     let pivot=varCount;for(const l of coef.keys())pivot=Math.min(l,pivot);
     const f=coef.get(pivot);if(!pivots.has(pivot)){
       for(const [l,x]of coef)coef.set(l,x*f%3);
       pivots.set(pivot,{coef,rhs:f===1?rhs:neg[rhs]});rhs=0;break;
     }
     const t=pivots.get(pivot);for(const [l,x]of t.coef){
       const c=num((coef.get(l)||0)-f*x,3);if(c)coef.set(l,c);else coef.delete(l);cost++;
     }
     rhs=minus[f][243*rhs+t.rhs];
   }
   if(rhs){failed=[i,j,k,p,rhs];break outer}
  }
  done++;
 }
 let solution=null;
 if(!failed){
  const sol=new Uint8Array(varCount);for(const p of [...pivots.keys()].sort((x,y)=>y-x)){const r=pivots.get(p);let u=r.rhs;for(const[l,x]of r.coef)if(l!==p)u=minus[x][243*u+sol[l]];sol[p]=u;}
  for(const {coef,rhs,id} of cache)ck([...coef].reduce((s,[l,x])=>minus[3-x][243*s+sol[l]],0)===rhs,"incorrect solved equation "+id);
  solution=array.flatMap((k,i)=>sol[i]?[[k,digs(sol[i])]]:[]);
 }
 const res={which,varCount,pivots:pivots.size,equations,done,cost,failed,solution};console.log(JSON.stringify({...res,solution:solution?.length}));return res;
}
function repairOnTargets(rep,cert){
 const m=27,{theta}=exponents(m),r=evaluate(m,cert),plain=planar.map(i=>planar.map(j=>r.entries[i][j]));
 const decode=k=>Array.from({length:6},(_,i)=>Math.floor(k/32**i)%32);
 const corrections=plain.map(()=>plain.map(()=>0));
 for(const [key,w]of rep.solution){
  const x=decode(key);
  for(let j=0;j<5;j++){
   let s=0;for(const [bits,c]of masks[planar[j]])s+=c*theta(x.map((a,i)=>a-((bits>>i)&1)));
   for(let i=0;i<5;i++)corrections[i][j]=num(corrections[i][j]+w[i]*s,3);
  }
 }
 const fixed=plain.map((r,i)=>r.map((v,j)=>num(v+27*corrections[i][j])));
 ck(String(fixed.map(r=>r.map(x=>num(3*x))))===String(plain.map(r=>r.map(x=>num(3*x)))),"changed original triple");
 const mod=smith(fixed,81);console.log(JSON.stringify({m,plain,corrections,fixed,mod,checks}));return{plain,corrections,fixed,mod,checks};
}
function main(dual,payload,reconstruct){
 const gram=smith(G,81);ck(String(gram)==="0,1,1,1,1","gram invariant factors");
 for(const m of [81,243,729]){
  const a=evaluate(m,dual.at(-1).cert),s=smith(a.entries,81);ck(a.nonzeroCorrections===0&&String(s)==="2,3,3,3,3","high-scale detector");
  ck(a.entries.every((r,i)=>num(3*r[i])!==0),"missed triple");
  console.log(JSON.stringify({m,grams:s,eta:a.prior,coefficientChecks:a.pfCoefficients}));
 }
 const low=verifyCutDescent(27,dual[1].cert), orig=evaluate(27,dual[1].cert);
 const obstruction=mod3M27(low,orig.prior), sep=witnessChecks(dual[1].cert);
 ck(low.tested===10500&&low.nonzero===217&&obstruction.rankOrig===4&&obstruction.inSpan&&sep.length===4,"m=27 obstruction");
 ck(payload.rows.length===931&&payload.m===27&&String(payload.detectors)===String(planar),"payload identity");
 const repaired=verifyRepairedPayload(dual[1].cert,payload.rows);
 ck(repaired.tested===10500&&String(repaired.slots)==="2,3,3,3,3","m=27 repaired image");
 ck(repaired.targets.every((row,i)=>num(3*row[i])!==0),"failed nonzero triple");
 ck(repaired.targets.every((row,i)=>row.every((x,j)=>x===orig.entries[planar[i]][planar[j]])),"unexpected term on target");
 if(reconstruct){
   const recovered=repairAll(dual[1].cert);
   ck(!recovered.failed&&JSON.stringify(recovered.solution)===JSON.stringify(payload.rows),"deterministic sparse correction not reproduced");
   const x=repairOnTargets(recovered,dual[1].cert);ck(String(x.mod)==="2,3,3,3,3","synthesis target");
 }
 console.log(JSON.stringify({complete:true,exactAssertions:checks,m27SourceColumns:2100,independentFullProductChecks:repaired.tested,sparseCorrectionRows:payload.rows.length}));
 return {checks,repaired,obstruction};
}

main(JSON.parse(fs.readFileSync(dualPath,"utf8")),JSON.parse(fs.readFileSync(payloadPath,"utf8")),opts.includes("--reconstruct"));
