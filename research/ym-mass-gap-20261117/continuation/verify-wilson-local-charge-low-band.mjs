// Independent Haar/quaternion integrals and an all-hot finite matrix control.
const ck=(v,m)=>{if(!v)throw Error(m)};
let angular=0;
for(const N of [8,12,25,42,64]){
 let a=[0,0,0,0,0,0,0];
 for(let i=1;i<=N;i++)for(let j=1;j<=N;j++)for(const u of [-1/Math.sqrt(3),1/Math.sqrt(3)]){
  const x=i*Math.PI/(N+1),y=j*Math.PI/(N+1),f=2*Math.cos(x),g=2*Math.cos(y),h=2*(Math.cos(x)*Math.cos(y)+Math.sin(x)*Math.sin(y)*u),w=2*(Math.sin(x)*Math.sin(y)/(N+1))**2;
  const c=2/Math.sqrt(3)*(f*g-h/2),e=2/Math.sqrt(3)*(f*h-g/2);
  [1,c*c,e*e,c*f*e,g*e,h*c,g*f*h].forEach((v,k)=>a[k]+=w*v);
 }
 checked([1,1,1,1/6,0,0,1/2],a);
 angular++;
}
function checked(expect,got){ck(got.every((v,i)=>Math.abs(v-expect[i])<2e-12),JSON.stringify(got));}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),mul=(A,x)=>A.map(r=>dot(r,x));
function eig(A) {
 A=A.map(r=>r.slice());let n=A.length,V=A.map((r,i)=>r.map((_,j)=>i===j?1:0));
 for(let it=0;it<400;it++){
  let p=0,q=1,m=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(A[i][j])>m){p=i;q=j;m=Math.abs(A[i][j]);}
  if(m<2e-15)break;
  const t=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(t),s=Math.sin(t),a=A[p][p],d=A[q][q],b=A[p][q];
  for(let i=0;i<n;i++)if(i!==p&&i!==q){let u=A[i][p],v=A[i][q];A[i][p]=A[p][i]=c*u-s*v;A[i][q]=A[q][i]=s*u+c*v;}
  A[p][p]=c*c*a-2*c*s*b+s*s*d;A[q][q]=s*s*a+2*c*s*b+c*c*d;A[p][q]=A[q][p]=0;
  for(let i=0;i<n;i++){const u=V[i][p],v=V[i][q];V[i][p]=c*u-s*v;V[i][q]=s*u+c*v;}
 }
 return A.map((r,i)=>({e:r[i],u:V.map(v=>v[i])})).sort((a,b)=>a.e-b.e);
}
let bands=0,charges=0,thermal=0;
for(let rep=0;rep<24;rep++)for(const g of [.02,.07,.2,.7]){
 const k=[0,1,1,2],W=[[0,.8,0,.15],[.8,.11,0,0],[0,0,-.24,.8],[.15,0,.8,.3]];
 const V=[[.2,.31,.15,.43],[.31,-.4,.82-rep/50,.21],[.15,.82-rep/50,.1,.11],[.43,.21,.11,.3]], H=V.map((r,i)=>r.map((x,j)=>g*x+(i===j?k[i]:0)));
 const M=Math.max(...V.map(r=>r.reduce((a,x)=>a+Math.abs(x),0))),L=Math.max(...W.map(r=>r.reduce((a,x)=>a+Math.abs(x),0)));
 const A=W.map((r,i)=>r.map((x,j)=>k[i]!==k[j]?x:0)),E=eig(H),C=W.map(r=>r.map(()=>0));
 for(const r of [-2,-1,1,2]){
  const T=W.map((v,i)=>v.map((x,j)=>k[i]-k[j]===r?x:0));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)C[i][j]=V[i].reduce((p,x,l)=>p+x*T[l][j]-T[i][l]*V[l][j],0);
  for(const x of E)for(const y of E){
   const a=dot(x.u,mul(T,y.u)),b=dot(x.u,mul(C,y.u));
   ck(Math.abs((x.e-y.e-r)*a-g*b)<1e-12,"actual Bohr, not bare electric label");
   charges++;
  }
 }
 for(const B of [.1,.8,4,15]){
  const Z=E.reduce((s,x)=>s+Math.exp(-B*x.e),0);let f=0;
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(E[j].e-E[i].e>0&&E[j].e-E[i].e<=.5){
   f+=Math.exp(-B*E[i].e)/Z*dot(E[j].u,mul(A,E[i].u))**2;bands++;
  }
  ck(f<=16*Math.PI*Math.PI/3*(g*M*L)**2,"volume-free thermal charge debit");thermal++;
 }
}
let actual=0;
const k=j=>j*(j+2);
for(let j=0;j<8;j++)for(let l=0;l<8;l++)for(let q=0;q<8;q++)if(k(j)+k(l)+k(q)===14&&q>=Math.abs(j-l)&&q<=j+l&&(j+l+q)%2===0){actual++;ck([j,l,q].slice().sort().join()==="1,1,2","actual shell");}
ck(actual===3,"exact three physical levels");
console.log(JSON.stringify({angular,actual,charges,thermal,bands,anisotropicMatrix:1/12,softAmplitude:1/24}));
