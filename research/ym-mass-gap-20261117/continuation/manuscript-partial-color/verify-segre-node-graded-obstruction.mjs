// node manuscript-partial-color/verify-segre-node-graded-obstruction.mjs
const ok=(x)=>{if(!x)throw Error("exact assertion failed")};
const P=65521, mod=(n)=>((n%P)+P)%P;
const pow=(a,n)=>{let x=1;for(;n;n>>=1){if(n&1)x=x*a%P;a=a*a%P}return x};
const bin=(n,k)=>{let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)%P*pow(i,P-2)%P;return a};
const rank=(columns,m)=>{
 const piv=Array(m).fill(null);let total=0;
 for(const row of columns){
  for(let i=0;i<m;i++){
   if(!row[i])continue;
   if(!piv[i]){const t=pow(row[i],P-2);for(let j=i;j<m;j++)row[j]=row[j]*t%P;piv[i]=row;total++;break;}
   const c=row[i];for(let j=i;j<m;j++)row[j]=mod(row[j]-c*piv[i][j]);
  }
 }
 return total;
};
const h=(s,t)=>t<s?t+1:Math.max(0,3*s-2*t-2);
let degreeChecks=0, tensorChecks=0, ceilChecks=0,spinChecks=0,partitions=0,matchings=0;
for(let s=1;s<=44;s++)for(let t=0;t<=Math.ceil(1.5*s)+1;t++){
 let cols=[];
 if(t>=s) for(let a=0;a<=t-s;a++){
   for(const shift of [0,s]){const row=Array(t+1).fill(0);row[a+shift]=1;cols.push(row);}
   const row=Array(t+1).fill(0);for(let k=0;k<=s;k++)row[a+k]=mod((k%2?-1:1)*bin(s,k));cols.push(row);
 }
 const r=rank(cols.map(col=>[...col]),t+1),d=t+1;
 ok(d-r===h(s,t));degreeChecks++;
 if(t<=10){
  const unit=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>i===j?1:0));
  const tensor=(a,b)=>a.flatMap(x=>b.map(y=>x*y%P));
  const full=cols.flatMap(a=>unit.flatMap(b=>[tensor(a,b),tensor(b,a)]));
  ok(d*d-rank(full,d*d)===h(s,t)**2);tensorChecks++;
 }
}
for(let n=1;n<=1000;n++)for(let K=0;K<n;K++){
 const s=n-Math.floor(K/2), b=Math.ceil((3*n-K)/2);
 ok(b>=Math.ceil((3*s-2)/2));ceilChecks++;
 if(2*K<n){
  for(const j of [n%2,K-((K-n%2+2)%2)].filter(j=>j>=0&&j<=K)){
   ok(n-j>K);spinChecks++;
  }
 }
}
function generate(a){
 if(a.length===6){
  const gs=Array.from({length:1+Math.max(...a)},(_,i)=>a.filter(v=>v===i).length);
  if(Math.max(...gs)>3)return;
  partitions++;
  const nodeSide=gs.some((v,i)=>v===3&&(a.slice(0,3).every(j=>j===i)||a.slice(3).every(j=>j===i)));
  for(let n=1;n<=20;n++)for(let s=1;s<=n;s++){
   const all=a.flatMap((v,i)=>a.flatMap((w,j)=>i<j&&v!==w?[[i,j]]:[]));
   const match=(i,j)=>{
    const weights=gs.map(v=>v*n);weights[a[i]]-=s;weights[a[j]]-=s;
    const counts=[...weights];let total=counts.reduce((u,v)=>u+v,0);
    if(Math.max(...counts)>total/2)return false;
    while(total>0){
      const pairs=counts.map((v,j)=>[v,j]).sort((x,y)=>y[0]-x[0]);ok(pairs[1][0]>0);
      counts[pairs[0][1]]--;counts[pairs[1][1]]--;total-=2;
      ok(Math.max(...counts)<=total/2);
    }
    return true;
   };
   ok(all.some(([i,j])=>match(i,j)));matchings++;
   const local=all.filter(([i,j])=>j<3);
   ok(local.some(([i,j])=>match(i,j))===!nodeSide);matchings++;
  }return;
 }
 const m=a.length?Math.max(...a)+1:0;for(let k=0;k<=m;k++)generate([...a,k]);
}
generate([]);
console.log(JSON.stringify({independentBinaryDegreeRanks:degreeChecks,independentNodeTensorRanks:tensorChecks,exactParityThresholds:ceilChecks,exactNestedSpinChecks:spinChecks,semistablePartitions:partitions,actualMatchingChecks:matchings}));
