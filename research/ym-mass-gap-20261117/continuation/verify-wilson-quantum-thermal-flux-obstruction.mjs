// node verify-wilson-quantum-thermal-flux-obstruction.mjs
import assert from 'node:assert/strict';
function jacobi(a) {
 const n=a.length, U=a.map((r,i)=>r.map((_,j)=>+(i===j))); a=a.map(r=>r.slice());
 for(let z=0;z<100*n*n;z++){
  let p=0,q=1,m=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(a[i][j])>m){m=Math.abs(a[i][j]);p=i;q=j;}
  if(m<1e-12)return {E:a.map((r,i)=>r[i]),U};
  const t=.5*Math.atan2(2*a[p][q],a[q][q]-a[p][p]), c=Math.cos(t),s=Math.sin(t);
  for(let k=0;k<n;k++)if(k!==p&&k!==q){
   const u=a[k][p],v=a[k][q];a[k][p]=a[p][k]=c*u-s*v;a[k][q]=a[q][k]=s*u+c*v;
  }
  const u=a[p][p],v=a[q][q],w=a[p][q];
  a[p][p]=c*c*u+s*s*v-2*c*s*w;a[q][q]=s*s*u+c*c*v+2*c*s*w;a[p][q]=a[q][p]=0;
  for(let k=0;k<n;k++){const u=U[k][p],v=U[k][q];U[k][p]=c*u-s*v;U[k][q]=s*u+c*v;}
 }
 throw Error('Jacobi budget');
}
const close=(a,b)=>assert(Math.abs(a-b)<1e-9*(1+Math.abs(b)),a+' != '+b);
const dim=32, el=Array.from({length:dim},(_,j)=>2*j*(j+2));
const transpose=a=>a[0].map((_,j)=>a.map(r=>r[j]));
const multiply=(a,b)=>{const t=transpose(b);return a.map(r=>t.map(c=>r.reduce((s,x,i)=>s+x*c[i],0)));};
function functional(a,f) {const {E,U}=jacobi(a);return multiply(U.map(r=>r.map((x,j)=>x*f(E[j]))),transpose(U));}
const dot=(x,y)=>x.reduce((s,a,i)=>s+a*y[i],0);
let chars=0, vectors=0, modular=0, logCases=0;
for(let j=1;j<=80;j++)for(let i=1;i<=49;i++){
 const q=i*Math.PI/50, ch=k=>Math.sin((k+1)*q)/Math.sin(q);
 close(Math.cos(q)*ch(j),(ch(j+1)+ch(j-1))/2);chars++;
}
for(const mag of [.25,1.5,3.5,6]){
 const a=el.map((e,i)=>el.map((_,j)=>i===j?e:Math.abs(i-j)===1?-mag/2:0));
 const {E,U}=jacobi(a);
 const trans=transpose(U),eig=(j,d)=>trans.find((v,k)=>Math.abs(E[k]-el[j])<=d);
 for(let j=5;j<dim-2;j++){
  const gap=el[j+1]-el[j],d=Math.sqrt(gap),l=eig(j,d),h=eig(j+1,d);
  assert(l&&h);const k=trans.indexOf(l), n=trans.indexOf(h);
  const f=h.map((_,i)=>((h[i+1]??0)+(h[i-1]??0))/2);
  const obs=Math.abs(dot(l,f));
  assert(obs>=.25);vectors++;
  for(const B of [.375,1,4])for(const q of [.125,.5,.875,1]){
   assert(2*Math.log(obs)+B*q*(E[n]-E[k]) >= -Math.log(16)+B*(q*gap-2*d)-1e-9);modular++;
  }
 }
}
for(const b of [.1,.4,.9])for(const k of [.13,.42,.68])for(const s of [-.6,-.2,.35]){
 const K=[[k,0,0],[0,.6*k,0],[0,0,.3*k]],R=K.map((r,i)=>r.map((x,j)=>i===j?Math.sqrt(x):0));
 const V=[[s,b/5,0],[b/5,-s/2,-b/7],[0,-b/7,s/4]];
 const cap=Math.max(...jacobi(V).E.map(Math.abs));
 const A=multiply(multiply(R,functional(V,Math.exp)),R);
 const L=functional(A,Math.log);
 const M=L.map((r,i)=>r.map((x,j)=>i===j?x-Math.log(K[i][i]):x));
 assert(Math.max(...jacobi(M).E.map(Math.abs))<=cap+1e-9);logCases++;
}
console.log(JSON.stringify({chars,vectors,modular,logCases}));
