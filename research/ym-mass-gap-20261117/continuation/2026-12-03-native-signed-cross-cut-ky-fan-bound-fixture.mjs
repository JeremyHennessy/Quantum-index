import assert from "node:assert/strict";
function eigen(m){
 const a=m.map(r=>[...r]),n=a.length;
 for(let j=0;j<200;j++){
  let x=0,y=1;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(Math.abs(a[u][v])>Math.abs(a[x][y])){x=u;y=v;}
  const c0=a[x][y];if(Math.abs(c0)<1e-12)break;
  const t=Math.atan2(2*c0,a[y][y]-a[x][x])/2,c=Math.cos(t),s=Math.sin(t);
  const d=a[x][x],e=a[y][y];a[x][x]=c*c*d-2*s*c*c0+s*s*e;a[y][y]=s*s*d+2*s*c*c0+c*c*e;a[x][y]=a[y][x]=0;
  for(let u=0;u<n;u++)if(u!==x&&u!==y){const f=a[u][x],g=a[u][y];a[u][x]=a[x][u]=c*f-s*g;a[u][y]=a[y][u]=s*f+c*g;}
 }
 return a.map((r,j)=>r[j]).sort((a,b)=>b-a);
}
const maxSum=(A,B,t,r)=>eigen(A.map((a,i)=>B[i].map((b,j)=>t*b+(i===j?a:0)))).slice(0,r).reduce((a,b)=>a+b,0);
let seed=11234;
const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
for(let it=0;it<250;it++){
 const A=[1,.81,.8,.79,.78,.1],n=A.length,r=3;
 const B=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i;j<n;j++)B[i][j]=B[j][i]=2*rand()-1;
 const C=[[B[1][3],B[1][4]],[B[2][3],B[2][4]]];
 const G=C.map(x=>C.map(y=>x.reduce((a,v,j)=>a+v*y[j],0)));
 const sg=eigen(G).map(x=>Math.max(x,0)),eta=.03,t=.002+.33*rand();
 const D=maxSum(A,B,t,r)+maxSum(A,B,-t,r)-2*A.slice(0,r).reduce((a,b)=>a+b,0);
 const lb=sg.reduce((a,x)=>a+4*t*t*x/(Math.sqrt(eta*eta+4*t*t*x)+eta),0);
 assert.ok(D+1e-9>=lb);
}
for(let it=0;it<100;it++){
 const h=.1+.3*rand(),w=.2+.7*rand(),t=.05+.12*rand(),A=[1,1-h],B=[[0,w],[w,0]];
 const D=maxSum(A,B,t,1)+maxSum(A,B,-t,1)-2;
 assert.ok(Math.abs(D-(Math.hypot(h,2*t*w)-h))<1e-11);
}
console.log("350 finite noncommuting spectral checks passed.");
