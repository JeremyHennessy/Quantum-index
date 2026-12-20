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
function expand(edge,label,x,y){
 const [u,v]=EDGES[edge], d=labels.map(i=>i===u||i===v?1:8), t=parse(label);
 check(allowed(t,d),"bad source tableau: "+label);
 const top=[],bottom=[];
 for(let i=0;i<6;i++){for(let j=0;j<t[i];j++)top.push(i);for(let j=t[i];j<d[i];j++)bottom.push(i);}
 let a=new Map([[0,1]]);
 for(let i=0;i<top.length;i++)a=multiply(a,top[i],bottom[i]);
 for(let i=0;i<7;i++)a=multiply(a,u,v);
 if(x===0)return a;
 const b=new Map();
 for(const [k,v0] of a){
  add(b,k,v0);add(b,perm(k,true,false),x*v0);
  add(b,perm(k,false,true),y*v0);add(b,perm(k,true,true),x*y*v0);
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

function rankQ(generators){
 const abs=x=>x<0n?-x:x;
 function gcd(a,b){a=abs(a);b=abs(b);while(b){const r=a%b;a=b;b=r;}return a;}
 function primitive(v,i){
   let g=0n;for(let t=i;t<v.length&&g!==1n;t++)g=gcd(g,v[t]);
   if(g>1n)for(let t=i;t<v.length;t++)v[t]/=g;
   return v;
 }
 const basis=[];
 let eliminated=0,zeros=0;
 for(const a of generators){
  const v=primitive(a.map(BigInt),0);
  for(let i=0;i<v.length;i++){
   if(!v[i])continue;
   const w=basis[i];
   if(!w){basis[i]=v;break;}
   const g=gcd(v[i],w[i]),x=w[i]/g,y=v[i]/g;
   for(let j=i;j<v.length;j++)v[j]=x*v[j]-y*w[j];
   primitive(v,i+1);eliminated++;
  }
  if(!v.some(x=>x!==0n))zeros++;
 }
 const rank=basis.filter(Boolean).length;
 check(zeros+rank===generators.length,"every column accounted for");
 return {rank,eliminated,zeros};
}

function character(cycles){
 let p=[1];
 for(const c of cycles){
  const q=Array(p.length+8*c).fill(0);
  for(let i=0;i<p.length;i++)for(let j=0;j<=8;j++)q[i+c*j]+=p[i];
  p=q;
 }
 return p[24]-p[23];
}
const traces=[[1,1,1,1,1,1],[2,1,1,1,1],[2,2,1,1]].map(character);


const matchings=a=>!a.length?[[]]:a.slice(1).flatMap(j=>matchings(a.filter(x=>x!==a[0]&&x!==j)).map(t=>[[a[0],j],...t]));
const M=matchings(labels);
const pf=P=>{const a=P.flat();let k=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(a[i]>a[j])k++;return k%2?-1:1};
const Pf=new Map();
for(const P of M){let F=new Map([[0,pf(P)]]);for(const [i,j] of P)for(let x=0;x<7;x++)F=multiply(F,i,j);for(const [k,c] of F)add(Pf,k,c);}
const divPf=divide(Pf,49);
check([...divPf.values()].some(c=>c%7),"nonzero primitive divided source");

function multPoly(F,G){
 const out=new Map();
 for(const [u,a] of F)for(const [v,b] of G)add(out,u+v,a*b);
 return out;
}
const fBasis=(i,j)=>new Map([[7*pow[i],1],[7*pow[j],-1]]);
function bBasis(i,j){
 let F=new Map([[0,1]]);for(let k=0;k<7;k++)F=multiply(F,i,j);
 for(const [t,a] of fBasis(i,j))add(F,t,-a);
 return divide(F,7);
}
const ambientWitness=new Map();
for(const P of M)for(let u=0;u<3;u++){
 const fs=P.map(([a,b],i)=>i===u?fBasis(a,b):bBasis(a,b));
 const t=multPoly(multPoly(fs[0],fs[1]),fs[2]);
 for(const [k,v] of t)add(ambientWitness,k,pf(P)*v);
}
for(const k of new Set([...ambientWitness.keys(),...divPf.keys()]))check(((ambientWitness.get(k)||0)-(divPf.get(k)||0))%7===0,"ambient representation identity");

const base=[];
for(const [e,[u,v]] of EDGES.entries())for(const t of sourceTable(labels.map(j=>j===u||j===v?1:8))) {const F=expand(e,t,0,0);base.push(rows.map(k=>F.get(k)||0));}
const targets=M.map(P=>{let F=divPf;for(const [i,j] of P)F=multiply(F,i,j);return rows.map(k=>F.get(k)||0);});
const test=[...targets,...targets.map(t=>t.map(x=>x*7))];
const levels=[1,2,3].map(x=>reduceMod(base,7,x,test));
const wideModulo7=reduceMod(base.concat(targets),7,1,[]).rank[0];
const baseLog=levels.at(-1).rank.join();
check(wideModulo7===285,"all five independent modulo 7");
check(baseLog==="280,5,10","full local rank certified in predecessor");
check(levels.every(x=>x.can.slice(0,15).every(y=>!y)&&x.can.slice(15).every(Boolean)),"each direct lift is nonmember, sevenfold contained at modulus 343");
console.log(JSON.stringify({targetCount:targets.length,ambientWitnessTerms:ambientWitness.size,divPfSupport:divPf.size,pfUnitTerms:[...divPf.values()].filter(c=>c%7).length,levels,wideModulo7}));
