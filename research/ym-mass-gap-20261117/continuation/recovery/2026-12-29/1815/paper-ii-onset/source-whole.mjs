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
return {strong,full};
}

function signed(n,d,e){
const q=Math.floor(n/8),m=n-q,D=[n,n,n+2*d,n,n,n+2*e],W=[m+d,m,m,m+e,m+d,m,m,m+e,m+d,m+d,m]; 
const E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]], ep=(a,b)=>E.findIndex(([x,y])=>x===Math.min(a,b)&&y===Math.max(a,b));
const perms=[[0,1,2,3,4,5],[1,0,2,3,4,5],[0,1,2,4,3,5],[1,0,2,4,3,5]];
const tr=perms.map(g=>{
 let ans=0;
 for(let M=0;M<1<<E.length;M++){
  const r=D.slice(),L=[];let sign=1;
  for(let i=0;i<E.length;i++)if(M>>i&1){const [x,y]=E[i];r[x]-=W[i];r[y]-=W[i];L.push(ep(g[x],g[y]));if(g[x]>g[y]&&W[i]%2)sign=-sign;}
  if(r.some(x=>x<0)||L.reduce((a,i)=>a|(1<<i),0)!==M)continue;
  for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)if(L[i]>L[j])sign=-sign;
  let b=new Map([[0,1]]),used=new Set();
  for(let k=0;k<6;k++)if(!used.has(k)){
   let l=k, t=0;do{if(r[l]!==r[k])throw Error("residual not fixed");used.add(l);l=g[l];t++;}while(l!==k);
   let b2=new Map;for(const [u,c] of b)for(let w=-r[k];w<=r[k];w+=2){const s=u+t*w;b2.set(s,(b2.get(s)||0)+c);}b=b2;
  }
  ans+=sign*(L.length%2?-1:1)*((b.get(0)||0)-(b.get(2)||0));
 }
 return ans;
});
const [a,b,c,h]=tr;
const sectors=[[1,1],[-1,1],[1,-1],[-1,-1]].map(([u,v])=>(a+u*b+v*c+u*v*h)/4);
if(sectors.some(s=>!Number.isInteger(s)||s<0))throw Error("bad isotype");
return {tr,sectors}
}

function euler(r){
const n=3*r+1, c=[1n,11n,22n,4n].map((v,j)=>{
 const w=[...Array(2*j).fill(r),...Array(6-2*j).fill(n)];
 let a=[1n];
 for(const d of w){const b=[];let t=0n;for(let i=0;i<a.length+d;i++){t+=(a[i]??0n)-(a[i-d-1]??0n);b.push(t);}a=b;}
 const mid=(a.length-1)/2;return v*(a[mid]-a[mid-1]);});
 return [c,c[0]-c[1]+c[2]-c[3]];
}

function p1Residue(p){
 const checks=[];
 const bin=(n,k)=>{if(k<0||k>n)return 0;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n+1-i)/BigInt(i);return Number(z%BigInt(p));};
 const mod=x=>((x%p)+p)%p;
 const inv=x=>{let a=x,b=p-2,z=1;while(b){if(b%2)z=z*a%p;a=a*a%p;b=Math.floor(b/2);}return z;};
 for(const [q,n] of [[4,32],[4,33],[5,40]])for(let eps=0;eps<=q;eps++){
  const m=n-q,t=3*q+3,B=q+1-eps, h=2*t-m;
  let lost=0,blocks=[];
  for(let U=0;U<=2*q;U++){
   const i0=Math.max(0,U-q),i1=Math.min(q,U), cols=i1-i0+1,ar=[];
   for(let x=B;x<=n-t;x++){const y=m+U-x;if(y>=B&&y<=n-t)ar.push(Array.from({length:cols},(_,j)=>bin(m,x-i0-j)));}
   let r=0;
   for(let j=0;j<cols;j++){const s=ar.findIndex((a,i)=>i>=r&&a[j]);if(s<0)continue;
    [ar[r],ar[s]]=[ar[s],ar[r]];const ii=inv(ar[r][j]);for(let k=j;k<cols;k++)ar[r][k]=ar[r][k]*ii%p;
    for(let l=r+1;l<ar.length;l++){const f=ar[l][j];for(let k=j;k<cols;k++)ar[l][k]=mod(ar[l][k]-f*ar[r][k]);}r++;
   }
   if(r!==Math.min(cols,Math.max(0,2*q-h-U+1)))throw Error("P1 center row debit drift");
   lost+=cols-r;blocks.push([U,ar.length,cols,r]);
  }
  if(lost!==h*(q+1)-h*(h-1)/2)throw Error("P1 total debit drift");
  checks.push({q,n,eps,lost,blocks});
 }
 return checks;
}

const [, , qArg="1", pArg="10007", reverseArg="", floorArg="1",caseArg=""]=process.argv;
const maxQ=Number(qArg),minQ=Number(floorArg),p=Number(pArg),reverse=reverseArg==="reverse";
if(![10007,65521].includes(p)||!Number.isInteger(maxQ)||maxQ<1||maxQ>5||!Number.isInteger(minQ)||minQ<1||minQ>maxQ)throw Error("expected 1..5, 10007 or 65521, [reverse], [lowest q]");
const {full,strong}=run(p,reverse);
const result=[];
for(let q=minQ;q<=maxQ;q++)for(let n=8*q;n<8*q+8;n++)for(let delta=0;delta<=q;delta++)for(let eps=0;eps<=q;eps++){
 if(n>=Math.max(7*q+6-2*delta,6*q+Math.max(delta,eps)+4)||caseArg&&[n,delta,eps].join(",")!==caseArg)continue;const m=n-q;
 const D=[n,n,n+2*delta,n,n,n+2*eps],W=[m+delta,m,m,m+eps,m+delta,m,m,m+eps,m+delta,m+delta,m];
 const E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]];
 E.forEach(([i,j],k)=>{for(const K of [2*q,2*q+1])if(Math.ceil((D[i]+D[j]-K)/2)!==W[k])throw Error("cutoff drift");});
 const rank=full(D,W),c=signed(n,delta,eps);
 if(rank.H.some(Boolean)||c.tr[0]!==rank.quot)throw Error("rank lower bounds have not saturated (not by itself a counterexample): "+JSON.stringify({q,n,delta,eps,rank,c}));
 result.push({q,n,delta,eps,...rank,...c}); console.log(JSON.stringify(result.at(-1)));
}
const omitted=[16,24,21,10,6];if(caseArg&&result.length!==1)throw Error("requested omitted fixture not uniquely selected");if(!caseArg)for(let q=minQ;q<=maxQ;q++)if(result.filter(a=>a.q===q).length!==omitted[q-1])throw Error("omission inventory changed");
let binChecks=0;for(let m=2;m<=48;m++)for(let n=m;n<2*m;n++){if(strong(m,n)!==Math.min(n-m+1,2*m-n-1))throw Error("binary rank");binChecks++;}
for(let r=1n;r<=192n;r++){const [c,xi]=euler(Number(r)), expected=1n-(8n*r**3n+39n*r**2n+19n*r)/6n;if(xi!==expected)throw Error("Euler check "+r);}
const bad=full([4,1,4,4,4,1],Array(11).fill(3));if(String(bad.dims)!=="17,30,10,0"||String(bad.ranks)!=="0,17,10,0,0"||String(bad.H)!=="3,0,0")throw Error("mixed-label adverse fixture");
const same=full(Array(6).fill(4),Array(11).fill(3));if(String(same.dims)!=="65,187,132,20"||same.H[0]<10)throw Error("common-cutoff adverse fixture");
const p1=p1Residue(p);
if(p1.length!==16||p1.reduce((n,b)=>n+b.blocks.length,0)!==156)throw Error('P1 residue inventory');
const rational=run(p,reverse,true).full(Array(6).fill(4),Array(11).fill(3));
if(String(rational.ranks)!=="0,64,112,20,0"||String(rational.H)!=="11,0,0")throw Error("rational high-cutoff fixture");
console.log(JSON.stringify({certified:result.length,prime:p,reverse,binChecks,eulerControls:192,p1ResidueConfigurations:16,p1ResidueBlocks:156,bad,same,rational}));
