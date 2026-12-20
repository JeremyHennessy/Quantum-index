import fs from "node:fs";
const data=JSON.parse(fs.readFileSync(new URL("./paper-ii-b2-literal-central-relations-2026-12-19.json",import.meta.url),"utf8"));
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
function evalDual(A,f){
 let a=0;
 for(const [k,c] of f)a=(a+(A.get(k)||0)*c)%49;
 return (a+49)%49;
}
function divide(A,k){
 const a=new Map();
 for(const [j,c] of A){check(c%k===0,"nonintegral coefficient at "+j);a.set(j,c/k);}
 return a;
}

const ambient=sourceTable(Array(6).fill(8));
check(ambient.length===369,"ambient dimension");
const rows=ambient.map(s=>encode(parse(s)));
function reduceMod(A,p,k,targets){
 let q=p**k, rank=[], used=0;
 const norm=(v,M)=>(v%M+M)%M;
 const make=v=>Int32Array.from(v,x=>norm(x,q));
 A=A.map(make);targets=targets.map(make);
 const can=targets.map(()=>true);
 for(let step=0;step<k;step++){
  const start=used;
  for(let row=0;row<rows.length;row++){
   const j=A.findIndex((c,j)=>j>=used&&c[row]%p!==0);
   if(j===-1)continue;
   [A[used],A[j]]=[A[j],A[used]];
   const pivot=A[used],a=pivot[row];
   let inv=1;while(a*inv%q!==1)inv++;
   for(const c of A.slice(used+1).concat(targets)){
    const mult=c[row]*inv%q;
    if(mult)for(let i=0;i<rows.length;i++)c[i]=norm(c[i]-mult*pivot[i],q);
    check(c[row]===0,"pivot elimination");
   }
   used++;
  }
  rank.push(used-start);
  if(step+1===k){targets.forEach((v,i)=>{if(v.some(x=>x!==0))can[i]=false});break;}
  for(const c of A.slice(used))for(let i=0;i<rows.length;i++){
   check(c[i]%p===0,"nonunit remainder");c[i]/=p;
  }
  targets.forEach((c,j)=>{
   if(c.some(x=>x%p!==0)){can[j]=false;c.fill(0);}
   else for(let i=0;i<rows.length;i++)c[i]/=p;
  });
  q/=p;
 }
 return {rank,can};
}
const output=[];
for(const {y,terms} of data){
 const R=new Map(),A=[];
 const weights=new Map(terms.map(([e,t,c])=>[e+":"+t,c]));
 for(const [e,[u,v]] of EDGES.entries()){
  const ds=labels.map(j=>j===u||j===v?1:8);
  for(const t of sourceTable(ds)){
   const g=expand(e,t,y);
   A.push(rows.map(k=>g.get(k)||0));
   const c=weights.get(e+":"+t);
   if(c){for(const [k,a] of g)add(R,k,c*a);weights.delete(e+":"+t);}
  }
 }
 check(A.length===495&&weights.size===0,"exact slot basis sizes");
 const W=divide(R,49), B=divide(R,7), targets=[W,B].map(F=>rows.map(k=>F.get(k)||0));
 const old49=reduceMod(A.slice(0,363),7,2,targets), full49=reduceMod(A,7,2,targets),full343=reduceMod(A,7,3,targets), prime=reduceMod(A,101,1,targets);
 output.push({y,old49,full49,full343,rank101:prime.rank});
}
console.log(JSON.stringify(output));
