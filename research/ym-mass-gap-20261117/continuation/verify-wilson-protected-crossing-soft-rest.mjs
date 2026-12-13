
const ck=(v,m)=>{if(!v)throw Error(m)}, err=(a,b)=>Math.abs(a-b);
let checks=0;
for(let N of [8,12,25,42,64]){
 let g=Array.from({length:3},()=>Array(3).fill(0)),a=g.map(r=>r.slice()),b=g.map(r=>r.slice());
 for(let i=1;i<=N;i++)for(let j=1;j<=N;j++)for(const u of [-1/Math.sqrt(3),1/Math.sqrt(3)]){
  const x=i*Math.PI/(N+1),y=j*Math.PI/(N+1),f=2*Math.cos(x),v=2*Math.cos(y),h=2*(Math.cos(x)*Math.cos(y)+Math.sin(x)*Math.sin(y)*u),w=2*(Math.sin(x)*Math.sin(y)/(N+1))**2;
  const U=[2*f*v-h,2*f*h-v,2*v*h-f].map(z=>z/Math.sqrt(3));
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){const z=w*U[i]*U[j];g[i][j]+=z;a[i][j]-=f*z/2;b[i][j]-=v*z/2;}
 }
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  ck(err(g[i][j],+(i===j))<2e-12 && err(a[i][j],(i+j===1?-1/12:0))<2e-12 && err(b[i][j],(i+j===2&&i!==j?-1/12:0))<2e-12,"actual Haar entries");
  checks+=3;
 }
}
const cas=j=>j*(j+2);let match=[];
for(let j=0;j<=5;j++)for(let k=0;k<=5;k++)for(let l=0;l<=5;l++)if(cas(j)+cas(k)+cas(l)===14&&Math.abs(j-k)<=l&&l<=j+k&&(j+k+l)%2===0)match.push([j,k,l]);
ck(JSON.stringify(match)==="[[1,1,2],[1,2,1],[2,1,1]]","full shell");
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

let crossings=0,thermal=0;
for(let a of [1/20,1/100,1/300,1/900]){
 const t=-a/60,V=[[1,-1/12,0],[-1/12,1,0],[0,0,1]],W=[[1,0,-1/12],[0,1,0],[-1/12,0,1]], k=[3,3,8];
 const calc=e0=>V.map((r,i)=>r.map((x,j)=>a*x+e0*W[i][j]+(i===j?t*k[i]:0)));
 let [x,y,z]=eig(calc(0));ck(err(x.e,y.e)<3e-15&&err(z.e-x.e,a/6)<3e-15,"crossing");
 for(let b of [1/2000,1/15000,1/100000,1/750000]){
  let eps=b*a,[x,y,z]=eig(calc(eps)),w=y.e-x.e;
  const M=V.map((r,i)=>r.map((s,j)=>-a*s-eps*W[i][j])),v=dot(y.u,mul(M,x.u));
  ck(err(w/eps,1/(6*Math.sqrt(2)))<1e-4,"soft splitting");ck(err(Math.abs(v)/a,1/24)<1e-4,"full rest mark limit");crossings++;
  for(let B of [0.1,1,4]){
   const measured=Math.exp(-B*(42+x.e))*v*v,limit=Math.exp(-B*(42+t*8+a))*a*a/576;
   ck(err(measured/limit,1)<.008,"positive original thermal numerator");thermal++;
  }
 }
}
console.log(JSON.stringify({checks,match,crossings,thermal}));
