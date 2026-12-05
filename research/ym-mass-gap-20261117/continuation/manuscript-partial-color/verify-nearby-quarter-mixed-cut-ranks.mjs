// Run: node verify-nearby-quarter-mixed-cut-ranks.mjs
const pairs=a=>a.flatMap((i,k)=>a.slice(k+1).map(j=>[i,j]));
const triples=a=>a.flatMap((i,k)=>pairs(a.slice(k+1)).map(([j,l])=>[i,j,l]));
const all=[0,1,2,3,4,5], slots=pairs(all), find=(i,j)=>slots.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
const cuts=[...slots,...triples(all).filter(row=>row[0]===0)];
function certify(n){
const K=Math.floor(n/4),q=Math.floor(K/2),k=K-((K-n)%2+2)%2, D=(n+1)*(n*n+2*n+2)/2;
const R2=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,R3=(k+3)*(k+2)*(k+1)/6, J2=(q+1)*(2*q*q+4*q+3)/3, J3=(q+1)**3-q*(q+1)*(q+2)/2;
const H=15*R2-45*J2+15*J3+10*R3;
if(n<6*q+2)throw Error('upper not supported');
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
if(diagrams.length!==D)throw Error("ambient basis");
const U=new Map;
for(const a of cuts){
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
 if(piv.size>H)throw Error('upper violation');
 return {p,rank:piv.size};
}
return {n,K,D,R2,R3,H,cols:U.size,certs:[rank(1009),rank(1013)]};
}
for(const n of [7,9,10,13,14,15]) console.log(JSON.stringify(certify(n)));
