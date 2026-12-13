// Independent finite checks for the growing ninth-cut double-collision proof.
// node verify-paper-ii-growing-ninth-cut.mjs
const P=65521, mod=x=>((x%P)+P)%P;
const assert=(ok,label)=>{if(!ok)throw Error(label)};
const pow=(x,n)=>{let a=1;x=mod(x);for(;n;n>>=1,x=mod(x*x))if(n&1)a=mod(a*x);return a};
const inv=x=>{assert(x!==0,"invertible pivot");return pow(x,P-2)};
const range=n=>Array.from({length:n},(_,i)=>i);
const pas=[[1n]];
const choose=(n,k)=>{if(k<0||k>n)return 0n;for(let l=pas.length;l<=n;l++){const r=pas[l-1];pas.push(range(l+1).map(i=>(r[i-1]||0n)+(r[i]||0n)));}return pas[n][k]};
const bf=(n,k)=>Number(choose(n,k)%BigInt(P));
const counts={localLattice:0, twoColorSplit:0, strips:0, binomialMinors:0, determinantRows:0, originalRanges:0, representationCaps:0};
function lu(n,s){
 const mid=n+1-2*s;
 const B=range(mid).map(k=>range(s).map(j=>bf(n-s+1+j,k+j+1)));
 const L=range(mid).map(()=>range(s).map(()=>0)),U=B.map(r=>r.slice());
 for(let j=0;j<s;j++){
  assert(U[j][j]!==0,"top consecutive B minor");L[j][j]=1;
  for(let k=j+1;k<mid;k++){
   L[k][j]=mod(U[k][j]*inv(U[j][j]));
   for(let h=j;h<s;h++)U[k][h]=mod(U[k][h]-L[k][j]*U[j][h]);
  }
 }
 return [L,U];
}
function detUnit(A){
 const n=A.length;A=A.map(x=>x.slice());let d=1;
 for(let k=0;k<n;k++){
  let j=k;while(j<n&&!A[j][k])j++;
  if(j===n)return 0;
  if(j!==k){[A[j],A[k]]=[A[k],A[j]];d=-d;}
  const b=inv(A[k][k]);d=mod(d*A[k][k]);
  for(let j=k+1;j<n;j++){const v=mod(A[j][k]*b);for(let h=k;h<n;h++)A[j][h]=mod(A[j][h]-v*A[k][h]);}
 }
 return mod(d);
}
function checkFactorization(n,s){
 const [L,U]=lu(n,s),mid=n+1-2*s;
 const lp=(k,j,z)=>k<j?0:mod(L[k][j]*pow(z,k-j));
 for(const z of [0,2,-3,11])for(let k=0;k<mid;k++)for(let j=0;j<s;j++){
  let a=0;for(let h=0;h<=Math.min(k,j);h++)a=mod(a+mod(lp(k,h,z)*pow(z,2*h+1))*mod(U[h][j]*pow(z,j-h)));
  const direct=mod(bf(n-s+1+j,k+j+1)*pow(z,k+j+1));
  assert(a===direct,"literal moving bracket coefficient factor");counts.localLattice++;
 }
 const E=range(mid).map(i=>range(mid).map(j=>{
  if(j<s)return lp(i,j,0);
  if(j>=mid-s)return lp(mid-1-i,mid-1-j,0);
  return i===j?1:0;
 }));
 assert(detUnit(E)===1,"normalized two-coordinate basis regular at double collision");
 // Direct origins use X1 powers. The z-arm moves the high end; w moves the low end.
 assert(lp(0,0,0)===1&&lp(1,0,0)===0,"exact high/low orientation test");
 assert(mid>=2*s && E[0][0]===1 && E[mid-1][mid-1]===1,"separate torsion bands");
 counts.twoColorSplit++;
}
function bareiss(A){
 let p=1n;for(let i=0;i<A.length-1;i++){const d=A[i][i];assert(d!==0n,"positive leading minor");for(let r=i+1;r<A.length;r++)for(let c=i+1;c<A.length;c++){
  const v=A[r][c]*d-A[r][i]*A[i][c];assert(v%p===0n,"integer division");A[r][c]=v/p;
 }p=d;}return A.at(-1).at(-1);
}
const seen=new Set;
function checkStrip(n,s,g,a,r,t,explicit){
 const M=n-2*s-g, delta=t-r, H=n+delta;
 const c=u=>Math.min(s,Math.ceil((a+u)/2)),lo=s+c(t),hi=n-s-c(r);
 const lo2=Math.max(lo,H-hi),hi2=Math.min(hi,H-lo);
 if(explicit){
  // Membership by actual monomial ideals, not by the derived interval formula.
  const e=(i)=>i>=2*s&&i<=n-2*s?null:i<2*s?["w",2*(i-s)+1]:["z",2*(n-s-i)+1];
  const allowed=i=>{const x=e(i);return x===null||x[1]>a+(x[0]==="z"?r:t)};
  const rows=range(n+1).filter(i=>i>=s&&i<=n-s&&H-i>=s&&H-i<=n-s&&allowed(i)&&allowed(H-i));
  assert(rows.length===hi2-lo2+1&&rows[0]===lo2&&rows.at(-1)===hi2,"literal ideal and orientation row range");
 }
 const len=g+1-Math.abs(delta),shift=lo2-Math.max(0,delta),m=n-g;
 assert(Math.abs(delta)<=g&&len>=1&&hi2-lo2+1>=len,"at least full column count");
 assert(hi2-lo2+1===n-2*s-2*c(Math.min(r,t))+1-Math.abs(delta),"independent length");
 assert(shift===s+c(Math.min(r,t))&&shift<=m,"path minor start");
 if(n<=85&&explicit){
  const key=[m,len,shift].join(",");
  if(!seen.has(key)){
   seen.add(key);
   const A=range(len).map(i=>range(len).map(j=>choose(m,shift+i-j)));
   assert(bareiss(A)>0n,"positive integer consecutive binomial minor");
   counts.binomialMinors++;
  }
 }
 counts.determinantRows+=hi2-lo2+1;
 counts.strips++;
}
function direct(n,q){
 const s=q+1;
 if(n<4*q+3)return null;
 let a=0;const sequence=[];
 for(let step=0;step<n+2;step++){
  const h=n-3*a;if(h<0)return {zero:true,sequence,a};
  const g=Math.min(q,2*h),M=n-2*s-g,A=2*Math.floor(M/2);
  sequence.push({a,h,g,M,A});
  if(M>=2*s)return {zero:true,sequence,a,saturated:true};
  if(A+1<=a)return {zero:false,sequence,a};
  a=A+1;
 }
 throw Error("increasing exponent recurrence stuck");
}
for(let s=2;s<=19;s++){
 const q=s-1;
 for(let n=4*q+3;n<=5*q+6;n++){
  if(s<=12||n===4*q+3||n===5*q+3)checkFactorization(n,s);
  for(const {a,g,M,A} of direct(n,q).sequence){
   const T=M>=2*s?12:A-a;
   if(T<0)continue;
   for(let r=0;r<=T;r++)for(let t=r;t<=r+g;t++){
    checkStrip(n,s,g,a,r,t,true);
    if(t!==r)checkStrip(n,s,g,a,t,r,true);
   }
  }
 }
}
for(let q=1;q<=500;q++){
 const s=q+1;
 for(let n of new Set([Math.floor((17*q+12)/4)+1, Math.ceil((14*q+10)/3),5*q+3,5*q+2,5*q+1,5*q,5*q+4])){
  if(n<4*q+3)continue;
  const a=direct(n,q);
  if(4*n>17*q+12||n>=Math.ceil((14*q+10)/3))assert(a.zero,"growing certified range");
  if((n===5*q+1&&q>=3)||(n===5*q&&q>=3))assert(a.zero,"extra lines outside main growing range");
  counts.originalRanges++;
 }
}
function dim(q,h){
 let a=0;
 for(let j=0;j<=q;j++)for(let u=0;u<=h;u++)for(let v=0;v<=h;v++)if(Math.abs(u-v)<=j&&j<=u+v)a++;
 return a;
}
for(let h=0;h<=14;h++)for(let q=0;q<=35;q++){
 assert(dim(q,h)===dim(Math.min(q,2*h),h),"center representation ceiling from actual leaf degrees");
 counts.representationCaps++;
}
const newLow=direct(16,3);
assert(newLow.zero&&newLow.sequence.some(x=>x.g===2),"new n=16 q=3, second forcing pass from low leaf degree");
const uncovered=direct(19,4);
assert(!uncovered.zero,"outside scope is not a claimed zero");
function R(n,q){return (n+1)*(q+1)**2-q*(q+1)*(q+2)/2}
function J(q){return (q+1)**2+q*(q+1)*(2*q+1)/3}
const rank16=9*R(16,3)-12*J(3);

function reducedOriginalN16(){
 const n=16,s=4,g=2,h=1,a=5,l=n+1-2*s;
 const degrees=[g,g,h,h,h,h], words=[];
 const remaining=degrees.map((_,j)=>degrees.slice(j+1).reduce((x,y)=>x+y,0));
 function walk(j,stack,edges){
  if(j===6){if(!stack.length)words.push(edges);return;}
  for(let k=0;k<=Math.min(stack.length,degrees[j]);k++){
   const old=stack.slice(0,stack.length-k),links=stack.slice(stack.length-k).map(i=>[i,j]);
   old.push(...range(degrees[j]-k).map(()=>j));
   if(old.length<=remaining[j])walk(j+1,old,[...edges,...links]);
  }
 }
 walk(0,[],[]);assert(words.length===dim(g,h),"original reduced bracket dimension");
 const unit=(ex=[0,0,0,0])=>[[ex,1]],zero=[];
 const vars=range(4).map(i=>unit(range(4).map(j=>i===j?1:0)));
 const coord=[[unit(),vars[0]],[unit(),vars[1]],[unit(),zero],[unit(),vars[2]],[zero,unit()],[vars[3],unit()]];
 const mul=(A,B)=>A.flatMap(([p,v])=>B.map(([q,w])=>[p.map((k,i)=>k+q[i]),v*w]).filter(([d])=>d[2]<=1&&d[3]<=1));
 const bracket=(i,j)=>[...mul(coord[i][0],coord[j][1]),...mul(coord[i][1],coord[j][0]).map(([d,v])=>[d,-v])];
 const [L]=lu(n,s), M=()=>range(l).map(()=>range(l).map(()=>0)),id=M(),D=M(),E=M();
 for(let i=0;i<l;i++)id[i][i]=1;
 for(let j=0;j<s;j++){E[j+1][j]=mod(-L[j+1][j]);D[l-2-j][l-1-j]=mod(-L[j+1][j]);}
 const mats=[id,D.map(row=>row.map(v=>mod(-v))),E.map(row=>row.map(v=>mod(-v))),M()];
 for(let i=0;i<l;i++)for(let j=0;j<l;j++)for(let k=0;k<l;k++)mats[3][i][j]=mod(mats[3][i][j]+D[i][k]*E[k][j]+E[i][k]*D[k][j]);
 const allow=(i,r,t)=>i<s?(a+t<2*i+1):i>=l-s?(a+r<2*(l-1-i)+1):true;
 const targets=[];
 for(let t=0;t<=1;t++)for(let r=0;r<=1;r++)for(let i=0;i<l;i++)for(let j=0;j<l;j++)if(allow(i,r,t)&&allow(j,r,t))targets.push([r,t,i,j]);
 const G=words.map(word=>{
  let poly=unit();for(const [i,j] of word)poly=mul(poly,bracket(i,j));
  const jets=range(4).map(M),m=n-g;
  for(const [[x,y,z,w],v] of poly)for(let k=0;k<=m;k++){
   const i=x+k-s,j=y+m-k-s;
   if(i<0||i>=l||j<0||j>=l)continue;
   jets[z+2*w][i][j]=mod(jets[z+2*w][i][j]+v*(k%2?-1:1)*bf(m,k));
  }
  return targets.map(([r,t,i,j])=>{
   let z0=0;
   // Direct inverse E = I-zD-wE+zw(DE+ED), exactly modulo z^2,w^2.
   for(let b=0;b<=r;b++)for(let c=0;c<=t;c++)for(let d=0;d<=r-b;d++)for(let e=0;e<=t-c;e++){
    const A=mats[b+2*c][i],B=mats[d+2*e][j],C=jets[r-b-d+2*(t-c-e)];
    for(let x=0;x<l;x++)if(A[x])for(let y=0;y<l;y++)if(B[y])z0=mod(z0+mod(A[x]*B[y])*C[x][y]);
   }
   return z0;
  });
 });
 // Independent elimination on all direct forbidden Taylor rows.
 const rows=targets.map((_,i)=>G.map(vec=>vec[i]));
 let rank=0;for(let c=0;c<words.length;c++){
  const k=rows.findIndex((row,i)=>i>=rank&&row[c]);
  if(k<0)continue;
  [rows[k],rows[rank]]=[rows[rank],rows[k]];
  const v=inv(rows[rank][c]);
  for(let j=rank+1;j<rows.length;j++){
   const z=mod(rows[j][c]*v);for(let u=c;u<words.length;u++)rows[j][u]=mod(rows[j][u]-z*rows[rank][u]);
  }
  rank++;
 }
 assert(rank===words.length,"literal reduced original n=16 chart has no overlapping central column");
 return {variables:words.length,rows:rows.length,rank};
}

console.log(JSON.stringify({counts,rank16,newLow,uncovered,reducedCheck:reducedOriginalN16()}));
