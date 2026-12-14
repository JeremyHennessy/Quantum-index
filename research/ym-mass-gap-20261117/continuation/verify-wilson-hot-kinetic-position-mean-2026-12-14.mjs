function verify(){
let cases=0, scalars=0;
const check=(ok,s)=>{if(!ok)throw Error(s)};
const dot=(a,b)=>a.reduce((c,x,i)=>c+x*b[i],0);
function invert(M){
 const n=M.length,A=M.map((r,i)=>[...r,...Array.from({length:n},(_,j)=>+(j===i))]);
 for(let i=0;i<n;i++){
  let p=i;for(let j=i+1;j<n;j++)if(Math.abs(A[j][i])>Math.abs(A[p][i]))p=j;
  [A[p],A[i]]=[A[i],A[p]];
  const x=A[i][i];check(Math.abs(x)>1e-10,"singular pivot");
  for(let k=i;k<2*n;k++)A[i][k]/=x;
  for(let j=0;j<n;j++)if(j!==i){const d=A[j][i];for(let k=i;k<2*n;k++)A[j][k]-=d*A[i][k];}
 }
 return A.map(r=>r.slice(n));
}
for(const L of [3,4]){
 const n=L**3,r=3,N=n*r;
 const id=(x,y,z)=>((x+L)%L)+L*((y+L)%L)+L*L*((z+L)%L);
 const es=[];
 for(let z=0;z<L;z++)for(let y=0;y<L;y++)for(let x=0;x<L;x++){
  const v=id(x,y,z);for(const [d,w] of [id(x+1,y,z),id(x,y+1,z),id(x,y,z+1)].entries())es.push([v,w,d]);
 }
 for(let mode=0;mode<3;mode++){
  const rows=es.flatMap(([v,w,d],e)=>Array.from({length:3},(_,i)=>{
   const a=Array(N).fill(0);a[3*v+i]=1;
   let j=i,s=1;
   if(mode===1&&e%5===0){if(i<2){j=1-i;s=i===0?-1:1;}}
   if(mode===2){if((e+d)%4===0)j=(i+1)%3;else if((e+d)%4===1&&i<2){j=1-i;s=i===0?-1:1;}else if((e+d)%4===2&&i>0){j=3-i;s=i===1?-1:1;}}
   a[3*w+j]=-s;return a;
  }));
  const A=Array.from({length:N},()=>Array(N).fill(0));
  for(const a of rows){const idx=a.map((v,i)=>v?i:-1).filter(i=>i>=0);for(const i of idx)for(const j of idx)A[i][j]+=a[i]*a[j];}
  const basis=[];
  for(const row of rows){let a=[...row];for(const b of basis){const c=dot(a,b);a=a.map((v,i)=>v-c*b[i]);}const d=Math.sqrt(dot(a,a));if(d>1e-8)basis.push(a.map(x=>x/d));}
  if(mode<2)check(N-basis.length===(mode===0?3:1),"flat/reducible nullity");else check(basis.length===N,"nonflat full rank");
  const target=Array(rows.length).fill(0);
  const cols=Array.from({length:N},(_,j)=>rows.map(a=>a[j])), columnBasis=[];
  for(const col of cols){let a=[...col];for(const b of columnBasis){const c=dot(a,b);a=a.map((v,i)=>v-c*b[i]);}const d=Math.sqrt(dot(a,a));if(d>1e-8)columnBasis.push(a.map(x=>x/d));}
  check(columnBasis.length===basis.length,"column rank");
  for(let i=0;i<target.length;i++)target[i]=columnBasis.reduce((s,b)=>s+b[i]**2,0);
  for(const t of [0.04,0.3]){
   const G1=invert(A.map((a,i)=>a.map((v,j)=>v+(i===j?t:0))));
   const G2=invert(A.map((a,i)=>a.map((v,j)=>v+(i===j?2*t:0))));
   const G=G1.map((a,i)=>a.map((v,j)=>2*v-G2[i][j]));
   const g=Array.from({length:n},(_,v)=>[0,1,2].reduce((s,i)=>s+G[3*v+i][3*v+i],0));
   const q=Array.from({length:n},(_,v)=>3-[0,1,2].reduce((s,i)=>s+dot(A[3*v+i],G[3*v+i]),0));
   const qedge=rows.map(a=>{const i=a.findIndex(v=>v!==0), j=a.findIndex((v,k)=>v!==0&&k!==i);return G[i][i]+G[j][j]+2*a[i]*a[j]*G[i][j];});
   check(qedge.every((v,i)=>v<=target[i]+1e-9),"positive residual diagonal");
   check(Math.abs(target.reduce((x,y)=>x+y,0)-qedge.reduce((x,y)=>x+y,0)-(q.reduce((x,y)=>x+y,0)-(N-basis.length)))<1e-8,"zero removed in trace");
   for(const f of [Array(n).fill(1),Array.from({length:n},(_,x)=>Math.cos(2*Math.PI*x/L)),Array.from({length:n},(_,x)=>Math.sin(x*x+0.24))]){
    const lap=Array(n).fill(0);let left=0;
    for(const [e,[v,w]] of es.entries()){lap[v]+=f[v]-f[w];lap[w]+=f[w]-f[v];for(let a=0;a<3;a++)left+=(f[v]+f[w])/2*qedge[3*e+a];}
    const right=f.reduce((s,v,i)=>s+v*(3-q[i])-0.5*lap[i]*g[i],0);
    check(Math.abs(left-right)<1e-8,"weighted Green trace with signed probes");
    cases++;
   }
  }
 }
}
for(const L of [8,16,32,64,128]){
 const t=L**-2,d=Array.from({length:L},(_,k)=>4*Math.sin(Math.PI*k/L)**2);
 let tr=0,g=0;
 for(const x of d)for(const y of d)for(const z of d){const s=x+y+z;tr+=2*t*t/((s+t)*(s+2*t));g+=(s+3*t)/((s+t)*(s+2*t));}
 check(tr<8&&g/L**3<2,"scalar uniform scale");
 scalars++;
}
return {cases,scalars};
}
console.log(verify());
