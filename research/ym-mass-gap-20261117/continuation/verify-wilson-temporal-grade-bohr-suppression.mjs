import assert from "node:assert/strict";
const mul=(a,b)=>a.map(r=>b[0].map((_,i)=>r.reduce((s,e,j)=>s+e*b[j][i],0)));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const mv=(a,v)=>a.map(r=>dot(r,v));
const diag=x=>x.map((v,i)=>x.map((_,j)=>i===j?v:0));
function eigs(m){
 const a=m.map(r=>[...r]),n=a.length,U=diag(a.map(()=>1));
 for(let j=0;j<180;j++){
  let x=0,y=1;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++)if(Math.abs(a[u][v])>Math.abs(a[x][y])){x=u;y=v;}
  const c0=a[x][y];if(Math.abs(c0)<1e-16)break;
  const t=Math.atan2(2*c0,a[y][y]-a[x][x])/2,c=Math.cos(t),s=Math.sin(t),d=a[x][x],e=a[y][y];
  a[x][x]=c*c*d-2*s*c*c0+s*s*e;a[y][y]=s*s*d+2*s*c*c0+c*c*e;a[x][y]=a[y][x]=0;
  for(let u=0;u<n;u++){
   const ux=U[u][x],uy=U[u][y];U[u][x]=c*ux-s*uy;U[u][y]=s*ux+c*uy;
   if(u!==x&&u!==y){const f=a[u][x],g=a[u][y];a[u][x]=a[x][u]=c*f-s*g;a[u][y]=a[y][u]=s*f+c*g;}
  }
 }
 return a.map((row,i)=>[row[i],U.map(r=>r[i])]).sort((a,b)=>b[0]-a[0]);
}
let seed=6793;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
for(let h=0;h<40;h++){
 const M=diag([1,1,1,1]);for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)M[i][j]=M[j][i]=.16*(rand()-.5);
 let coeff=[];
 for(const b of [.1,.05,.025,.0125]){
  const x=b*b,K=[1,1.25*x*(1+.31*x),.65*x*(1+.72*x),x*x],B=[0,2.5*b*(1+.62*x),1.3*b*(1+1.44*x),4*b*x];
  const A=mul(mul(M,diag(K)),M),G=mul(mul(M,diag(B)),M),s=eigs(A);
  const [v,u]=[s[1][1],s[2][1]];
  const e=s[1][0]-s[2][0], cross=Math.abs(dot(v,mv(G,u)));
  assert.ok(e>0 && cross/(b*e)<10);
  coeff.push(cross/(b*e));
 }
 assert.ok(Math.abs(coeff[2]-coeff[3])<.05);
}
console.log("160 checks of the b times gap envelope in magnetic matrix fixtures.");
