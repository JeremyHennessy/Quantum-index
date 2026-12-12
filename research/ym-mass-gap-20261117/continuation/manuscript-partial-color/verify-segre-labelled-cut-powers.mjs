const P=65521,B=24,W=[1,24,576,13824,331776],d=(x,i)=>Math.floor(x/W[i])%B,p=(x)=>((x%P)+P)%P,z=g=>new Map(g),c=x=>z(x?[[0,x]]:[]),v=i=>z([[W[i],1]]),norm=x=>x>P/2?x-P:x;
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
const nn=[];
for(let j=1;j<5;j++)for(let k=j+1;k<6;k++){
 const A=new Set([0,j,k]),sgM=M=>M.reduce((r,[a,b])=>r*(A.has(a)===A.has(b)?0:A.has(a)?1:-1),1);
 const vec=basis.map(sgM),i=vec.findIndex(a=>a),newV=vec.map((x,j)=>j===i?v(i):add(v(j),v(i),x/vec[i])),oldV=vec.map((x,j)=>j===i?v(i):add(v(j),v(i),-x/vec[i]));
 const G=comp(F,newV);ck([...G].every(([j])=>d(j,i)<=1),"node jet");
 const h=comp(z([...G].filter(([j])=>d(j,i)===1).map(([j,a])=>[j-W[i],a])),oldV),lin=oldV.filter((_,j)=>j!==i);nn.push([h,lin]);
}
const pow=(x,k)=>{const A=[c(1)];for(let i=0;i<k;i++)A.push(mul(A[i],x));return A};
const scores=[];
const cases=[[1,0,true],[2,0,true],[3,0,true],[4,1,true],[7,2,false],[8,2,false],[12,4,false],[13,4,false]];
for(const [n,K,allmixed]of cases){
 const q=K>>1,gs=allmixed?[...pp.keys()]:["0:2","0:3","0:4","0:5","1:2","1:3","1:4","1:5","0:1","2:3"],R=new Map();
 const push=A=>gauss(R,red(A));
 for(const e of gs){const [a,b]=pp.get(e),aP=pow(a,n-q),bP=pow(b,n-q);
  for(let j=0;j<=n-q;j++){const g=mul(aP[j],bP[n-q-j]);for(const m of monQ(q))push(mul(g,z([[m,1]])));}
 }
 const pairRank=R.size;
 if(allmixed)for(const [a,l]of nn){const r=Math.ceil((3*n-K)/2),aP=pow(a,Math.min(Math.floor(r/3),Math.floor(n/2)));
   aP.forEach((A,j)=>{const e=r-3*j;for(const m of mon(e,4)){const fact=mul(A,comp(z([[m,1]]),l));for(const t of monQ(n-2*j-e))push(mul(fact,z([[t,1]])));}});
 }
 const D=monQ(n).length,Q=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3,Dq=((q+1)**3+q+1)/2;
 scores.push({n,K,pairRank,total:R.size,survivors:D-R.size,upper:allmixed?null:10*Q-17*J+2*Dq});
}
const verified=[[7,2,198],[8,2,238],[12,4,757],[13,4,847]];
for(const [n,K,r] of verified){const a=scores.find(x=>x.n===n&&x.K===K);ck(a?.total===r&&a.upper===r,"original-label exact attainable upper "+n);}
console.log({basis,cubic:[...F].map(([k,a])=>[W.map((_,i)=>d(k,i)),norm(a)]),scores});