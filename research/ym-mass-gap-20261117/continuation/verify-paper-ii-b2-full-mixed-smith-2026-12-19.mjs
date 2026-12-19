import fs from "node:fs";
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
function rank(q, input){
 const mod=x=>((x%q)+q)%q;
 const inv=a=>{for(let z=1;z<q;z++)if(a*z%q===1)return z;throw Error("bad pivot");};
 const basis=[];
 for(const col of input){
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

function exactRank(input){
 const a=input.map(x=>x.map(BigInt)), m=a.length,n=a[0].length;let k=0,d=1n;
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

const edges3=l=>[[l[0],l[1]],[l[0],l[2]],[l[1],l[2]]];
const triples=[], pairCount=columns.length;
let tripleMonomials=0;
function expPoly(powers){
 const degrees=Array(6).fill(0);let poly=new Map([[0,1]]);
 for(const [i,j,k] of powers){
  for(let m=0;m<k;m++)poly=multiply(poly,i,j);
  degrees[i]+=k;degrees[j]+=k;
 }
 check(degrees.every(z=>z===8),"wrong diagram degrees");
 tripleMonomials+=poly.size;
 return ids.map(k=>poly.get(k)||0);
}
for(let i=1;i<6;i++)for(let j=i+1;j<6;j++){
 const U=[0,i,j],V=labels.filter(k=>!U.includes(k)), E=[...edges3(U),...edges3(V)], many=[];
 many.push(expPoly(E.map(([a,b])=>[a,b,4])));
 for(const u of U)for(const v of V){
  const oppU=U.filter(a=>a!==u),oppV=V.filter(a=>a!==v);
  many.push(expPoly([...E.map(([a,b])=>[a,b,3]),[...oppU,2],[...oppV,2],[Math.min(u,v),Math.max(u,v),2]]));
 }
 triples.push({cut:U,columns:many});
}
const tripleGood=triples.map(({cut,columns:cc})=>({cut,rank7:rank(7,cc),rank101:rank(101,cc)}));
const allTriples=triples.flatMap(t=>t.columns);
columns.push(...allTriples);
const out={ambient:bases.length,pairCount,tripleCount:allTriples.length,tripleMonomials,tripleGood,rank7:rank(7,columns),rank101:rank(101,columns),rational:exactRank(columns),smith:smith7(4,columns),smithOther:smith7(4,bases.map((_,i)=>columns.map(c=>c[i]).reverse()).reverse())};

const central=[{"y":1,"terms":[[0,"117530",21],[0,"117620",-21],[0,"118070",21],[0,"118160",21],[0,"118250",-21],[0,"118340",14],[0,"118520",21],[2,"850310",3],[2,"851210",-3],[2,"860210",-9],[2,"861110",9],[2,"870200",9],[4,"810350",-7],[4,"810440",7],[4,"810530",14],[4,"810620",-21],[4,"810710",21],[4,"811340",-7],[4,"811430",-21],[4,"811520",-7],[8,"802700",-9],[8,"803510",-21],[8,"803600",-23],[8,"804410",21],[8,"804500",-9],[8,"805310",-7],[8,"805400",-9],[8,"806210",-14],[8,"806300",-23],[8,"807200",-9],[8,"811610",-6],[8,"812510",-2],[8,"812600",-5],[8,"813410",-16],[8,"813500",-12],[8,"814310",5],[8,"814400",9],[8,"815210",-9],[8,"815300",-5],[8,"816110",5],[8,"816200",-12],[8,"817100",24],[10,"805310",-14],[10,"805400",14],[10,"806210",14],[10,"806300",-14],[10,"807110",-19],[10,"807200",19],[10,"808010",-5],[10,"808100",5],[10,"814310",14],[10,"814400",-7],[10,"815300",21],[10,"816110",-16],[10,"817010",-16],[10,"817100",-22],[10,"818000",9]]},{"y":-1,"terms":[[0,"117440",-7],[0,"117530",14],[0,"117620",-21],[0,"118250",14],[0,"118340",21],[0,"118430",-14],[0,"118520",7],[2,"850310",5],[2,"851210",-5],[2,"860210",-15],[2,"861110",15],[2,"870200",15],[4,"810440",21],[4,"810530",-7],[4,"810620",7],[4,"810710",-21],[4,"811250",7],[4,"811340",-14],[4,"811430",7],[4,"811520",7],[4,"811610",-14],[8,"802700",15],[8,"803510",-14],[8,"803600",1],[8,"804410",14],[8,"804500",22],[8,"805310",-21],[8,"805400",-13],[8,"806210",7],[8,"806300",22],[8,"807110",-14],[8,"807200",-13],[8,"811610",-1],[8,"812510",-20],[8,"812600",-15],[8,"813410",22],[8,"813500",6],[8,"814310",15],[8,"814400",-22],[8,"815210",-13],[8,"815300",6],[8,"816110",-13],[8,"816200",-15],[8,"818000",-1],[10,"805310",-7],[10,"805400",7],[10,"806210",-21],[10,"806300",21],[10,"807110",-6],[10,"807200",-8],[10,"808100",-20],[10,"814310",-15],[10,"814400",-13],[10,"815210",-3],[10,"815300",-18],[10,"816110",21],[10,"816200",-15],[10,"817010",-15],[10,"817100",2],[10,"818000",-12]]}];
const perm=(k,swapX,swapY)=>{
 const t=decode(k);
 if(swapX)[t[0],t[1]]=[t[1],t[0]];
 if(swapY)[t[3],t[4]]=[t[4],t[3]];
 return encode(t);
};
function expand(edge,label,y){
 const [u,v]=EDGES[edge], d=labels.map(i=>i===u||i===v?1:8), t=parse(label);
 check(allowed(t,d),"bad source tableau: "+label);
 const top=[],bottom=[];
 for(let i=0;i<6;i++){for(let j=0;j<t[i];j++)top.push(i);for(let j=t[i];j<d[i];j++)bottom.push(i);}
 let a=new Map([[0,1]]);
 for(let i=0;i<top.length;i++)a=multiply(a,top[i],bottom[i]);
 for(let i=0;i<7;i++)a=multiply(a,u,v);
 const b=new Map();
 for(const [k,v0] of a){
  add(b,k,v0);add(b,perm(k,true,false),-v0);
  add(b,perm(k,false,true),y*v0);add(b,perm(k,true,true),-y*v0);
 }
 return b;
}

const actual=JSON.parse(fs.readFileSync(new URL("./paper-ii-b2-literal-central-relations-2026-12-19.json",import.meta.url),"utf8")).map(({y,terms})=>({y,terms}));
check(JSON.stringify(actual)===JSON.stringify(central),"frozen numerator source changed");
const explicit=[];
for(const {y,terms} of central){
 const R=new Map();
 for(const [edge,label,c] of terms)
  for(const [k,v] of expand(edge,label,y))add(R,k,c*v);
 check([...R.values()].every(v=>v%49===0),"lost original exact division");
 const W=ids.map(id=>(R.get(id)||0)/49),w=[...columns,W],val=smith7(4,w);
 check(val.reduce((a,b)=>a+b,0)===out.rational,"augmented rational rank changed");
 const len=v=>v.reduce((a,b,i)=>a+i*b,0);
 explicit.push({y,nonzero:R.size,augmented:val,order:7**(len(out.smith)-len(val))});
}
out.explicit=explicit;
function saturationStage(depth,input){
 let q=7**depth;
 const mod=(x,m)=>((x%m)+m)%m;
 const inv=(a,m)=>{let b=m,t=0,u=1;while(a){const k=Math.floor(b/a);[b,a]=[a,b-k*a];[t,u]=[u,t-k*u];}check(b===1,"nonunit");return mod(t,m);};
 const A=input.map(r=>r.map(x=>mod(x,q))),m=A.length,n=A[0].length, stages=[],order=Array.from({length:n},(_,i)=>i);let k=0;
 for(let s=0;s<depth;s++,q/=7){
  const lifted=[];
  for(;k<m&&k<n;k++){
   let pivot=null;
   for(let i=k;i<m&&!pivot;i++)for(let j=k;j<n;j++)if(A[i][j]%7){pivot=[i,j];break;}
   if(!pivot)break;
   const [i,j]=pivot;[A[i],A[k]]=[A[k],A[i]];
   if(j!==k){[order[j],order[k]]=[order[k],order[j]];for(let l=k;l<m;l++)[A[l][j],A[l][k]]=[A[l][k],A[l][j]];}
   const z=inv(A[k][k],q);
   for(let l=k+1;l<m;l++)if(A[l][k]){
    const a=mod(A[l][k]*z,q);
    for(let t=k+1;t<n;t++)A[l][t]=mod(A[l][t]-a*A[k][t],q);
    A[l][k]=0;
   }
   const v=Array(n).fill(0);for(let t=k;t<n;t++)v[order[t]]=A[k][t]%7;lifted.push(v);
  }
  stages.push(lifted);
  for(let l=k;l<m;l++)for(let t=k;t<n;t++){check(A[l][t]%7===0,"unpaid block");A[l][t]/=7;}
 }
 return stages;
}


const pairs=columns.slice(0,pairCount);
const img=input=>{
 const stages=saturationStage(4,input);
 return {stageDims:stages.map(x=>x.length),image:[1,2,3].map(k=>rank(7,[...columns,...stages.slice(0,k).flat()])-out.rank7)};
};
out.image=img(pairs);out.imageReversed=img(pairs.slice().reverse());
check(JSON.stringify(out.image)===JSON.stringify(out.imageReversed),"image changes under processing order");
check(out.ambient===369&&out.pairCount===495&&out.tripleCount===100&&out.tripleMonomials===659290,"fixture inventory");
check(out.tripleGood.every(x=>x.rank7===10&&x.rank101===10),"nonprimitive triple");
check(out.rank7===330&&out.rank101===335&&out.rational===335,"full ranks");
check(out.smith.join()==="330,5,0,0"&&out.smithOther.join()===out.smith.join(),"local Smith replay");
check(out.explicit.every(x=>x.order===7&&x.augmented.join()==="331,4,0,0"),"named order-seven quotient");
check(out.image.stageDims.join()==="280,5,10,0"&&out.image.image.join()==="0,5,5","prior torsion image");
console.log(JSON.stringify(out));
