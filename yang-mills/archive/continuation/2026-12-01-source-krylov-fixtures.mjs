// Analytic source-power compression budgets and positive-measure checks.
import assert from 'node:assert/strict';
function weights(n){
 const p=[1];for(let j=1;j<=n;j++)p.push(p[j-1]*(n-j+1)/(n+j));
 const total=p[0]+2*p.slice(1).reduce((x,y)=>x+y,0);
 return p.map((x,i)=>(i?2:1)*x/total);
}
function evalSmall(p,x,m){let a=1,b=2*x-1,v=p[0];for(let k=1;k<=m;k++){v+=p[k]*b;[a,b]=[b,2*(2*x-1)*b-a];}return v;}
const out=[];
for(const n of [32,128,512,2048]){
 const p=weights(n),tail=m=>p.slice(m+1).reduce((x,y)=>x+y,0);
 let r=0;while(2*tail(2*r+1)>1e-2)r++;
 const m=2*r+1;let check=0;for(let k=0;k<=1000;k++){const x=k/1000;
  check=Math.max(check,Math.abs(x**n-evalSmall(p,x,m)));
 }
 assert.ok(check<=tail(m)+1e-12);
 const B=p.slice(0,m+1).reduce((v,x,k)=>v+x*Math.cosh(k*Math.acosh(3)),0);
 out.push({n,krylov:r+1,degree:m,tail:tail(m),log10ConditionProxy:Math.log10(B)});
}
console.log(JSON.stringify(out));
