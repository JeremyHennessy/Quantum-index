import assert from 'node:assert/strict';
const solve=(A,y)=>{
 A=A.map((r,j)=>[...r,y[j]]);
 for(let k=0;k<y.length;k++){
  const d=A[k][k]; for(let j=k;j<=y.length;j++)A[k][j]/=d;
  for(let i=0;i<y.length;i++)if(i!==k){const w=A[i][k];for(let j=k;j<=y.length;j++)A[i][j]-=w*A[k][j];}
 } return A.map(r=>r[y.length]);
};
const dot=(x,y)=>x.reduce((t,b,i)=>t+b*y[i],0);
let quadratic=0,angular=0,small=0;
for(let T=2;T<=70;T+=2){
 const N=T+1,S=Array.from({length:N},(_,i)=>i%2?-1:1), shifted=S.map(x=>x-1);
 const A=S.map((_,i)=>S.map((_,j)=>i===j?((i===0||i===T)?1.5:2):Math.abs(i-j)===1?-0.5:0));
 const c=(N-dot(S,solve(A,S)))/2;
 assert.ok(Math.abs(c-N/3)<=1/3+1e-11);
 assert.ok(Math.abs(c-(dot(shifted,shifted)-dot(shifted,solve(A,shifted)))/2)<1e-10);
 const n=2*T+1,H=Array.from({length:n},()=>Array(n).fill(0)),g=Array(n).fill(0),ids=t=>[t===0?-1:t-1,T+t];
 function add(row,offset){for(const [i,a] of row)if(i>=0){g[i]+=a*offset;for(const [j,b] of row)if(j>=0)H[i][j]+=a*b;}}
 for(let t=0;t<=T;t++){const [b,d]=ids(t);add([[b,1],[d,-1]],S[t]);if(t){const [p,q]=ids(t-1);add([[b,1],[p,-1]],0);add([[d,1],[q,-1]],0);}}
 assert.ok(Math.abs((N-dot(g,solve(H,g)))/2-c)<1e-10);quadratic++;
 for(const a of [0.05,0.1,0.24,0.39,0.6,0.95]){
  const x=2*c*a*a;
  let integ=0,nq=4096;
  for(let j=0;j<nq;j++)integ+=Math.exp(x*((2*j+1)/nq-1)-x)/nq;
  const expForm=(1-Math.exp(-2*x))/(2*x);
  assert.ok(Math.abs(integ-expForm)<=3e-7);angular++;
  for(const beta of [1,5,100,1000]){
    assert.ok(beta*(1-Math.cos(2*a/Math.sqrt(beta)))<=2*a*a+1e-12);small++;
  }
 }
}
console.log({quadratic,angular,small});
