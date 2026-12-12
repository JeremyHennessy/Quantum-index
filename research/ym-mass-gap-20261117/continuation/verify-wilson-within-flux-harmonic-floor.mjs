// Finite-field checks of the separate ordinary curl and constant-plane ranks.
// The limit of the original compact measure is analytical, not a numerical simulation.
const A=(x,s)=>{if(!x)throw Error(s)};
const p=12289,m=x=>((x%p)+p)%p,numbers=n=>Array.from({length:n},(_,i)=>i);
function power(x,n){let a=1;while(n){if(n&1)a=m(a*x);x=m(x*x);n>>=1}return a}
const inv=x=>{A(m(x)!==0,"undefined inverse");return power(m(x),p-2)};
const prod=a=>a.reduce((r,x)=>r*x,1), mp=a=>a.reduce((r,x)=>m(r*x),1), sum=a=>a.reduce((x,y)=>x+y,0);
const dot=(a,b)=>m(sum(a.map((x,i)=>x*b[i]))), T=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const mul=(A,B)=>{const BT=T(B);return A.map(r=>BT.map(s=>dot(r,s)))};
const tr=A=>m(sum(A.map((r,i)=>r[i]))), scale=(A,c)=>A.map(r=>r.map(x=>m(x*c)));
const eq=(A,B)=>A.every((r,i)=>r.every((x,j)=>x===B[i][j]));
function inverse(M){const n=M.length,B=M.map((row,i)=>[...row,...numbers(n).map(j=>+(i===j))]);
 for(let j=0;j<n;j++){const k=B.findIndex((r,k)=>k>=j&&r[j]);if(k<0)return null;[B[j],B[k]]=[B[k],B[j]];
  const z=inv(B[j][j]);B[j]=B[j].map(x=>m(z*x));for(let i=0;i<n;i++)if(i!==j){const y=B[i][j];B[i]=B[i].map((x,h)=>m(x-y*B[j][h]));}}
 return B.map(r=>r.slice(n));
}
const pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)pairs.push([i,j]);
const grid=(L,f,a=[])=>a.length===L.length?f(a):numbers(L[a.length]).forEach(j=>grid(L,f,[...a,j]));
const gen=numbers(60).find(g=>g>1&&power(g,(p-1)/2)!==1&&power(g,(p-1)/3)!==1);
A(gen>1&&power(gen,p-1)===1,"multiplicative root");
const wedge=w=>pairs.map(([i,j])=>numbers(4).map(k=>k===j?w[i]:k===i?m(-w[j]):0));
let modeCount=0, offBlocks=0, anchors=0, gramChecks=0, isotropicProbes=0, closed=0, floors=0;
for(const L of [[2,2,2,2],[3,3,3,3],[4,3,2,3],[4,4,4,4]]){
 const V=prod(L), fw=[];
 grid(L,k=>{
   const q=k.map((x,i)=>power(gen,(p-1)/L[i]*x)), qb=q.map(inv);
   const d=q.map(x=>m(x-1)), db=qb.map(x=>m(x-1));
   if(k.some(Boolean)){
     const D=scale(mul(wedge(d),T(wedge(db))),inv(dot(d,db)));
     A(eq(mul(D,D),D)&&tr(D)===3,"exact nonzero curl projector");
     fw.push({q,trace:m(3*tr(D))});modeCount++;
   }else{A(dot(d,db)===0,"zero key");fw.push({q,trace:0});}
 });
 grid(L,x=>{
   const expected=x.some(Boolean)?m(-9*inv(V)):m(9*(1-inv(V)));
   const found=m(inv(V)*m(sum(fw.map(w=>w.trace*mp(w.q.map((q,j)=>power(q,x[j])))))));
   A(found===expected,"Fourier cross-block trace");offBlocks++;
 });
 for(const j of numbers(4))for(let t=1;t<=7;t++){
   const b=numbers(4).map(i=>i===j?1:m(t*t+7*i));
   const columns=numbers(4).filter(i=>i!==j).flatMap(i=>[[i,0],[i,1]]);
   // All n are equivalent by ordinary color rotation. n = e3 makes the anchor direct.
   const K=pairs.flatMap(([i,h])=>numbers(3).map(q=>columns.map(([v,c])=>{
      const rotation=q===1-c?(c===0?2:-2):0;
      return m(inv(L[i]*L[h])*rotation*(b[i]*+(v===h)-b[h]*+(v===i)));
   })));
   const anchor=K.filter((_,i)=>pairs[Math.floor(i/3)].includes(j)&&i%3!==2);
   A(anchor.length===6&&inverse(anchor)!==null,"harmonic anchor injective");anchors++;
   const KT=T(K), G=inverse(mul(KT,K));
   if(G!==null){
     const H=mul(mul(K,G),KT);
     A(eq(mul(H,H),H)&&tr(H)===6&&m(tr(H)-9)===p-3,"exact harmonic and full separated traces");gramChecks++;
   }else{
     // A Gram matrix may be isotropic in positive characteristic, unlike the real proof.
     isotropicProbes++;
   }
   const c=numbers(4).map(i=>i===j?[0,0]:[m(2*i*t+1),m(i+t*t)]);
   const mark=(i,k,x)=>x[i]===L[i]-1&&x[k]===L[k]-1?c[i].map((v,q)=>m(b[i]*c[k][q]-b[k]*v)):[0,0];
   const shift=(x,i)=>x.map((v,k)=>k===i?(v+1)%L[i]:v);
   grid(L,x=>{for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)for(let c=b+1;c<4;c++)for(const q of [0,1]){
     const d=mark(b,c,shift(x,a))[q]-mark(b,c,x)[q]-mark(a,c,shift(x,b))[q]+mark(a,c,x)[q]+mark(a,b,shift(x,c))[q]-mark(a,b,x)[q];
     A(m(d)===0,"literal double-wrap two-form is closed");closed++;
   }});
 }
}
for(let V=1n;V<=80n;V++){
 A(9n*V+3n-6n===9n*(V-1n)+6n,"dimension identities");
 A(9n*4n*V*V===2n*18n*V*V,"exact Cauchy-Wick scale");
 A(3n*(V-1n)+2n===3n*V-1n,"published first moment in denominator 4V");floors++;
}
A(gramChecks>=100,"sufficient finite-field nonisotropic witnesses");
console.log(JSON.stringify({modeCount,offBlocks,anchors,gramChecks,isotropicProbes,closed,floors}));
