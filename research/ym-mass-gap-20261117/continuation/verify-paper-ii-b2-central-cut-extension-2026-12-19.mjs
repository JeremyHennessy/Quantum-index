let modulus=2401; const m=7,q=1,n=8,ds=Array(6).fill(n),pow=ds.map((_,i)=>9**i),I=[0,1,2,3,4,5], pairs=[[0,1],[2,3],[2,4],...I.slice(2).flatMap(i=>[[0,i],[1,i]])];
const mod=x=>(x%modulus+modulus)%modulus;
const choose=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a};
function tops(ds,cb){const top=[];function f(i,s,prevB){if(i===6){if(s===ds.reduce((a,b)=>a+b,0)/2)cb(top.slice());return;}for(let k=0;k<=ds[i];k++){const nowB=prevB+ds[i]-k;if(nowB>s)continue;top.push(k);f(i+1,s+k,nowB);top.pop();}}f(0,0,0);}
function poly(top,ds){
 const X=I.flatMap(i=>Array(top[i]).fill(i)),Y=I.flatMap(i=>Array(ds[i]-top[i]).fill(i)),mult=new Map();
 for(let j=0;j<X.length;j++){const k=6*X[j]+Y[j];mult.set(k,(mult.get(k)||0)+1);}
 let a=new Map([[0,1]]);
 for(const [k,b] of mult){const u=pow[Math.floor(k/6)],v=pow[k%6],A=new Map();
 for(let l=0;l<=b;l++){const c=mod(choose(b,l)*(l%2?-1:1));if(!c)continue;const off=u*(b-l)+v*l;
 for(const [key,x] of a){const j=key+off,w=mod((A.get(j)||0)+c*x);if(w)A.set(j,w);else A.delete(j);}}
 a=A;}
 return a;
}

const leading=top=>top.reduce((a,b,i)=>a+b*pow[i],0);
const keys=[];tops(ds,t=>keys.push(leading(t)));keys.sort((a,b)=>a-b);
const selected=new Map(keys.map((k,i)=>[k,i]));
if(keys.length!==369||selected.size!==369)throw Error("Target leading basis");
let targetShape=0;
tops(ds,t=>{const k=leading(t),b=poly(t,ds); if(b.get(k)!==1||Array.from(b.keys()).some(x=>x<k))throw Error("Target leading triangular");
 targetShape++;});
function matrix(){
 const columns=[];
 for(const [u,v] of pairs){
  const d=ds.map((x,i)=>i===u||i===v?x-m:x);
  tops(d,top=>{
   const base=poly(top,d), a=new Int32Array(keys.length);
   for(let j=0;j<=m;j++){
    const c=mod(choose(m,j)*(j%2?-1:1));
    if(!c)continue;
    const h=(m-j)*pow[u]+j*pow[v];
    for(const [k,w] of base){const i=selected.get(k+h); if(i!==undefined)a[i]=mod(a[i]+w*c);}
   }
   columns.push(a);
  });
 }
 if(columns.length!==363)throw Error("Source count");
 return columns;
}
function inverse(a,m){let b=m,x=1,y=0;while(b){const q=Math.floor(a/b);[a,b]=[b,a-q*b];[x,y]=[y,x-q*y];}if(a!==1)throw Error("nonunit");return (x%m+m)%m;}
function levels(prime,precision,which=matrix,reverse=false){
 modulus=prime**precision;
 const A=which(), rows=Array.from({length:A[0].length},(_,i)=>i);
 if(reverse){A.reverse();rows.reverse();}
 const dims=[];let pivot=0;
 for(let stage=0;stage<precision;stage++){
  const first=pivot;
  for(;;){
   let j=-1, i=-1;
   search:for(let c=pivot;c<A.length;c++){for(let r=pivot;r<rows.length;r++)if(A[c][rows[r]]%prime){j=c;i=r;break search;}}
   if(j<0)break;
   [A[j],A[pivot]]=[A[pivot],A[j]];[rows[i],rows[pivot]]=[rows[pivot],rows[i]];
   const pp=A[pivot], rr=rows[pivot], iv=inverse(pp[rr],modulus);
   for(let r=pivot;r<rows.length;r++)pp[rows[r]]=mod(pp[rows[r]]*iv);
   for(let c=pivot+1;c<A.length;c++){
    const col=A[c], v=col[rr];if(!v)continue;
    for(let r=pivot+1;r<rows.length;r++){const k=rows[r];col[k]=mod(col[k]-v*pp[k]);}
    col[rr]=0;
   }
   pivot++;
  }
  dims.push(pivot-first);
  for(let j=pivot;j<A.length;j++)for(let i=pivot;i<rows.length;i++){
   const r=rows[i];if(A[j][r]%prime)throw Error("residual not divisible");
   A[j][r]/=prime;
  }
  modulus/=prime;
 }
 return {prime,precision,dims,rank:pivot,rows:rows.length,columns:A.length};
}


const pe=[[0,1,2,3,4,5],[1,0,2,3,4,5],[0,1,2,4,3,5],[1,0,2,4,3,5]];
const perm=pe.map(p=>Array.from({length:9**6},(_,k)=>{let z=0;for(let i=0;i<6;i++){z+=(k%9)*pow[p[i]];k=Math.floor(k/9);}return z;}));
const slotMaps=pe.map(p=>pairs.map(([a,b])=>{
 let u=p[a],v=p[b],s=1;if(u>v){[u,v]=[v,u];s=-1;}
 const i=pairs.findIndex(([a,b])=>a===u&&b===v);if(i<0)throw Error("edge symmetry");return [i,s];
}));
const slotKeys=pairs.map(e=>{const d=ds.map((n,i)=>e.includes(i)?q:n),I=new Map(),S=[];
 tops(d,t=>S.push(leading(t))); S.sort((a,b)=>a-b);for(const k of S)I.set(k,I.size);return I;});
function inject(a,pl,sgn,u,v,p0,character,slot=-1){
 for(let l=0;l<=m;l++){
  const c=mod(sgn*choose(m,l)*(l%2?-1:1));if(!c)continue;
  const off=(m-l)*pow[u]+l*pow[v];
  for(const [w,b] of p0){const val=b*c;if(!val)continue;
   const key=w+off;
   for(let j=0;j<4;j++){
    const k=perm[j][key], [s,o]=slot<0?[-1,1]:slotMaps[j][slot];
    const r=s<0?selected.get(k):slotKeys[s].get(k);
    if(r!==undefined){const row=s<0?r:s*33+r;a[row]=mod(a[row]+val*character[j]*o);}
   }
  }
 }
}
function projected(which,ch,drop=false){
 const result=[];
 if(which===1){
  for(const [u,v] of (drop?pairs.slice(1):pairs))tops(ds.map((x,i)=>i===u||i===v?q:x),top=>{
   const d=ds.map((x,i)=>i===u||i===v?q:x),a=new Int32Array(369);
   inject(a,1,1,u,v,poly(top,d),ch);result.push(a);
  });
 }else{
  for(let i=(drop?1:0);i<pairs.length;i++)for(let j=i+1;j<pairs.length;j++){
   const e=pairs[i],f=pairs[j];if(e.some(v=>f.includes(v)))continue;
   const d=ds.map((n,i)=>(e.includes(i)||f.includes(i))?q:n);
   tops(d,t=>{
    const a=new Int32Array(363),p0=poly(t,d);
    inject(a,2,1,...f,p0,ch,i);inject(a,2,-1,...e,p0,ch,j);result.push(a);
   });
  }
 }
 return result;
}

function filtered(which,ch,drop,reverse){
 modulus=343;
 const A=projected(which,ch,drop), order=Array.from({length:A[0].length},(_,i)=>i);
 if(reverse){A.reverse();order.reverse()}
 const F=[];let t=0;
 for(let stage=0;stage<3;stage++){
  const start=t;
  for(;;){
   let j=-1,i=-1;
   find:for(let x=t;x<A.length;x++)for(let r=t;r<order.length;r++)if(A[x][order[r]]%7){j=x;i=r;break find;}
   if(j<0)break;
   [A[j],A[t]]=[A[t],A[j]];[order[i],order[t]]=[order[t],order[i]];
   const p=A[t], r0=order[t], inv=inverse(p[r0],modulus);
   for(let r=t;r<order.length;r++)p[order[r]]=mod(p[order[r]]*inv);
   for(let x=t+1;x<A.length;x++){
    const b=A[x],v=b[r0];if(!v)continue;
    for(let r=t+1;r<order.length;r++){const j=order[r];b[j]=mod(b[j]-v*p[j]);}
    b[r0]=0;
   }
   t++;
  }
  F.push(A.slice(start,t).map(b=>Array.from(b,x=>x%modulus)));
  for(let x=t;x<A.length;x++)for(let j=t;j<order.length;j++){const r=order[j];if(A[x][r]%7)throw Error("nondivisible");A[x][r]/=7;}
  modulus/=7;
 }
 return F;
}

function length49(cols,reverse=false){
 if(!cols.length)return 0;
 modulus=49;
 const A=cols.map(c=>Int32Array.from(c,x=>mod(x)));
 const order=Array.from({length:A[0].length},(_,i)=>i);
 if(reverse){A.reverse();order.reverse()}
 let t=0;
 for(;;){
  let j=-1,i=-1;
  scan:for(let c=t;c<A.length;c++)for(let r=t;r<order.length;r++)if(A[c][order[r]]%7){j=c;i=r;break scan;}
  if(j<0)break;
  [A[j],A[t]]=[A[t],A[j]];[order[i],order[t]]=[order[t],order[i]];
  const p=A[t],r0=order[t],v=inverse(p[r0],49);
  for(let r=t;r<order.length;r++)p[order[r]]=mod(p[order[r]]*v);
  for(let c=t+1;c<A.length;c++){
   const b=A[c],x=b[r0];if(!x)continue;
   for(let r=t+1;r<order.length;r++){const q=order[r];b[q]=mod(b[q]-x*p[q]);}b[r0]=0;
  }
  t++;
 }
 const units=t;
 for(let c=t;c<A.length;c++)for(let r=t;r<order.length;r++){const q=order[r];if(A[c][q]%7)throw Error("divisibility");A[c][q]/=7}
 modulus=7;
 for(;;){
  let j=-1,i=-1;
  scan:for(let c=t;c<A.length;c++)for(let r=t;r<order.length;r++)if(A[c][order[r]]){j=c;i=r;break scan;}
  if(j<0)break;
  [A[j],A[t]]=[A[t],A[j]];[order[i],order[t]]=[order[t],order[i]];
  const p=A[t],r0=order[t],v=inverse(p[r0],7);
  for(let r=t;r<order.length;r++)p[order[r]]=mod(p[order[r]]*v);
  for(let c=t+1;c<A.length;c++){
   const b=A[c],x=b[r0];if(!x)continue;
   for(let r=t+1;r<order.length;r++){const q=order[r];b[q]=mod(b[q]-x*p[q]);}b[r0]=0;
  }
  t++;
 }
 return units+t;
}

// Exact I-membership modulo 49; keep the unit residual plane explicit.
function membership49(I){
 let A=I.map(v=>Int32Array.from(v,x=>(x%49+49)%49)),stride=A[0].length;
 const piv=[],tails=[];
 function elim49(a,p){
  let v=a[p.r];if(v)for(let i=0;i<stride;i++)a[i]=(a[i]-v*p.b[i]+2401)%49;
 }
 for(const b of A){
  for(const p of piv)elim49(b,p);
  const r=b.findIndex(x=>x%7);
  if(r>=0){
   const inv=inverse(b[r],49);
   for(let i=0;i<stride;i++)b[i]=b[i]*inv%49;
   piv.push({r,b});
  }
 }
 for(const b of A){
  // Stored normalized pivots may be altered by this loop if not copied.
  // Never mutate the basis: project a fresh copy to the unit residual plane.
  const a=Int32Array.from(b);
  for(const p of piv){
   const v=a[p.r];if(v)for(let i=0;i<stride;i++)a[i]=(a[i]-v*p.b[i]+2401)%49;
  }
  if(a.some(x=>x%7))throw Error("unit plane");
  for(let i=0;i<stride;i++)a[i]/=7;
  for(const p of tails){const v=a[p.r];if(v)for(let i=0;i<stride;i++)a[i]=(a[i]-v*p.b[i]+49)%7;}
  const r=a.findIndex(x=>x!==0);
  if(r>=0){
   const inv=inverse(a[r],7);for(let i=0;i<stride;i++)a[i]=a[i]*inv%7;
   tails.push({r,b:a});
  }
 }
 function unit(v){
  const a=Int32Array.from(v,x=>(x%49+49)%49);
  for(const p of piv){
   const v=a[p.r];if(v)for(let i=0;i<stride;i++)a[i]=(a[i]-v*p.b[i]+2401)%49;
  }return a;
 }
 function inPlane(a){
  if(a.some(x=>x%7))return false;
  for(let i=0;i<stride;i++)a[i]/=7;
  for(const p of tails){const v=a[p.r];if(v)for(let i=0;i<stride;i++)a[i]=(a[i]-v*p.b[i]+49)%7;}
  return !a.some(x=>x!==0);
 }
 return {unit,inPlane,piv:piv.length,tails:tails.length};
}
function witness(f,basis,T){
 const J=basis.map(v=>f.unit(v)),a=f.unit(T),work=Int32Array.from(a, v=>(49-v)%49),c=[];
 const u=work.length;
 function visit(i){
  if(i===J.length)return f.inPlane(Int32Array.from(work))?c.slice():null;
  const col=J[i],save=Int32Array.from(work);
  for(let j=0;j<7;j++){
   c[i]=j;const y=visit(i+1);if(y)return y;
   for(let r=0;r<u;r++)work[r]=(work[r]+col[r])%49;
  }
  work.set(save);return null;
 }
 return visit(0)
}
function actual(x,y,reverse){
 const ch=[1,x,y,x*y],a=filtered(1,ch,false,reverse),b=filtered(1,ch,true,reverse);
 const I=[...a[0],...a[1].map(v=>v.map(i=>7*i))];
 const J=[...b[0],...b[1].map(v=>v.map(i=>7*i))];
 const U=[...b[0],...b[1]],T=a[2].map(v=>v.map(i=>7*i));
 const lI=length49(I,reverse),lJ=length49(J,reverse),lIJ=length49([...I,...J],reverse);
 const lIU=length49([...I,...U],reverse),lIT=length49([...I,...T],reverse),lIUT=length49([...I,...U,...T],reverse);
 if(lI!==2*a[0].length+a[1].length||lJ!==2*b[0].length+b[1].length||lIJ!==lI||lIT-lI!==T.length)throw Error("base length or inclusion");
 const d=lIU-lI,meet=lIU+lIT-lIUT-lI,ker=b[1].length-d;
 if(ker<0||meet<0||meet>T.length)throw Error("impossible");
 const ff=membership49(I);
 if(2*ff.piv+ff.tails!==lI)throw Error("membership length");
 const witnesses=T.map(t=>{if(ff.inPlane(ff.unit(t)))throw Error("zero target bottom");const w=witness(ff,b[1],t);if(!w||!w.some(Boolean))throw Error("no witness");return w;});
 return {x,y,source:b[1].length,lengths:[lI,lIU,lIT,lIUT],image:d,meet,kernel:ker,witnesses};
}
const result=[];
for(const x of [1,-1])for(const y of [1,-1]){
 let a=actual(x,y,false),b=actual(x,y,true);
 if(JSON.stringify({...a,witnesses:[]})!==JSON.stringify({...b,witnesses:[]}))throw Error("reverse");a.reversedWitnesses=b.witnesses;
 result.push(a);
}
const expected=[[[124,125,124,125],1,0,0,[],[]],[[112,115,112,115],3,0,0,[],[]],[[124,126,125,126],2,1,0,[[2,0]],[[0,1]]],[[121,125,122,125],4,1,0,[[0,5,0,0]],[[0,0,0,1]]]];
if(JSON.stringify(result.map(r=>[r.lengths,r.image,r.meet,r.kernel,r.witnesses,r.reversedWitnesses]))!==JSON.stringify(expected))throw Error("pinned extension result");
console.log(JSON.stringify(result));
