// Additive exact finite certificate for actual invariant Koszul strands with a packed sparse rank engine.
// Usage: node verify-paper-ii-powered-strand-onset-2026-12-14.mjs 1 10007
// For the genuinely independent nesting/order path add 'reverse' and choose 65521.
// Optional fifth argument is lowest q; sixth is one exact omitted n,delta,eps fixture.
function run(p,reverse=false,rational=false){
const B=64;
const ns=["X","Y","a","b","c","d"], E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]], code=(i,j)=>i*6+j;
function chk(b,m){if(!b)throw Error(m)}
const mod=x=>rational?x:((x%p)+p)%p;function pow(x,n){let v=1;while(n){if(n&1)v=v*x%p;x=x*x%p;n>>=1}return v}
function add(m,k,v){v=mod((m.get(k)||0)+v);if(v)m.set(k,v);else m.delete(k)}
function mul(a,b){let m=new Map;for(const [i,c] of a)for(const [j,d] of b)add(m,i+j,c*d);return m}
function bin(n,k){let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n+1-j)/BigInt(j);return x}
const choose=(n,k)=>Number(rational?bin(n,k):bin(n,k)%BigInt(p));
function strong(m,n){const q=n-m, cols=[];for(let j=0;j<=q;j++){const col=new Map;for(let k=q+1;k<m;k++)col.set(k,choose(m,k-j));cols.push(col)}return rank(cols)}
const shift=(i)=>B**(i-2);
function evaluate(counts){
 let out=new Map([[0,1]]);
 for(const [id,k] of counts){
 const i=Math.floor(id/6),j=id%6;
 if(i===0&&j>=2)out=mul(out,new Map([[k*shift(j),1]]));
 if(i===1&&j>=2&&k%2)out=new Map([...out].map(([e,v])=>[e,mod(-v)]));
 if(i>=2){const poly=new Map;for(let a=0;a<=k;a++)poly.set(a*shift(i)+(k-a)*shift(j),mod((a%2?-1:1)*choose(k,a)));out=mul(out,poly);}
 }
 return out;
}
function* basis(D,i=0,opens=[],e=[]){
 if(i===D.length){if(!opens.length)yield e;return}
 const a=D[i];if(a<0)return;let remaining=D.slice(i+1).reduce((x,y)=>x+y,0);
 for(let b=0;b<=Math.min(a,opens.length);b++){
  let h=opens.length+a-2*b;if(h>remaining)continue;
  let left=opens.slice(), links=e.slice();
  for(let j=0;j<b;j++)links.push(code(left.pop(),i));
  for(let j=b;j<a;j++)left.push(i);
  yield* basis(D,i+1,left,links);
 }
}
function cg(D){if(D.some(x=>x<0))return 0;let w=new Map([[0,1]]);for(const d of D){let n=new Map;for(const [x,y] of w)for(let z=Math.abs(x-d);z<=x+d;z+=2)n.set(z,(n.get(z)||0)+y);w=n;}return w.get(0)||0;}
function rankQ(cols){
 let piv=new Map;
 const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
 for(const m of cols){
  const c=new Map([...m].filter(x=>x[1]).map(([k,x])=>[k,BigInt(x)]));
  while(c.size){
   let k=-1;for(const x of c.keys())if(x>k)k=x;
   if(!piv.has(k)){piv.set(k,c);break;}
   const h=piv.get(k),a=h.get(k),b=c.get(k);
   for(const [i,x] of c)c.set(i,a*x);
   for(const [i,x] of h){const z=(c.get(i)||0n)-b*x;if(z)c.set(i,z);else c.delete(i);}
   let g=0n;for(const x of c.values()){g=gcd(g,x);if(g===1n)break;}
   if(g>1n)for(const [i,x] of c)c.set(i,x/g);
  }
 }
 return piv.size;
}
function rankSmall(cols){if(rational)return rankQ(cols);let pivot=new Map;for(const raw of cols){const c=new Map([...raw].filter(x=>x[1]));while(c.size){let k=-1;for(const x of c.keys())if(x>k)k=x;if(!pivot.has(k)){const v=pow(c.get(k),p-2);for(const [j,w] of c)c.set(j,w*v%p);pivot.set(k,c);break;}const v=c.get(k);for(const [j,w] of pivot.get(k))add(c,j,-v*w);}}return pivot.size;}
function rank(cols){
 if(rational)return rankQ(cols);
 if(cols.length<100)return rankSmall(cols);
 if(!cols.length)return 0;
 // B=64, and all literal chart polynomials here have one fixed total leaf degree.
 // Therefore dropping the lowest leaf digit retains a one-to-one row key per mask.
 const maskSet=new Set,degCheck=new Map;
 let seen=0;
 for(const c of cols)for(const [key] of c){
  const M=Math.floor(key/16777216),l=key-M*16777216;
  if(!maskSet.has(M))maskSet.add(M);
  const deg=(l&63)+((l>>>6)&63)+((l>>>12)&63)+(l>>>18);
  if(!degCheck.has(M))degCheck.set(M,deg);
  if(degCheck.get(M)!==deg)throw Error("row compression would identify unlike degrees");
  seen++;
 }
 const masks=[...maskSet].sort((a,b)=>a-b),ord=new Map(masks.map((x,i)=>[x,i]));
 const span=masks.length*262144, acc=new Uint16Array(span),flags=new Uint32Array(span>>>5),piv=new Map,invs=new Uint16Array(p);
 invs[1]=1;for(let i=2;i<p;i++)invs[i]=(p-Math.imul(Math.floor(p/i),invs[p%i])%p+p)%p;
 const encode=key=>{const M=Math.floor(key/16777216);return ord.get(M)*262144+((key-M*16777216)>>>6);};
 for(const raw of cols){
  let hi=-1;
  for(const [key,v] of raw){
   const k=encode(key),j=k>>>5;
   if(acc[k])throw Error("within-column chart collision");
   if(v){acc[k]=v;flags[j]|=1<<(k&31);if(j>hi)hi=j}
  }
  while(hi>=0){
   const bits=flags[hi];if(!bits){hi--;continue;}
   const k=hi*32+31-Math.clz32(bits),v=acc[k],row=piv.get(k);
   if(!row){
    const inv=invs[v],keys=[],vals=[];
    for(let w=hi;w>=0;w--){let z=flags[w];while(z){const low=z&-z,j=w*32+31-Math.clz32(low);keys.push(j);vals.push((Math.imul(acc[j],inv)>>>0)%p);acc[j]=0;z^=low;}flags[w]=0;}
    if(vals[keys.indexOf(k)]!==1)throw Error("pivot normalization failure");
    piv.set(k,[Uint32Array.from(keys),Uint16Array.from(vals)]);break;
   }
   const [keys,vals]=row;
   for(let i=0;i<keys.length;i++){
    const j=keys[i],w=j>>>5,b=1<<(j&31),old=acc[j],vsub=(Math.imul(v,vals[i])>>>0)%p,next=old-vsub+(old<vsub?p:0);
    acc[j]=next;if(next)flags[w]|=b;else flags[w]&=~b;
   }
  }
 }
 return piv.size;
}
function full(D,W){
 const chains=[[],[],[],[]], dims=[0,0,0,0], mapTo=new Map,pops=new Map;
 for(let M=0;M<1<<E.length;M++){
  let r=D.slice(),list=[],used=new Set;
  for(let i=0;i<E.length;i++)if(M>>i&1){for(const v of E[i]){r[v]-=W[i];used.add(v)}list.push(i);}
  if(r.some(x=>x<0))continue;
  chk(used.size===2*list.length,"adjacent intersection did not vanish");
  let count=0;
  for(const x of basis(reverse?r.slice().reverse():r)){
   if(!list.length){count++;continue;}
   const counts=new Map;for(const v of x){const l=reverse?code(5-v%6,5-Math.floor(v/6)):v;counts.set(l,(counts.get(l)||0)+1);}
   for(const j of list){const [a,b]=E[j],c=code(a,b);counts.set(c,(counts.get(c)||0)+W[j]);}
   const pp=evaluate(counts);chk(pp.size>0,"empty chart");
   count++;const col=new Map;list.forEach((i,k)=>{const mask=M^(1<<i);for(const [l,v] of pp)add(col,mask*B**4+l,(k%2?-1:1)*v)});
   if(list.length)chains[list.length].push(col);else mapTo.set(count,pp);
  }
  chk(count===cg(r),"basis/CG mismatch");dims[list.length]+=count;pops.set(M,count);
 }

 const ranks=[0,...chains.slice(1).map(rank),0];
 return {D,W,dims,ranks,H:dims.slice(1).map((v,k)=>v-ranks[k+1]-ranks[k+2]),quot:dims[0]-ranks[1],c0:dims[0]};
}

// Test actual original-space ranks, not just the common-decomposition dimension algebra.
function family(D,W,mask,fixed=-1){
 const list=E.map((_,i)=>i).filter(i=>(mask>>i)&1),space=cuts=>{
  const d=D.slice();
  for(const i of cuts)for(const v of E[i])d[v]-=W[i];
  return d;
 };
 const starting=fixed<0?[]:[fixed],columns=[];
 for(const i of list){
  const cuts=[...starting,i],r=space(cuts);
  for(const x of basis(reverse?r.slice().reverse():r)){
   const counts=new Map;
   for(const v of x){const k=reverse?code(5-v%6,5-Math.floor(v/6)):v;counts.set(k,(counts.get(k)||0)+1);}
   for(const j of cuts){const [a,b]=E[j],k=code(a,b);counts.set(k,(counts.get(k)||0)+W[j]);}
   columns.push(evaluate(counts));
  }
 }
 let want=0,sub=mask;
 while(sub){
  const cuts=[...starting,...list.filter(i=>(sub>>i)&1)];
  want+=((cuts.length-starting.length)%2?1:-1)*cg(space(cuts));
  sub=(sub-1)&mask;
 }
 let val=rank(columns);
 chk(val===want,"literal family rank disagrees with matching sum / fixed "+fixed+" mask "+mask+" "+val+" vs "+want);
 return {val,want,columns:columns.length};
}
return {family,full,strong};
}

const E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]];
const spec=(n,d,e)=>{const q=Math.floor(n/8),m=n-q;return [[n,n,n+2*d,n,n,n+2*e],[m+d,m,m,m+e,m+d,m,m,m+e,m+d,m+d,m]]};

const fz=n=>{let v=1n;for(let j=2;j<=n;j++)v*=BigInt(j);return v;};
const choose=(n,k)=>k<0||k>n?0n:fz(n)/(fz(k)*fz(n-k));
function det(A){
 let prev=1n,sign=1n;
 const size=A.length;
 for(let k=0;k<size-1;k++){
  const r=A.findIndex((row,j)=>j>=k&&row[k]!==0n);if(r<0)return 0n;
  if(r!==k){[A[k],A[r]]=[A[r],A[k]];sign=-sign;}
  const z=A[k][k];for(let i=k+1;i<size;i++)for(let j=k+1;j<size;j++){
   const x=z*A[i][j]-A[i][k]*A[k][j];if(x%prev)throw Error("Bareiss division");A[i][j]=x/prev;
  }prev=z;for(let i=k+1;i<size;i++)A[i][k]=0n;
 }
 return sign*A[size-1][size-1];
}
let minors=0,rectangleCases=0;
for(let q=1;q<=12;q++)for(let n=8*q;n<8*q+8;n++){
 const s=q+1,m=n-q;
 for(let eps=0;eps<=q;eps++)for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
  const B=s-eps;if(i+s<B||i+s>n-s||j+m-s<B||j+m-s>n-s)throw Error("row rectangle");rectangleCases++;
 }
 for(let l=1;l<=q+1;l++){
  let num=1n,den=1n;for(let j=0;j<l;j++){num*=fz(m+j)*fz(j);den*=fz(s+j)*fz(m-s+j);}
  const exact=det(Array.from({length:l},(_,i)=>Array.from({length:l},(_,j)=>choose(m,s+i-j))));
  if(exact<=0n||exact*den!==num)throw Error("incorrect positive consecutive determinant");minors++;
 }
}

const fixtures=[[8,0,0],[9,1,1],[16,1,0],[24,0,0],[32,0,0],[40,0,0]];
const data=[];
for(const [n,d,e] of fixtures){
 const [D,W]=spec(n,d,e),p=n%16===0?65521:10007,{family}=run(p,p===65521);
 const lengths=[],cols=[];
 for(let f=0;f<E.length;f++){
  const mask=E.reduce((z,K,i)=>z+(K.every(v=>!E[f].includes(v))?1<<i:0),0);
  const x=family(D,W,mask,f);lengths.push(x.val);cols.push(x.columns);
 }
 data.push({n,d,e,p,lengths,cols});
}
const [D,W]=spec(8,1,0),{family}=run(10007,false);
let proper=0;
for(const mask of [1,2,7,19,31,44,85,123,167,231,351,490,654,701,756,815,897,985,1033,1112,1205,1307,1411,1550,1661,1753,1887,1999,2045,2046]){family(D,W,mask);proper++;}
const result={links:data,dataSets:data.length,originalLinkRanks:data.length*11,proper,minors,rectangleCases};
console.log(JSON.stringify(result));
