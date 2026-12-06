// Reversible positive four-state diagnostics for two-ended centering.
const S=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]];
const M=(a,b)=>Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>(a[i]*b[j])/4));
const sum=(a,b,f=1)=>a.map((r,i)=>r.map((x,j)=>x+f*b[i][j]));
const dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0);
const mat=(A,v)=>A.map(r=>dot(r,v));
const coeff=(A,i,j)=>dot(S[i],mat(A,S[j]))/4;
let c=0;function ck(g){if(!g)throw Error("failed: "+c);c++}
const R0=sum(M(S[1],S[2]),M(S[2],S[1])).map(r=>r.map(x=>x/8));
for(let n=4;n<=24;n++){
 const l=[1,.5+2**(-n),.5,.5];
 const P=l.reduce((A,x,j)=>sum(A,M(S[j],S[j]),x),M(S[0],S[0]).map(r=>r.map(()=>0)));
 for(let i=0;i<4;i++){
  ck(dot(P[i],S[0])===1);ck(dot(R0[i],S[0])===0);
  for(let j=0;j<4;j++){ck(P[i][j]>0);ck(Math.abs(R0[i][j]/P[i][j])<=1)}
 }
 const R=R0.map((r,i)=>r.map((x,j)=>x/P[i][j]));
 const sup=Math.max(...R.flat().map(Math.abs));
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 const actual=coeff(R0,i,j);let dg=0;
 for(let x=0;x<4;x++)for(let y=0;y<4;y++)
   dg+=R0[x][y]*(S[i][x]-S[i][y])*(S[j][y]-S[j][x])/8;
 ck(actual===dg);
 ck(Math.abs(actual)<=sup*Math.sqrt((1-l[i])*(1-l[j]))+1e-14);
 }
 for(let N=3;N<40;N++){
  const Z=l.reduce((a,b)=>a+b**N,0),m=1;
  const w=l[1]**(N-2*m)*coeff(R0,1,2)**2/Z;
  ck(w>0&&w<=(1/l[2]-1)**2*sup**2);
  const limit=(0.5**(N-2))/64/(1+3*0.5**N);
  if(n===24)ck(Math.abs(w-limit)<1e-6);
 }
 const v=[.25,.5,-.25,1];
 const G=R.map((r,i)=>r.map((x,j)=>x+v[i]+v[j]));
 const mean=G.map((r,i)=>dot(r,P[i]));
 const recovered=S.reduce((rv,e,j)=>rv.map((x,i)=>x+e[i]*dot(e,mean)/(4*(1+l[j]))),[0,0,0,0]);
 ck(recovered.every((x,i)=>Math.abs(x-v[i])<1e-14));
 ck(l[1]>l[2]&&Math.log(l[1]/l[2])>0&&coeff(R0,1,2)===.125);
}
console.log({checks:c,mechanism:"exact balanced derivative; arbitrarily close positive detuning at common excited energy"});
