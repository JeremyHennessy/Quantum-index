// Node 20+, standard library. Fusion identities exact; finite operator comparator numerical.
import assert from 'node:assert/strict';
const eq=(a,b)=>assert.equal(a,b);
const weights=n=>Array.from({length:n+1},(_,i)=>n-2*i);
const mul=(a,b)=>a.flatMap(x=>b.map(y=>x+y)).sort((x,y)=>x-y);
const sorted=a=>a.sort((x,y)=>x-y);
let exact=0, numeric=0;
for(let n=0;n<=128;n++){
 eq(JSON.stringify(mul([1,-1],weights(n))),JSON.stringify(sorted([...weights(n+1),...(n?weights(n-1):[])])));exact++;
}
const I=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
function diag(A){
 A=A.map(x=>x.slice());const n=A.length,U=I(n);
 for(let it=0;it<100*n*n;it++){
  let p=0,q=1;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(A[i][j])>Math.abs(A[p][q])){p=i;q=j}
  const z=A[p][q];if(Math.abs(z)<1e-12)break;
  const theta=.5*Math.atan2(2*z,A[q][q]-A[p][p]),c=Math.cos(theta),s=Math.sin(theta);
  const pp=A[p][p],qq=A[q][q];
  for(let k=0;k<n;k++){
   if(k!==p&&k!==q){const x=A[k][p],y=A[k][q];A[k][p]=A[p][k]=c*x-s*y;A[k][q]=A[q][k]=s*x+c*y;}
   const x=U[k][p],y=U[k][q];U[k][p]=c*x-s*y;U[k][q]=s*x+c*y;
  }
  A[p][p]=c*c*pp+s*s*qq-2*c*s*z;A[q][q]=s*s*pp+c*c*qq+2*c*s*z;A[p][q]=A[q][p]=0;
 }
 return [A.map((x,i)=>x[i]),U];
}
const normSquared=(U,columns,n,include)=>{
 if(!columns.length)return 0;
 if(columns.length===1)return U.reduce((s,r,i)=>s+(include(i,n)?r[columns[0]]**2:0),0);
 const G=columns.map(j=>columns.map(k=>U.reduce((s,r,i)=>s+(include(i,n)?r[j]*r[k]:0),0)));
 return Math.max(0,...diag(G)[0]);
};
for(const a of [.08,.25,.9])for(const c of [.4,.85,1.6])for(const ext of [0,1e3,1e4])for(let shape=0;shape<3;shape++){
 const N=24, H=I(N).map((row,i)=>row.map(x=>x*(ext+a*(i>>1)*((i>>1)+2)+.23*(i%2)+c)));
 for(let i=0;i<N-1;i++){ H[i][i+1]=H[i+1][i]=c*(.15+.02*((i+shape)%5));if(i+2<N)H[i][i+2]=H[i+2][i]=c*(.10+.02*((i+2*shape)%4)); }
 const [eig,U]=diag(H), e0=Math.min(...eig);
 for(let j=0;j<N;j++){
  const residual=H.reduce((s,r,i)=>s+(r.reduce((p,v,k)=>p+v*U[k][j],0)-eig[j]*U[i][j])**2,0);
  assert(residual<1e-14);numeric++;
 }
 // This generic tridiagonal comparator lacks the exact Haar trial; use the exact e0-exterior offset.
 for(const B of [.17,.6,1.1,2]){
  const cols=eig.flatMap((e,i)=>e<=e0+B?[i]:[]);let tail=1, prev=1;
  for(let n=1;n<12;n++){
   const gap=ext+a*n*(n+2)-e0-B;
   const right=gap>c?Math.min(1,c*prev/gap):1;
   const actual=Math.sqrt(normSquared(U,cols,n,(k,h)=>(k>>1)>=h));
   assert(actual<=right+2e-8);numeric++;prev=actual;
   tail=gap>c?tail*c/gap:1;
   assert(actual<=tail+2e-8);numeric++;
  }
 }
}
console.log(JSON.stringify({exact,numeric}));
