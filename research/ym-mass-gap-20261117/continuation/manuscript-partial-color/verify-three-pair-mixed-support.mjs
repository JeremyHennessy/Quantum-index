// Run: node verify-three-pair-mixed-support.mjs
// Bracket basis and affine chart adapted from verify-nearby-quarter-mixed-cut-ranks.mjs.
const pairs=a=>a.flatMap((i,k)=>a.slice(k+1).map(j=>[i,j]));
const triples=a=>a.flatMap((i,k)=>pairs(a.slice(k+1)).map(([j,l])=>[i,j,l]));
const all=[0,1,2,3,4,5], slots=pairs(all), find=(i,j)=>slots.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
const cuts=[...slots,...triples(all).filter(row=>row[0]===0)];
function certify(n,kind,character=0,side=0,useExact=false){
const F=({twoDisjoint:[[0,1],[2,3]],twoOverlap:[[0,1],[0,2]],matching:[[0,1],[2,3],[4,5]],wedgeEdge:[[0,1],[0,2],[3,4]],triangle:[[0,1],[1,2],[0,2]],star:[[0,1],[0,2],[0,3]],path:[[0,1],[1,2],[2,3]],pair:[[0,1],[1,2],[0,2]],mixed:[[0,1],[1,2],[0,2]],triple:[]})[kind];
const d=pairs(F.map((_,i)=>i)).filter(([i,j])=>F[i].every(x=>!F[j].includes(x))).length;
const K=Math.floor(n/4),q=Math.floor(K/2),k=K-((K-n)%2+2)%2, D=(n+1)*(n*n+2*n+2)/2;
const R2=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,R3=(k+3)*(k+2)*(k+1)/6, J2=(q+1)*(2*q*q+4*q+3)/3, J3=(q+1)**3-q*(q+1)*(q+2)/2;


const B=64, akeys=[1,B,B*B,0,0,0];
const diagrams=[];
function gen(i,stack,exps,levels){
 if(i===6){if(!stack.length)diagrams.push([exps,levels]);return;}
 for(let r=0;r<=Math.min(n,stack.length);r++){
  const L=stack.length-r;
  if(L+n-r>(5-i)*n)continue;
  const e=[...exps], ss=stack.slice(0,L);
  for(const j of stack.slice(L))e[find(i,j)]++;
  for(let j=0;j<n-r;j++)ss.push(i);
  gen(i+1,ss,e,[...levels,ss.length]);
 }
}
gen(0,[],slots.map(()=>0),[]);
if(diagrams.length!==D)throw Error('ambient basis');
const U=new Map;
for(const a of [...F,...(kind==='pair'?[]:cuts.slice(15))]){
 const ord=[...a,...all.filter(x=>!a.includes(x))];
 const nn=new Set;
 for(const [e,l] of diagrams)if(l[a.length-1]<=K){
  const v=slots.map(()=>0);
  for(let i=0;i<slots.length;i++)v[find(ord[slots[i][0]],ord[slots[i][1]])]=e[i];
  nn.add(v.join()); U.set(v.join(),v);
 }
 if(nn.size!==(a.length===2?R2:R3))throw Error("cut count "+nn.size);
}
const rows=[...U.values()];
function polynomial(e,p){
 const add=(M,k,v)=>M.set(k,((M.get(k)||0)+v)%p);
 let P=new Map([[0,1]]);
 for(let k=0;k<e.length;k++){
  const [i,j]=slots[k];
  if(j===5)continue;
  for(let m=0;m<e[k];m++){
   const Q=new Map;
   for(const [x,v] of P){
    if(j!==4)add(Q,x+akeys[j],v);
    add(Q,x+akeys[i],p-v);
   }
   P=Q;
  }
 }
 return P;
}

function exact(){
function poly(e){
 let P=new Map([[0,1n]]);
 for(let k=0;k<e.length;k++){let [i,j]=slots[k]; if(j===5)continue;
  for(let m=0;m<e[k];m++){const Q=new Map;
   const add=(h,a)=>Q.set(h,(Q.get(h)||0n)+a);
   for(const [h,a] of P){if(j!==4)add(h+akeys[j],a);add(h+akeys[i],-a);}
   P=new Map([...Q].filter(x=>x[1]));
  }
 }
 return P;
}
const abs=x=>x<0n?-x:x, gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const prim=v=>{let g=0n;for(const a of v.values()){g=gcd(g,a);if(g===1n)break;}if(g>1n)for(const [h,a] of v)v.set(h,a/g);};
const piv=new Map();
let ops=0;
const gperms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
for(const e of rows){
 let v=poly(e);
 if(character){
 v=new Map();
 for(const perm of gperms){
  const m=slots.map(()=>0);let eps=1n;
  const p=[...all];for(let i=0;i<3;i++)p[side+i]=side+perm[i];
  if(character<0&&pairs(perm).filter(([i,j])=>i>j).length%2)eps=-eps;
  for(let i=0;i<slots.length;i++){const [a,b]=slots[i];m[find(p[a],p[b])]=e[i];if(p[a]>p[b]&&e[i]%2)eps=-eps;}
  for(const [h,x] of poly(m)){let y=(v.get(h)||0n)+eps*x;if(y)v.set(h,y);else v.delete(h);}
 }}
 while(v.size){
 const h=Math.min(...v.keys()),a=v.get(h),u=piv.get(h);
 if(!u){prim(v);piv.set(h,v);break;}
 const b=u.get(h),g=gcd(a,b);
 for(const [k,c] of v)v.set(k,c*(b/g));
 for(const [k,d] of u)v.set(k,(v.get(k)||0n)-d*(a/g));
 for(const [k,c] of v){if(!c)v.delete(k);ops++;}
 prim(v);
 }}
return {rank:piv.size,ops};
}
function rank(p){
 for(let d=2;d*d<=p;d++)if(p%d===0)throw Error('nonprime modulus');
 const piv=new Map;
 const inv=x=>{let k=1;while((k*x)%p!==1)k++;return k;};
 for(let j=0;j<rows.length;j++){
  const v=polynomial(rows[j],p);
  for(const [i,c] of v)if(!c)v.delete(i);
  while(v.size){
   const k=Math.min(...v.keys()), c=v.get(k);
   if(!piv.has(k)){
    const a=inv(c);for(const [i,b] of v)v.set(i,a*b%p);
    piv.set(k,v);break;
   }
   for(const [i,b] of piv.get(k)){
    const q=((v.get(i)||0)-c*b)%p;
    if(q)v.set(i,q<0?q+p:q);else v.delete(i);
   }
  }
 }
 
 return {p,rank:piv.size};
}
return {n,kind,character,side,K,D,R2,R3,columns:U.size,exact:useExact?exact():null,ceiling:F.length*R2+(kind==='pair'?0:10*R3)-d*J2+(kind==='matching'?J3:0),certs:character?[]:[rank(1009),rank(1013)]};
}



const require=(x,msg)=>{if(!x)throw Error(msg);};
let modular=0, integer=0;
for(const n of [5,6,8,10,12]) for(const kind of ['triple','twoDisjoint','twoOverlap','matching','wedgeEdge','triangle','star','path']){
 const defect=(n===8&&kind==='triangle')?2:0;
 const out=certify(n,kind);
 for(const c of out.certs){require(c.rank===out.ceiling-defect,JSON.stringify(out));modular++;}
 console.log(JSON.stringify(out));
}
const expectations=[{side:0,character:0,ranks:[99,100,197]},{side:0,character:1,ranks:[9,13,22]},{side:0,character:-1,ranks:[24,21,43]},{side:3,character:1,ranks:[18,13,31]},{side:3,character:-1,ranks:[15,21,36]}];
for(const {character,side,ranks} of expectations){
 for(const [i,kind] of ['pair','triple','mixed'].entries()){
  const out=certify(8,kind,character,side,true);
  require(out.exact.rank===ranks[i],JSON.stringify(out));integer++;
  console.log(JSON.stringify(out));
 }}
console.log(JSON.stringify({pass:true,modular,integer}));
