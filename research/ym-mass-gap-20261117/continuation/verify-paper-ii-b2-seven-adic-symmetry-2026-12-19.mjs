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
function projected(which,ch){
 const result=[];
 if(which===1){
  for(const [u,v] of pairs)tops(ds.map((x,i)=>i===u||i===v?q:x),top=>{
   const d=ds.map((x,i)=>i===u||i===v?q:x),a=new Int32Array(369);
   inject(a,1,1,u,v,poly(top,d),ch);result.push(a);
  });
 }else{
  for(let i=0;i<pairs.length;i++)for(let j=i+1;j<pairs.length;j++){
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
const answer=[];
for(const x of [1,-1])for(const y of [1,-1]){
 const ch=[1,x,y,x*y];
 const r1=levels(7,3,()=>projected(1,ch)), r2=levels(7,3,()=>projected(2,ch));
 const s1=levels(101,1,()=>projected(1,ch)),s2=levels(101,1,()=>projected(2,ch));
 const rv1=levels(7,3,()=>projected(1,ch),true),rv2=levels(7,3,()=>projected(2,ch),true);
 if(JSON.stringify(rv1.dims)!==JSON.stringify(r1.dims)||JSON.stringify(rv2.dims)!==JSON.stringify(r2.dims))throw Error("reversed");
 answer.push({x,y,d1:r1.dims,d2:r2.dims,prime101:[s1.rank,s2.rank]});
}
const sums=k=>answer.reduce((a,o)=>a.map((v,i)=>v+o[k][i]),Array(answer[0][k].length).fill(0));
if(JSON.stringify([sums('d1'),sums('d2'),sums('prime101')])!==JSON.stringify([[232,17,2],[107,5,0],[251,112]]))throw Error('consistency sum');
const pinned = [[[61,2,0],[25,1,0],[63,26]],[[54,4,0],[26,2,0],[58,28]],[[60,4,1],[29,1,0],[65,30]],[[57,7,1],[27,1,0],[65,28]]];
if(JSON.stringify(answer.map(({d1,d2,prime101})=>[d1,d2,prime101]))!==JSON.stringify(pinned))throw Error("symmetry certificate");
console.log(JSON.stringify(answer));
