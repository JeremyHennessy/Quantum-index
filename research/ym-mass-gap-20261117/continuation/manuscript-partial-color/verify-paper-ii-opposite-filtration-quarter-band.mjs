// Separate checks: explicit equivariant filtration, original bracket ranks by swaps,
// and labelled Segre cubic coefficient elimination over a different prime.
const cohom = (()=>{
const ck=(v,m)=>{if(!v)throw Error(m)};
function cgOverlap(a,b,c,d){
 if((a+b-c-d)%2)return 0;
 let l=Math.max(Math.abs(a-b),Math.abs(c-d)),h=Math.min(a+b,c+d);
 if((l-a-b)%2)l++;
 return Math.max(0,Math.floor((h-l)/2)+1);
}
function line(q,orientation){
 const s=q+1,d=q+2*s, out=[];let X=0,Y=0;
 for(const axis of (orientation?"Y".repeat(s)+"X".repeat(s):"X".repeat(s)+"Y".repeat(s))){
  let [a,b]=axis==="X"?[-d+2*X+Y,Y]:[X,-d+X+2*Y];
  out.push([a,b,d],[a+s,b+s,q]);
  if(axis==="X")X++;else Y++;
 }
 return out;
}
function direct(q,n,opposite=true){
 const k=n-4*(q+1);let count=0;
 for(const [a,b,e] of line(q,0))for(const [c,d,f] of line(q,opposite?1:0)){
  let u=k+a+c,v=k+b+d;
  if(u<=-2&&v>=0)count+=cgOverlap(-u-2,v,e,f);
  if(v<=-2&&u>=0)count+=cgOverlap(u,-v-2,e,f);
 }return count;
}
function formula(g){ const h=g>>1;return g%2?(h+1)*(h+2)*(2*h+3)/3:2*h*(h+1)*(h+2)/3 }
function weightInvariant(ds){
 let a=new Map([[0,1]]);
 for(let m of ds){let b=new Map();for(let k=-m;k<=m;k+=2)for(const [j,v] of a)b.set(j+k,(b.get(j+k)||0)+v);a=b;}
 return (a.get(0)||0)-(a.get(2)||0);
}
let strips=0,characters=0,controls=0;
for(let q=0;q<=36;q++){
 ck(direct(q,9*q+6)===0&&direct(q,9*q+9)===0,"opposite window");
 ck(direct(q,9*q+6,false)>0,"same-orientation filtration no longer proves vanishing");controls++;
 for(let g=1;g<=q+1;g++){
  const d=direct(q,9*q+6-g);let z=0;
  for(let J=0;2*J<=g-1;J++)z+=2*(J+1)*(g-2*J);
  ck(z===formula(g)&&d===z,"full associated line characters vs cubic");
  if(q<=8)for(let J=0;2*J<=g-1;J++){
   ck(weightInvariant([g-1-2*J,6*q+3-g,3*q+2,3*q+2])===g-2*J,"independent four-factor weight extraction");characters++;
  }
  strips++;
 }
}
for(let q of [50,80,125]){ck(direct(q,8*q+5)===formula(q+1),"quarter ray");strips++;}
const quarter=Array.from({length:10},(_,i)=>formula(i+1));
return {strips,characters,controls,quarter};
})();
const sector = (()=>{
const P=32749, mod=x=>(x%P+P)%P;
function inv(x){let v=1,j=P-2;while(j){if(j&1)v=v*x%P;x=x*x%P;j>>=1}return v}
const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);const e=(a,b)=>E.findIndex(([i,j])=>i===a&&j===b);
function webs(degs){
 const out=[];function go(i,stk,w){
  if(i===6){if(!stk.length)out.push(w);return;}
  for(let k=0;k<=Math.min(degs[i],stk.length);k++){
   const s=stk.slice(),ww=w.slice();for(let j=0;j<k;j++)ww[e(s.pop(),i)]++;
   for(let j=k;j<degs[i];j++)s.push(i);
   if(s.length<=degs.slice(i+1).reduce((a,b)=>a+b,0))go(i+1,s,ww);
  }
 }go(0,[],new Uint8Array(15));return out;
}
function sectorExact(n,q){
 const m=n-q,R=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3,D=((q+1)**3+q+1)/2;
 const ub=11*R-23*J+5*D,H=Math.ceil(ub/6)+70;
 const id=[0,1,2,3,4,5]; const perms=Array.from({length:8},(_,b)=>id.map(i=>b&(1<<(i>>1))?i^1:i));
 let s=81721+47*n;const rnd=()=>{s=s*48271%2147483647;return s%P};
 const rows=Array.from({length:H},()=>{const t=[[0,1],[1,0],[1,1],[1,rnd()],[1,rnd()],[1,rnd()]];
 return perms.map(pi=>E.map(([i,j])=>{const a=t[pi[i]],b=t[pi[j]];const d=mod(a[0]*b[1]-a[1]*b[0]);const v=new Uint16Array(n+1);v[0]=1;for(let u=1;u<=n;u++)v[u]=v[u-1]*d%P;return v;}))});
 const sectors=Array.from({length:8},()=>Array(H)),rank=Array(8).fill(0);
 for(const [a,b] of [[0,1],[0,2],[0,4],[2,3],[4,5]]){
  const cut=e(a,b),d=Array(6).fill(n);d[a]-=m;d[b]-=m;
  const pack=webs(d);if(pack.length!==R)throw Error("incorrect original cut dimension");
  for(const w of pack){
   w[cut]+=m;const supp=Array.from(w.entries()).filter(([i,j])=>j>0),vectors=Array.from({length:8},()=>new Int32Array(H));
   for(let p=0;p<H;p++){
    const z=new Int32Array(8);
    for(let g=0;g<8;g++){
     let u=1;const a=rows[p][g];for(const [i,j] of supp)u=u*a[i][j]%P;z[g]=u;
    }
    for(let i=1;i<8;i*=2)for(let a=0;a<8;a+=2*i)for(let j=a;j<a+i;j++){
     let A=z[j],B=z[j+i];z[j]=A+B;z[j+i]=A-B;
    }
    for(let g=0;g<8;g++)vectors[g][p]=mod(z[g]);
   }
   for(let g=0;g<8;g++){
    const a=vectors[g],ps=sectors[g];for(let i=0;i<H;i++)if(a[i]){
     const v=a[i],b=ps[i];
     if(b){for(let j=i;j<H;j++)a[j]=mod(a[j]-v*b[j]);}
     else{const d=inv(v);if(d*v%P!==1)throw Error("inverse");for(let j=i;j<H;j++)a[j]=a[j]*d%P;ps[i]=a;rank[g]++;break;}
    }
   }
  }
 }
 const got=rank.reduce((a,b)=>a+b,0);
 if(got>ub)throw Error("upper contradiction");
 return {n,q,rank:got,rowsPerSector:H,sectorRanks:rank};
}
return [[6,0],[15,1],[13,1],[24,2],[21,2]].map(([n,q])=>sectorExact(n,q));})();
const segre = (()=>{const P=65521,B=24,W=[1,24,576,13824,331776],d=(x,i)=>Math.floor(x/W[i])%B,p=(x)=>((x%P)+P)%P,z=g=>new Map(g),c=x=>z(x?[[0,x]]:[]),v=i=>z([[W[i],1]]),norm=x=>x>P/2?x-P:x;
const ck=(x,m)=>{if(!x)throw Error(m)};
const iv=(x)=>{let a=p(x),r=1;for(let k=P-2;k;k>>=1){if(k&1)r=p(r*a);a=p(a*a)}ck(p(r*x)===1,"inverse");return r};
const set=(A,k,x,md=p)=>{const y=md((A.get(k)||0)+x);if(y)A.set(k,y);else A.delete(k)};
const add=(A,B,s=1,md=p)=>{const R=z(A);for(const[k,x]of B)set(R,k,s*x,md);return R};
const mul=(A,B,md=p)=>{const R=z([]);for(const[i,x]of A)for(const[j,y]of B)set(R,i+j,x*y,md);return R};
const sc=(A,b)=>z([...A].map(([k,x])=>[k,p(b*x)]));
const max=A=>{let x=-1;for(const k of A.keys())if(k>x)x=k;return x};
const mon=(n,D=5)=>{const o=[];function walk(i,t,m){if(i===D-1){o.push(m+t*W[i]);return}for(let j=0;j<=t;j++)walk(i+1,t-j,m+j*W[i])};if(n>=0)walk(0,n,0);return o};
function pair(a){return a.length?a.slice(1).flatMap((b,j)=>pair(a.slice(1,j+1).concat(a.slice(j+2))).map(m=>[[a[0],b],...m])):[[]]}
const all=pair([0,1,2,3,4,5]),basis=all.filter(M=>!M.some(([a,b],i)=>M.slice(i+1).some(([c,d])=>a<c&&c<b&&b<d)));
const x=[c(0),c(1),c(1),c(1),c(1),c(1)],y=[c(1),c(0),c(1),v(0),v(1),v(2)];
const id=a=>a;
const img=M=>M.reduce((a,[i,j])=>mul(a,add(mul(x[i],y[j],id),mul(x[j],y[i],id),-1,id),id),c(1));
const targets=basis.map(img);
const comp=(A,t,md=p)=>{let R=c(0);for(const[m,a]of A){let q=c(a);for(let i=0;i<5;i++)for(let j=0;j<d(m,i);j++)q=mul(q,t[i],md);R=add(R,q,1,md)}return R};
function gauss(B,R,C=c(0)){while(R.size){const i=max(R),x=R.get(i);if(!B.has(i)){const a=iv(x);B.set(i,[sc(R,a),sc(C,a)]);return null}
 const[a,b]=B.get(i);R=add(R,a,-x);C=add(C,b,-x)}return C}
const lin=new Map();targets.forEach((T,i)=>ck(!gauss(lin,T,z([[i,1]])),"matching bases"));
const convert=M=>{const coeff=gauss(new Map(lin),img(M));ck(coeff,"matching span");
 const r=z([...coeff].map(([i,a])=>[W[i],norm(p(-a))]));ck(!add(comp(r,targets,id),img(M),-1,id).size,"integer recovery");return r};
const CB=new Map(),FK=mon(3).map(m=>gauss(CB,comp(z([[m,1]]),targets),z([[m,1]]))).filter(Boolean);
ck(FK.length===1,"one cubic");const F=FK[0];ck(!comp(z([...F].map(([k,a])=>[k,norm(a)])),targets,id).size,"exact cubic");
const L=max(F),tail=[...F].filter(([k])=>k!==L).map(([k,a])=>[k,p(-a*iv(F.get(L)))]);
const divides=(a,b)=>W.every((_,i)=>d(a,i)<=d(b,i));const remc=new Map();
function normal(m){if(!divides(L,m))return z([[m,1]]);
 if(remc.has(m))return remc.get(m);let out=c(0);for(const[k,a]of tail)out=add(out,normal(m-L+k),a);remc.set(m,out);return out;}
const red=A=>[...A].reduce((R,[m,a])=>add(R,normal(m),a),c(0));
const monQ=n=>mon(n).filter(k=>!divides(L,k));
const pp=new Map();
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
 const G=[],C=new Map();for(const a of all.filter(M=>M.some(([u,v])=>u===i&&v===j)).map(convert))if(!gauss(C,sc(a,1)))G.push(sc(a,1));
 ck(G.length===2,"pair plane");pp.set(i+":"+j,G);
}
const pow=(x,k)=>{const A=[c(1)];for(let i=0;i<k;i++)A.push(mul(A[i],x));return A};
const scores=[];
const cases=[[13,2,false],[15,2,false]];
for(const [n,K,allmixed]of cases){
 const q=K>>1,gs=allmixed?[...pp.keys()]:["0:2","0:3","0:4","0:5","1:2","1:3","1:4","1:5","0:1","2:3","4:5"],R=new Map();
 const push=A=>gauss(R,red(A));
 for(const e of gs){const [a,b]=pp.get(e),aP=pow(a,n-q),bP=pow(b,n-q);
  for(let j=0;j<=n-q;j++){const g=mul(aP[j],bP[n-q-j]);for(const m of monQ(q))push(mul(g,z([[m,1]])));}
 }
 const pairRank=R.size;
 if(allmixed)for(const [a,l]of nn){const r=Math.ceil((3*n-K)/2),aP=pow(a,Math.min(Math.floor(r/3),Math.floor(n/2)));
   aP.forEach((A,j)=>{const e=r-3*j;for(const m of mon(e,4)){const fact=mul(A,comp(z([[m,1]]),l));for(const t of monQ(n-2*j-e))push(mul(fact,z([[t,1]])));}});
 }
 const D=monQ(n).length,Q=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3,Dq=((q+1)**3+q+1)/2;
 scores.push({n,K,pairRank,total:R.size,survivors:D-R.size,upper:allmixed?null:11*Q-23*J+5*Dq});
}
return {scores};})();
if(JSON.stringify(sector.map(a=>a.rank))!=="[59,558,470,1981,1684]")throw Error("original physical lower ranks");
if(segre.scores.some(i=>sector.find(j=>j.n===i.n&&2*j.q===i.K)?.rank!==i.total||i.total!==i.upper))throw Error("independent Segre coefficient check");
console.log(JSON.stringify({cohom,sector,segre:segre.scores}));