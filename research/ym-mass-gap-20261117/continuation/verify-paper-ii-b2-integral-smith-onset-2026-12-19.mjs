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

function pairMatrix(){
 const slots=pairs.map(e=>{
  const d=ds.map((n,i)=>e.includes(i)?q:n), I=new Map();
  const S=[];tops(d,t=>S.push(leading(t)));S.sort((a,b)=>a-b);
  for(const k of S)I.set(k,I.size);
  if(I.size!==33)throw Error("Pair target slot not 33");
  return I;
 });
 const result=[];
 for(let i=0;i<pairs.length;i++)for(let j=i+1;j<pairs.length;j++){
  const e=pairs[i], f=pairs[j];
  if(e.some(v=>f.includes(v)))continue;
  const ds0=ds.map((n,i)=>(e.includes(i)||f.includes(i))?q:n);
  tops(ds0,top=>{
   const a=new Int32Array(363),p0=poly(top,ds0);
   for(const [slot,[u,v],sgn] of [[i,f,1],[j,e,-1]])for(let l=0;l<=m;l++){
    const c=mod(sgn*choose(m,l)*(l%2?-1:1));if(!c)continue;
    const off=(m-l)*pow[u]+l*pow[v];
    for(const [w,b] of p0){const k=slots[slot].get(w+off);if(k!==undefined){const row=slot*33+k;a[row]=mod(a[row]+c*b);}}
   }
   result.push(a);
  });
 }
 return result;
}

const results=[levels(7,1),levels(7,2),levels(7,3),levels(7,4),levels(101,1)];
const d2=[levels(7,1,pairMatrix),levels(7,2,pairMatrix),levels(7,3,pairMatrix),levels(101,1,pairMatrix)];

const r1=levels(7,3,matrix,true),r2=levels(7,2,pairMatrix,true);
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
if(!same(results.map(r=>r.dims),[[232],[232,17],[232,17,2],[232,17,2,0],[251]])||
   !same(d2.map(r=>r.dims),[[107],[107,5],[107,5,0],[112]])||
   !same(r1.dims,[232,17,2])||!same(r2.dims,[107,5])||
   results[4].rank+d2[3].rank!==363||d2[3].columns!==132)throw Error("Smith certificate mismatch");
console.log(JSON.stringify({results,d2,reverse:[r1.dims,r2.dims],targetShape}));
