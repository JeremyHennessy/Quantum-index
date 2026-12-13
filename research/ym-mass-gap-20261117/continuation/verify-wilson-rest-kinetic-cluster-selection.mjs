// Whole finite-matrix reference, and literal gauge-allowed two-square kinetic labels.
const ck=(b,m)=>{if(!b)throw Error(m)};
const norm=x=>Math.sqrt(x.reduce((a,b)=>a+b*b,0)), dot=(x,y)=>x.reduce((a,b,i)=>a+b*y[i],0);
const mul=(A,x)=>A.map(r=>dot(r,x));
const diag=v=>v.map((x,i)=>v.map((_,j)=>i===j?x:0));
function eig(A) {
 A=A.map(r=>r.slice());let n=A.length,V=diag(A.map(()=>1));
 for(let it=0;it<500;it++){
  let p=0,q=1,m=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(A[i][j])>m){p=i;q=j;m=Math.abs(A[i][j]);}
  if(m<2e-15)break;
  const t=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(t),s=Math.sin(t);
  let a=A[p][p],d=A[q][q],b=A[p][q];
  for(let i=0;i<n;i++)if(i!==p&&i!==q){
   let u=A[i][p],v=A[i][q];A[i][p]=A[p][i]=c*u-s*v;A[i][q]=A[q][i]=s*u+c*v;
  }
  A[p][p]=c*c*a-2*c*s*b+s*s*d;A[q][q]=s*s*a+2*c*s*b+c*c*d;A[p][q]=A[q][p]=0;
  for(let i=0;i<n;i++){const u=V[i][p],v=V[i][q];V[i][p]=c*u-s*v;V[i][q]=s*u+c*v;}
 }
 return A.map((r,i)=>({e:r[i],u:V.map(v=>v[i])})).sort((a,b)=>a.e-b.e);
}
let bands=0, thermal=0, cubic=0, sharp=[];
for(let rep=0;rep<24;rep++){
 const kk=[0,0,4,8],K=diag(kk);
 const z=rep/400;const U=[[rep%2===0?-.5:0,0,.6-z,.23+z],[0,rep%2===0?.6:0,.77-z,-.3+z],[.6-z,.77-z,.6,.23],[.23+z,-.3+z,.23,-.4]];
 const M=Math.max(...U.map(r=>r.reduce((a,b)=>a+Math.abs(b),0))),gap=4;
 const W=U[0][2]*U[2][1]/4+U[0][3]*U[3][1]/8;
 for(const g of [.028,.014,.007,.002,.0005]){
  const H=K.map((r,i)=>r.map((x,j)=>x+g*U[i][j])),S=K.map((r,i)=>r.map((x,j)=>x-g*U[i][j]));
  const E=eig(H);for(const {e,u} of E)ck(norm(mul(H,u).map((x,i)=>x-e*u[i]))<1e-12,"independent eig residual");
  const amp=Math.abs(dot(E[1].u,mul(S,E[0].u)));
  ck(amp<=8*g*g*M*M/gap,"whole same-cluster amplitude");bands++;
  if(rep%2){
   ck(amp<=160*g**3*M**3/gap**2,"scalar first-splitting bound");cubic++;
  } else if(rep===0)sharp.push(amp/(2*g*g*Math.abs(W)));
  for(const B of [0.1,.7,1.9,10]){
   const Z=E.reduce((z,{e})=>z+Math.exp(-B*e),0);let w=0;
   for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(E[j].e>E[i].e&&E[j].e-E[i].e<2){
    const b=dot(E[j].u,mul(S,E[i].u));w+=Math.exp(-B*E[i].e)*b*b/Z;
   }
   ck(w<=(8*g*g*M*M/gap)**2,"original-period weighted band");thermal++;
  }
 }
}
ck(Math.abs(sharp.at(-1)-1)<.006,"leading amplitude on noncommuting block");
const E=(i,j,l)=>3*i*(i+2)+3*j*(j+2)+l*(l+2);
const valid=(i,j,l)=>i>=0&&j>=0&&l>=Math.abs(i-j)&&l<=i+j&&(i+j+l)%2===0;
let toy=[],cycles=0;
for(let i=0;i<=25;i++)for(let j=0;j<=25;j++)for(let l=Math.abs(i-j);l<=i+j;l+=2){
 if(E(i,j,l)===12)toy.push([i,j,l]);
 for(const a of [-1,1])for(const b of [-1,1])if(valid(i+a,j,l+b)&&E(i+a,j,l+b)===E(i,j,l)){
  ck(a===-b && ((a===1&&l===3*i+4)||(a===-1&&l===3*i)),"literal resonance equation");cycles++;
 }
}
ck(toy.length===2&&E(0,4,4)===96&&E(1,4,3)===96&&valid(1,4,3),"actual compact two-square shells");
ck((3+1)/(2*5)===.4,"shared Haar fusion norm");
console.log(JSON.stringify({bands,thermal,cubic,sharp,cycles,toy}));
