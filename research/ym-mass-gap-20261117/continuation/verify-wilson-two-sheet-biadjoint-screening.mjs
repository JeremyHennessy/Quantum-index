// Exact quaternion/tensor geometry for the mixed-cut auxiliary covariant operator.
const ok=(p,...s)=>{if(!p)throw Error(JSON.stringify(s));};
const G=[];
for(let i=0;i<4;i++)for(const sg of [-2,2])G.push(Array.from({length:4},(_,j)=>j===i?sg:0));
for(let z=0;z<16;z++)G.push(Array.from({length:4},(_,k)=>z>>k&1?1:-1));
const lookup=new Map(G.map((q,i)=>[q.join(),i]));
const ix=q=>lookup.get(q.join());
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w].map(x=>x/2);
const id=ix([2,0,0,0]),e1=ix([0,2,0,0]),e2=ix([0,0,2,0]);
const tables=G.map(a=>G.map(b=>ix(mul(a,b))));
const norm=x=>x.reduce((a,b)=>a+b*b,0), sub=(a,b)=>a.map((x,i)=>x-b[i]);
const conj=(u,p)=>mul(mul(G[u],p),inv(G[u]));
const R=G.map((_,k)=>Array.from({length:3},(_,j)=>conj(k,G[3+2*j]).slice(1).map(x=>x/2)));
const act=(u,v,D)=>Array.from({length:9},(_,k)=>{
 const i=Math.floor(k/3),j=k%3;
 let r=0;
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)r+=R[u][a][i]*R[v][b][j]*D[3*a+b];
 return r;
});
let rng=47128;
const pick=(n)=>{rng=(Math.imul(1664525,rng)+1013904223)>>>0;return (rng>>>4)%n;};
const vec=()=>Array.from({length:9},()=>pick(11)-5);
const ip=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
let products=0,lipschitz=0,loops=0,haar=0;
for(let u=0;u<24;u++)for(let v=0;v<24;v++){
 const x=vec(),s=pick(24),t=pick(24);
 ok(norm(sub(act(u,v,act(s,t,x)),act(tables[u][s],tables[v][t],x)))===0,"product representation",u,v);
 products++;
 ok(norm(sub(act(u,s,x),act(v,s,x)))<=norm(sub(G[u],G[v]))*norm(x),"Lipschitz quaternion action",u,v);
 lipschitz++;
 let en=0;for(let z=0;z<24;z++)en+=norm(sub(x,act(z,v,x)));
 ok(en===48*norm(x),"one-sheet Haar screening independent of second sheet");haar++;
}
for(let t=0;t<640;t++){
 const n=3+pick(22),x=Array.from({length:n},vec);
 let a=id,b=id,E=0;
 for(let j=0;j<n;j++){
  const u=pick(24),v=pick(24);
  E+=norm(sub(x[j],act(u,v,x[(j+1)%n])));
  a=tables[a][u];b=tables[b][v];
 }
 ok(norm(sub(x[0],act(a,b,x[0])))<=n*E,"based-loop telescope",n);
 loops++;
}
const edges=[[0,1,e1],[1,2,e2],[3,4,id],[4,5,id],[0,3,id],[1,4,id],[2,5,id]];
function exactRank(A){
 A=A.map(r=>r.map(BigInt));
 let k=0;
 for(let j=0;j<A[0].length;j++){
  const r=A.findIndex((v,i)=>i>=k&&v[j]!==0n);
  if(r<0)continue;
  [A[k],A[r]]=[A[r],A[k]];
  for(let i=k+1;i<A.length;i++)if(A[i][j]!==0n){
   const u=A[i][j], v=A[k][j];
   for(let a=j;a<A[i].length;a++)A[i][a]=v*A[i][a]-u*A[k][a];
   const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
   const d=A[i].reduce((g,x)=>gcd(g,x),0n);if(d)A[i]=A[i].map(x=>x/d);
  }
  k++;
 }
 return k;
}
function gradient(same){
 const A=[];
 for(const[i,j,u]of edges)for(let a=0;a<9;a++){
  const t=Array(54).fill(0);t[9*i+a]=1;
  for(let b=0;b<9;b++)t[9*j+b]-=act(u,same?u:id,Array.from({length:9},(_,k)=>k===b?1:0))[a];
  A.push(t);
 }
 return A;
}
const Gdifferent=gradient(false),Gsame=gradient(true);
ok(exactRank(Gdifferent)===54,"two-sheet pinned fixture has no null vector");
const scalar=Array.from({length:54},(_,k)=>k%9%4===0?1:0);
ok(Gsame.every(r=>ip(r,scalar)===0)&&exactRank(Gsame)<54,"same-sheet scalar is an exact null vector");
let weights=0;
for(let j=0;j<200;j++){
 const x=Array.from({length:6},vec),d=[0,1,2,1,2,3];let a=0,b=0;
 for(const[i,k,u]of edges){
  const y=act(u,pick(24),x[k]),prod=ip(x[i],y);
  a+=4*(norm(x[i])+norm(x[k]))-(4*2**(d[i]-d[k])+4*2**(d[k]-d[i]))*prod;
  b+=4*norm(sub(x[i],y))-(d[i]===d[k]?0:2*prod);
 }
 ok(a===b,"weighted conjugation symmetric-part identity sent to exact integers");
 weights++;
}
console.log(JSON.stringify({products,lipschitz,loops,haar,weights,exactTwoSheetRank:54}));
