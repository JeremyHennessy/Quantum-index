// Exact-geometry and thermal-allocation controls for the cyclic rare-source note.
function verify(){
const ck=(x,m)=>{if(!x)throw Error(m)},I=[1,0,0,0];
const inv=q=>[q[0],-q[1],-q[2],-q[3]],p=(a,b)=>[
a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
let seed=170904913;const next=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const q=()=>{const v=Array.from({length:4},()=>next()*2-1),h=Math.hypot(...v);return v.map(x=>x/h)};
const dist=v=>v.reduce((s,x,j)=>s+(x-I[j])**2,0);
let gaugeChecks=0,loopBudgets=0;
for(let z=0;z<160;z++){
 const G=Array.from({length:3},()=>Array(3)),H=Array.from({length:3},()=>[q(),q()]),V=Array.from({length:2},()=>[q(),q(),q()]);
 G[0][0]=I;
 for(let y=0;y<2;y++)G[y+1][0]=p(G[y][0],V[y][0]);
 for(let y=0;y<3;y++)for(let x=0;x<2;x++){G[y][x+1]=p(G[y][x],H[y][x]);ck(dist(p(p(G[y][x],H[y][x]),inv(G[y][x+1])))<1e-24,"tree");gaugeChecks++}
 const vv=V.map((row,y)=>row.map((v,x)=>p(p(G[y][x],v),inv(G[y+1][x]))));
 for(let y=0;y<2;y++){
  ck(dist(vv[y][0])<1e-24,"backbone");gaugeChecks++;
  let total=0,prod=I;
  for(let x=0;x<2;x++){
   const g=p(vv[y][x+1],inv(vv[y][x]));prod=p(g,prod);total+=dist(g);
   const raw=p(p(p(H[y][x],V[y][x+1]),inv(H[y+1][x])),inv(V[y][x]));
   ck(Math.abs(raw[0]-g[0])<1e-12,"true plaquette trace");
   ck(dist(p(prod,inv(vv[y][x+1])))<1e-24,"ordered nonabelian product");
   ck(dist(vv[y][x+1])<=(x+1)*total+1e-12,"local action budget");loopBudgets++;
  }
 }
}
const u=.25,d=.005,a=1+d,c=1,b=Math.SQRT2*u;
const lm=(a+c-Math.hypot(a-c,2*b))/2,lp=a+c-lm,la=1-d;
ck(lm>0&&la>0,"positive definite transfer");
function pow(r){
 const s=(lp**r-lm**r)/(lp-lm),z=lm**r;
 const A=z+s*(a-lm),D=z+s*(c-lm),B=s*b,E=la**r;
 return [[(A+E)/2,B/Math.SQRT2,(A-E)/2],[B/Math.SQRT2,D,B/Math.SQRT2],[(A-E)/2,B/Math.SQRT2,(A+E)/2]];
}
const mul=(A,B)=>A.map(r=>r.map((_,j)=>r.reduce((s,a,k)=>s+a*B[k][j],0)));
const tr=A=>A.reduce((s,r,j)=>s+r[j],0),adj=A=>A.map((r,i)=>r.map((_,j)=>A[j][i]));
const hs=(B,u,v)=>tr(mul(mul(mul(pow(u),B),pow(v)),adj(B)));
const B=[[1,0,0],[0,0,0],[-d,0,0]],C=B.map(r=>r.map(Math.abs));
const negativeSqrtEntry=pow(0.5)[0][2],wrongFractionalComparison=hs(B,.5,.5)-hs(C,.5,.5);
ck(negativeSqrtEntry<0&&wrongFractionalComparison>0,"fractional kernel counterexample");
let integer=0,interpolated=0;
for(let z=0;z<30;z++){
 const M=pow(1).map(r=>r.map(x=>x*(2*next()-1))),Q=M.map(r=>r.map(Math.abs));
 for(let n=0;n<9;n++){
  for(let x=0;x<=n;x++){ck(hs(M,x,n-x)<=hs(Q,x,n-x)+1e-12,"integer domination");integer++}
  for(let x=0;x<n;x++){
   const A=hs(M,x,n-x),B=hs(M,x+1,n-x-1);
   for(const t of [.17,.41,.79]){ck(hs(M,x+t,n-x-t)<=A**(1-t)*B**t+1e-12,"real allocation log convex");interpolated++}
  }
 }
}
return {status:"PASS",gaugeChecks,loopBudgets,integer,interpolated,negativeSqrtEntry,wrongFractionalComparison};
}

console.log(JSON.stringify(verify()));
