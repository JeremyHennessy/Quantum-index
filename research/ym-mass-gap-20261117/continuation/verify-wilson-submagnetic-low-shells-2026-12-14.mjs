// Exact finite checks of the third/fourth signed-source coefficients, and
// an independent geometric enumeration of fundamental eight-link resonances.
// Node >=18, zero dependencies. This is not a finite truncation of the Wilson law.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a};
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b;}const d=gcd(a,b);return [a/d,b/d]}
const sum=(x,y)=>q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const neg=x=>[-x[0],x[1]],mul=(x,y)=>q(x[0]*y[0],x[1]*y[1]);
const ck=(a,msg)=>{if(!a)throw Error(msg)};
const blank=n=>Array.from({length:n},()=>Array.from({length:n},()=>q(0)));
const map=(a,f)=>a.map((r,i)=>r.map((v,j)=>f(v,i,j)));
const madd=(a,b)=>map(a,(v,i,j)=>sum(v,b[i][j]));
const msub=(a,b)=>map(a,(v,i,j)=>sum(v,neg(b[i][j])));
const scalar=(a,z)=>map(a,x=>mul(x,z));
const mm=(a,b)=>map(a,(_,i,j)=>a[i].reduce((s,x,k)=>sum(s,mul(x,b[k][j])),q(0)));
const ab=(a,b)=>msub(mm(a,b),mm(b,a));
const nullp=a=>a.every(row=>row.every(x=>x[0]===0n));
const diag=(a,e)=>map(a,(v,i,j)=>e[i]===e[j]?v:q(0));
const inv=(a,e)=>map(a,(v,i,j)=>e[i]===e[j]?q(0):mul(v,q(1,e[i]-e[j])));
const make=(n,R)=>Array.from({length:R+1},()=>blank(n));
function pcomm(x,y,R){
 const z=make(x[0].length,R);
 for(let i=0;i<=R;i++)for(let j=0;j<=R-i;j++)if(!nullp(x[i])&&!nullp(y[j]))z[i+j]=madd(z[i+j],ab(x[i],y[j]));
 return z;
}
function pull(x,A,R){
 let z=x.slice(),w=x,fact=1n;
 for(let k=1;k<=R;k++){w=pcomm(w,A,R);fact*=BigInt(k);for(let i=0;i<=R;i++)z[i]=madd(z[i],scalar(w[i],q(1,fact)));}
 return z;
}
function form(e,V,R){
 const n=e.length,K=blank(n),A=make(n,R),H=make(n,R),kin=make(n,R);
 for(let i=0;i<n;i++)K[i][i]=q(e[i]);H[0]=K;H[1]=V;kin[0]=K;
 for(let t=1;t<=R;t++){
  const C=pull(H,A,t)[t]; A[t]=scalar(inv(C,e),q(-1));
 }
 const hd=pull(H,A,R),kd=pull(kin,A,R);
 for(let t=1;t<=R;t++){
  ck(nullp(msub(hd[t],diag(hd[t],e))),"nonzero grade survived");
  ck(nullp(madd(A[t],map(A[t],(_,i,j)=>A[t][j][i]))),"non-skew generator");
 }
 ck(nullp(diag(madd(kd[2],hd[2]),e)),"quadratic source cancellation failed");
 return {hd,kd};
}
let exact=0,parity=0;
for(let t=0;t<12;t++){
 const n=5,e=[0,0,2,2,5],colors=[1,1,-1,-1,1];
 const V=map(blank(n),(_,i,j)=>q(colors[i]===colors[j]?0:(3*(i+j+t)+i*j)%11-5));
 const {hd,kd}=form(e,V,5);
 for(let m=1;m<=5;m++)for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const p=colors[i]*colors[j]===(-1)**m;
   if(!p){ck(hd[m][i][j][0]===0n&&kd[m][i][j][0]===0n,"center parity failed");parity++}
   exact++;
 }
}
const e=[0,0,2,3],v=map(blank(4),(_,i,j)=>q([[0,0,1,0],[0,0,0,1],[1,0,0,1],[0,1,1,0]][i][j]));
const {hd,kd}=form(e,v,5);
ck(String(hd[2][0][0])==="-1,2"&&String(hd[2][1][1])==="-1,3","quadratic comparator splitting");
ck(String(hd[3][0][1])==="1,6"&&String(diag(madd(hd[3],kd[3]),e)[0][1])==="-1,6","nonzero cubic signed comparator");

const dir=[[1,0,0],[0,1,0],[0,0,1]],plus=(v,i,s=1)=>v.map((x,k)=>x+s*dir[i][k]);
const vk=p=>p.join(","),pt=s=>s.split(",").map(Number);
const ek=(a,b)=>[vk(a),vk(b)].sort().join("|");
function square(a,i,j){const b=plus(a,i),c=plus(a,j),d=plus(b,j);return [ek(a,b),ek(a,c),ek(b,d),ek(c,d)];}
function incident(e){
 const [a,b]=e.split("|").map(pt),i=a.findIndex((x,k)=>x!==b[k]),v=a[i]<b[i]?a:b,out=[];
 for(let j=0;j<3;j++)if(j!==i){out.push(square(v,i,j));out.push(square(plus(v,j,-1),i,j));}
 return out;
}
function vertices(S){return [...new Set([...S].flatMap(e=>e.split("|")))].map(pt);}
function box(S){
 const p=vertices(S);
 return [dir.map((_,i)=>Math.min(...p.map(v=>v[i]))),dir.map((_,i)=>Math.max(...p.map(v=>v[i])))];
}
function canon(S){
 const [a]=box(S);
 const E=[...S].map(e=>ek(...e.split("|").map(v=>pt(v).map((x,i)=>x-a[i])))).sort();
 return E.join(";");
}
function move(S,f){
 if(f.filter(e=>S.has(e)).length!==2)return null;
 const T=new Set(S);for(const e of f){if(T.has(e))T.delete(e);else T.add(e);}
 return T;
}
const conn=new Set,seen=new Set;
function enumerate(p,n){
 const d=p.reduce((a,b)=>a+Math.abs(b),0);
 if(d>8-n)return;
 if(n===8){if(d===0)conn.add(canon(seen));return;}
 for(let i=0;i<3;i++)for(const s of [1,-1]){
   const t=plus(p,i,s),e=ek(p,t);
   if(seen.has(e))continue;
   seen.add(e);enumerate(t,n+1);seen.delete(e);
 }
}
enumerate([0,0,0],0);
const disconnected=new Set;
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const f=square([0,0,0],i,j);
 for(let a=0;a<f.length;a++)for(let b=a+1;b<f.length;b++)for(const p of incident(f[a]))for(const q of incident(f[b])){
   const P=new Set(p),Q=new Set(q);
   if(p.some(e=>Q.has(e))||vertices(P).some(v=>vertices(Q).some(w=>vk(v)===vk(w))))continue;
   const S=new Set([...P,...Q]);
   if(move(S,f))disconnected.add(canon(S));
 }
}
let moves=0,supportsWithMoves=0,multiV=0,span=0,mismatched=0;
for(const c of new Set([...conn,...disconnected])){
 const S=new Set(c.split(";")), allFaces=new Map;
 const deg=new Map;
 for(const e of S)for(const u of e.split("|"))deg.set(u,(deg.get(u)||0)+1);
 if([...deg.values()].some(x=>x===4))multiV++;
 ck([...deg.values()].every(x=>x===2||x===4),"invalid Gauss center parity");
 for(const e of S)for(const f of incident(e))allFaces.set(f.slice().sort().join(";"),f);
 let m=0;
 for(const f of allFaces.values()){
  const T=move(S,f);if(!T)continue;
  m++;moves++;
  ck(String(box(S))===String(box(T))&&T.size===8,"bounding box or shell changed");
  const z=canon(T);if(!conn.has(z)&&!disconnected.has(z))mismatched++;
  ck(move(T,f)!==null&&String(canon(move(T,f)))===c,"nonreversible parity move");
 }
 if(m){supportsWithMoves++;span=Math.max(span,...box(S)[1]);}
}
ck(mismatched===0,"missed active target motif");
let energies=0,changes=[];
for(let a=0;a<=4;a++)for(let b=0;b<=4-a;b++){
 const c=4-a-b;if(-3*a+5*b+3*c===0)changes.push([a,b,c]);
}
ck(String(changes)==="2,0,2","unexpected charge-neutral move");
for(let n1=0;n1<=8;n1++)for(let n2=0;n2<=3;n2++)for(let n3=0;n3<=1;n3++)for(let n4=0;n4<=1;n4++){
 if(3*n1+8*n2+15*n3+24*n4!==24)continue;
 const e=n1+n2+n3+n4;
 if(e>=4){ck(n1===8||n1===3&&n3===1,"unexpected Casimir-budget label list");energies++;}
}
console.log(JSON.stringify({exactMatrixCoefficients:exact,parityChecks:parity,gaugeEnergyLabelListsBeforeBivalentConstraint:energies,connectedMotifs:conn.size,disconnectedResonantMotifs:disconnected.size,activeMotifs:supportsWithMoves,overlappingSquareSupports:multiV,reversibleResonantMoves:moves,maximumAxisSpan:span,cubicComparator:"-1/6 in K+H, -1/3 in signed source (without volume normalization)"}));
