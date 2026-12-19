const labels=[0,1,2,3,4,5],pow=labels.map(i=>9**i), EDGES=[[0,1],[2,3],[2,4],...labels.slice(2).flatMap(i=>[[0,i],[1,i]])];
EDGES.push([2,5],[3,4],[3,5],[4,5]);
const check=(b,msg)=>{if(!b)throw Error(msg)};
const decode=k=>labels.map(i=>Math.floor(k/pow[i])%9);
const encode=t=>t.reduce((a,x,i)=>a+x*pow[i],0);
const parse=s=>[...s].map(Number);
function allowed(t,ds){
 if(t.length!==6||t.some((v,i)=>!Number.isInteger(v)||v<0||v>ds[i]))return false;
 let A=0,B=0;
 for(let i=0;i<6;i++){B+=ds[i]-t[i];if(B>A)return false;A+=t[i];}
 return A===B;
}
function sourceTable(ds){
 const t=[], out=[];
 function v(i){
  if(i===6){if(allowed(t,ds))out.push(t.join(""));return;}
  for(let x=0;x<=ds[i];x++){t.push(x);v(i+1);t.pop();}
 }
 v(0);return out;
}
function add(a,i,d){
 const v=(a.get(i)||0)+d;
 check(Number.isSafeInteger(v),"coefficient overflow");
 if(v)a.set(i,v);else a.delete(i);
}
function multiply(a,b,c){
 check(b<c,"bracket not increasing");
 const p=new Map();
 for(const [i,v] of a){add(p,i+pow[b],v);add(p,i+pow[c],-v);}
 return p;
}

const d=Array(6).fill(8), bases=sourceTable(d).map(parse), ids=bases.map(encode), pos=new Map(ids.map((k,i)=>[k,i]));
const columns=[],diag=new Set(), reps=[];let total=0;
for(const [u,v] of EDGES){
 const ds=d.map((x,i)=>i===u||i===v?x-7:x);
 let cc=0;
 for(const label of sourceTable(ds)){
  const t=parse(label), a=[],b=[];
  for(let i=0;i<6;i++){for(let j=0;j<t[i];j++)a.push(i);for(let j=t[i];j<ds[i];j++)b.push(i);}
  let poly=new Map([[0,1]]);
  for(let i=0;i<a.length;i++)poly=multiply(poly,a[i],b[i]);
  for(let i=0;i<7;i++)poly=multiply(poly,u,v);
  const k=encode(t)+7*pow[u];check(poly.get(k)===1&&pos.has(k),"wrong monic initial");
  diag.add(k);columns.push(ids.map(id=>poly.get(id)||0));cc++;total+=poly.size;
 }reps.push(cc);
}
function rank(q){
 const mod=x=>((x%q)+q)%q;
 const inv=a=>{for(let z=1;z<q;z++)if(a*z%q===1)return z;throw Error("bad pivot");};
 const basis=[];
 for(const col of columns){
  const r=col.map(mod);
  for(let i=0;i<r.length;i++){
   if(!r[i])continue;
   if(basis[i]){
    const s=r[i],v=basis[i];
    for(let j=i;j<r.length;j++)r[j]=mod(r[j]-s*v[j]);
   }else{
    const z=inv(r[i]);for(let j=i;j<r.length;j++)r[j]=mod(r[j]*z);
    basis[i]=r;break;
   }
  }
 }return basis.filter(Boolean).length;
}
const out={ambient:bases.length,pairColumns:columns.length,rawMonomials:total,monicKilled:diag.size,toricSurviving:bases.length-diag.size,ranks:Object.fromEntries([7,11,101,103].map(p=>[p,rank(p)])),sourceCounts:reps};

function exactRank(){
 const a=columns.map(x=>x.map(BigInt)), m=a.length,n=a[0].length;let k=0,d=1n;
 for(let j=0;j<n&&k<m;j++){
  const i=a.findIndex((r,i)=>i>=k&&r[j]!==0n);if(i===-1)continue;
  [a[k],a[i]]=[a[i],a[k]];const row=a[k],p=row[j];
  for(let l=k+1;l<m;l++){
   const r=a[l],c=r[j];
   for(let t=j+1;t<n;t++){
    const z=p*r[t]-c*row[t];check(z%d===0n,"nonexact Bareiss division");r[t]=z/d;
   }
   r[j]=0n;
  }
  d=p;k++;
 }return k;
}
out.exactRationalRank=exactRank();
function smith7(depth, input){
 let q=7**depth;
 const mod=(x,m)=>((x%m)+m)%m;
 const inv=(a,m)=>{let b=m,t=0,u=1;while(a){const k=Math.floor(b/a);[b,a]=[a,b-k*a];[t,u]=[u,t-k*u];}check(b===1,"nonunit");return mod(t,m);};
 const A=input.map(r=>r.map(x=>mod(x,q))),m=A.length,n=A[0].length, stages=[];let k=0;
 for(let s=0;s<depth;s++,q/=7){
  let count=0;
  for(;k<m&&k<n;k++){
   let pivot=null;
   for(let i=k;i<m&&!pivot;i++)for(let j=k;j<n;j++)if(A[i][j]%7){pivot=[i,j];break;}
   if(!pivot)break;
   const [i,j]=pivot;[A[i],A[k]]=[A[k],A[i]];
   if(j!==k)for(let l=k;l<m;l++)[A[l][j],A[l][k]]=[A[l][k],A[l][j]];
   const z=inv(A[k][k],q);
   for(let l=k+1;l<m;l++)if(A[l][k]){
    const a=mod(A[l][k]*z,q);
    for(let t=k+1;t<n;t++)A[l][t]=mod(A[l][t]-a*A[k][t],q);
    A[l][k]=0;
   }
   count++;
  }
  stages.push(count);
  for(let l=k;l<m;l++)for(let t=k;t<n;t++){check(A[l][t]%7===0,"unpaid block");A[l][t]/=7;}
 }
 return stages;
}
out.smith7=smith7(4,columns);
out.smith7Transpose=smith7(4,bases.map((_,i)=>columns.map(c=>c[i]).reverse()).reverse());
const expect={ambient:369,pairColumns:495,rawMonomials:2696149,monicKilled:190,toricSurviving:179,ranks:{7:280,11:295,101:295,103:295},sourceCounts:Array(15).fill(33),exactRationalRank:295,smith7:[280,5,10,0],smith7Transpose:[280,5,10,0]};check(JSON.stringify(out)===JSON.stringify(expect),"exact replay mismatch");console.log(JSON.stringify(out));
