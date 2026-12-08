// Integer fixture for the coherent symbol. x[a][b] stores signed axial curvature.
const axes=[0,1,2,3],edges=axes.flatMap(a=>axes.filter(b=>a<b).map(b=>[a,b]));
let checks=0;
function ok(c){if(!c)throw Error("assertion "+checks);checks++}
function fixture(vals) {
 const x=axes.map(()=>Array(4).fill(0));
 edges.forEach(([a,b],j)=>{x[a][b]=vals[j];x[b][a]=-vals[j]});
 const S=x.map(r=>r.reduce((s,v)=>s+v*v,0));
 const out=axes.map(()=>Array(4).fill(0));
 for(const a of axes) for (const b of axes) if(a!==b){
  const rest=axes.filter(c=>c!==a&&c!==b);
  const fixed=rest.flatMap(c=>[x[a][c],-x[a][c]]);
  const sums=[1,-1].map(s=>2*s*x[a][b]+rest.flatMap(c=>[s*x[a][b]+x[a][c],s*x[a][b]-x[a][c]]).reduce((p,q)=>p+q,0));
  ok(sums[0]===6*x[a][b]&&sums[1]===-6*x[a][b]);
  const m=[(35*sums[0]+sums[1])/204,(sums[0]+35*sums[1])/204];
  ok(35*m[0]-m[1]===6*sums[0]&&-m[0]+35*m[1]===6*sums[1]);
  const z=[...m,...fixed]; let D2=0;
  for(let i=0;i<6;i++) for(let j=i+1;j<6;j++)D2+=(z[i]-z[j])**2;
  const g=[5*m[0]-m[1],5*m[1]-m[0]],v204=35*(g[0]**2+g[1]**2)+2*g[0]*g[1];
  ok(D2===12*S[a]);ok(v204===204*12*x[a][b]**2);
  // Common denominator 2448: 1/24*d - (d^2+2*(87/34)*d+v)/432.
  const d=D2/2,v=v204/204;
  out[a][b]=73*d-17*(d*d+v)/3;
  ok(out[a][b]===438*S[a]-68*x[a][b]**2-204*S[a]**2);
 }
 // The three oriented triangle cycles through vertex 0 are independent via off-root edges.
 for(const [a,b,c] of [[0,1,2],[0,1,3],[0,2,3]]) {
  let v=0; for(const [i,j] of [[a,b],[b,c],[c,a]])v+=out[i][j]-out[j][i];
  ok(v===0);
 }
 return S.reduce((s,v)=>s+v*v,0);
}
for(let n=0;n<729;n++){let v=n;fixture(edges.map(()=>{let y=v%3-1;v=Math.floor(v/3);return y}));}
ok(fixture([5,0,0,0,0,0])===1250);
ok(fixture([3,0,0,0,0,4])===674);
console.log(checks+" exact assertions");
