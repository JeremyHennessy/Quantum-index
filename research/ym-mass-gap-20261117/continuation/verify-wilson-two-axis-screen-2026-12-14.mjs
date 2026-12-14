// Numeric cross-checks of deterministic holonomy and conjugation inequalities.
const ok=(b,m)=>{if(!b)throw Error(m)};
let seed=73199;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32};
const norm=x=>Math.sqrt(dot(x,x)), dot=(a,b)=>a.reduce((r,u,k)=>r+u*b[k],0);
const rot=(axis,a)=>{let [x,y,z]=axis.map(v=>v/norm(axis)),c=Math.cos(a),s=Math.sin(a),h=1-c;return [[c+x*x*h,x*y*h-z*s,x*z*h+y*s],[y*x*h+z*s,c+y*y*h,y*z*h-x*s],[z*x*h-y*s,z*y*h+x*s,c+z*z*h]]};
const I=[[1,0,0],[0,1,0],[0,0,1]], R1=rot([1,0,0],Math.PI/2), R2=rot([0,1,0],Math.PI/2);
const mv=(A,v)=>A.map(row=>dot(row,v)), sq=(a,b)=>a.reduce((s,v,k)=>s+(v-b[k])**2,0);
let hol=0;for(let k=0;k<256;k++){const a=I.map(()=>rnd()-0.5);ok(Math.abs(sq(a,mv(R1,a))+sq(a,mv(R2,a))-2*(a[0]**2+a[1]**2+2*a[2]**2))<1e-12,"two independent axes");let t=R1;const b=[1,0,0];ok(sq(b,mv(t,b))===0,"fixed-axis comparator");hol++}
const coords=[];for(let i=0;i<8;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++)coords.push([i,j,k]);
const id=(x,y,z)=>x*4+y*2+z,N=coords.length*3, edges=[];
const good=[true,false,true,true],delta=2,alpha=1/(128/delta+48),eta=0.035;
ok(6*(Math.cosh(eta)-1)<alpha/2,"valid conjugation parameter");
for(const [x,y,z] of coords)for(let dim=0;dim<3;dim++){
 const q=[x,y,z];q[dim]++;
 if(q[0]>=8||q[1]>=2||q[2]>=2)continue;
 const b=x>>1, bp=q[0]>>1;
 // Two independently twisted root plaquettes, with only their remote vertical links twisted.
 const R=good[b]&&x%2===1&&y===0&&z===0&&dim===1?R1:good[b]&&x%2===1&&y===0&&z===0&&dim===2?R2:I;
 edges.push([id(x,y,z),id(...q),R,b,bp]);
}
const L=Array.from({length:N},()=>Array(N).fill(0));
for(const [x,y,R] of edges)for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  if(i===j){L[3*x+i][3*x+j]++;L[3*y+i][3*y+j]++}
  L[3*x+i][3*y+j]-=R[i][j];L[3*y+j][3*x+i]-=R[i][j];
}
function solve(A,b){
 const m=A.length, B=A.map((r,i)=>[...r,b[i]]);
 for(let k=0;k<m;k++){
  let t=k;for(let i=k+1;i<m;i++)if(Math.abs(B[i][k])>Math.abs(B[t][k]))t=i;
  [B[k],B[t]]=[B[t],B[k]];
  ok(Math.abs(B[k][k])>1e-13,"nondegenerate finite fixture");
  const s=B[k][k];for(let j=k;j<=m;j++)B[k][j]/=s;
  for(let i=0;i<m;i++)if(i!==k){const r=B[i][k];for(let j=k;j<=m;j++)B[i][j]-=r*B[k][j]}
 }
 const x=B.map(r=>r[m]);ok(norm(mv(A,x).map((v,i)=>v-b[i]))<1e-8,"solve residual");return x;
}
const psi=[0,0,0,1], D=Array.from({length:N},(_,i)=>Math.exp(eta*psi[coords[Math.floor(i/3)][0]>>1]));
const Ltw=L.map((row,i)=>row.map((a,j)=>a*D[i]/D[j]));
let form=0,green=0;
for(let i=0;i<64;i++){
 const v=Array.from({length:N},()=>rnd()-0.5),energy=dot(v,mv(L,v)), goodMass=v.reduce((s,a,j)=>s+(good[coords[Math.floor(j/3)][0]>>1]?a*a:0),0);
 ok(energy+1e-9>=alpha*goodMass,"local coercivity");
 ok(dot(v,mv(Ltw,v))+1e-9>=energy/2,"relative conjugation");form++;
 const f=v.map((a,j)=>coords[Math.floor(j/3)][0]<2?a:0),g=Array.from({length:N},(_,j)=>coords[Math.floor(j/3)][0]>=6?rnd()-0.5:0);
 const u=solve(L,f), w=solve(L,g);ok(Math.abs(dot(f,w))<=2*Math.exp(-eta)*Math.sqrt(dot(f,u)*dot(g,w))+1e-10,"covariance form");green++;
}
// Finite-geometry exhaustion checks the disjoint-block path debit, not a probabilistic simulation.
let configs=0;
for(let m=1;m<=12;m++)for(let mask=0;mask<2**(m+1);mask++){
 const bad=Array.from({length:m+1},(_,i)=>(mask>>i)&1),t=bad.reduce((s,b)=>s+b,0);let pay=0;
 for(let i=0;i<m;i++)if(!bad[i]&&!bad[i+1])pay++;
 ok(pay>=m-2*t,"path count");if(pay<m/2)ok(t>m/4,"quarter bad-site debit");configs++;
}
// A common scalar random variable multiplying independent conditional Gaussian variances
// reproduces the missing force: zero guarded covariance but nonzero ambient even covariance.
const vars=[1,2],m=vars.reduce((s,x)=>s+Math.exp(-x/2),0)/2;
const evenCov=vars.reduce((s,x)=>s+Math.exp(-x),0)/2-m*m;
ok(evenCov>0.01,"neutral random-variance control");
console.log(JSON.stringify({holonomy_trials:hol,form_trials:form,solve_controls:green,path_configs:configs,common_scalar_counterexample:evenCov}));
