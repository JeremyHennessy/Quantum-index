// Independent literal six-variable Plücker multiplication and full spectator CG check.
let checks=0;
const ok=x=>{if(!x)throw Error("assertion "+checks);checks++};
const positive=x=>Math.max(0,x);
function hil(q,c){
 if(q<0||c.some(x=>x<0))return 0;
 let cnt=0;
 for(let i=0;i<=c[0];i++)for(let j=0;j<=c[1];j++)if(0<=q-i-j&&q-i-j<=c[2])cnt++;
 return cnt;
}
function formula(D,M){
 const u=D.reduce((x,y)=>x+y,0);
 if(u%2)return [0,0,0];
 const ds=[[0,1],[0,2],[1,2]].map(([i,j])=>D[i]+D[j]-u/2);
 const h=(u/2-ds.reduce((x,y)=>x+Math.abs(y),0))/2;
 const caps=M.map((m,i)=>m-1-positive(ds[i]));
 if(h%1||h<0)return [0,0,0];
 const a=hil(h-1,caps),b=hil(h,caps);
 return [a,b,Math.max(0,a-b)];
}
function literal(D,M){
 const results=[];
 for(let a=0;a<M[0];a++)for(let b=0;b<M[1];b++)for(let c=0;c<M[2];c++){
  const x=D[2]-b-c,y=D[1]-a-c,z=D[0]-a-b;
  if(Math.min(x,y,z)>=0&&x+y+z===D[3])results.push([a,b,c,x,y,z]);
 }
 return results;
}
function rank(A,p){
 if(!A.length||!A[0].length)return 0;
 let i=0;
 for(let j=0;j<A[0].length&&i<A.length;j++){
  const k=A.findIndex((r,k)=>k>=i&&r[j]); if(k<0)continue;
  [A[k],A[i]]=[A[i],A[k]];
  for(let r=i+1;r<A.length;r++)if(A[r][j]){
   const x=A[r][j],d=A[i][j];for(let s=j;s<A[0].length;s++)A[r][s]=(A[r][s]*d-A[i][s]*x+p*p)%p;
  }
  i++;
 }
 return i;
}
function verify(D,M){
 const cols=literal(D.map(x=>x-1),M), rows=literal(D,M), loc=new Map(rows.map((r,i)=>[r.join(),i]));
 const A=rows.map(()=>Array(cols.length).fill(0));const [ac,bc,K]=formula(D,M);
 ok(ac===cols.length&&bc===rows.length);
 cols.forEach((c,i)=>{for(let k=0;k<3;k++){
  const n=c.slice();n[k]++;n[k+3]++;const z=loc.get(n.join());
  if(z!==undefined) A[z][i]=k===1?-1:1;
 }});
 for(const p of [10007,10009]){
  const clone=A.map(r=>r.map(x=>(x+p)%p));
  ok(cols.length-rank(clone,p)===K);
 }
}
for(let i=0;i<2048;i++){
 const D=[0,1,2,3].map(j=>((i*(7+2*j)+i*i*(j+3))>>(j+1))%15);
 const M=[1+i%6,1+(i>>3)%6,1+(i>>5)%6];
 verify(D,M);
}
let fixture;
for(let n=8;n<=64;n++){
 const q=Math.floor(n/8),m=n-q,M=[m,m,m];
 for(let k=n%2;k<=3*n;k+=2) ok(formula([n,n,n,k],M)[2]===0);
 const N=2*n;
 ok(formula([N,N,N,N],M)[2]===n-3*q-1);
 for(let d=0;d<=q;d++)for(let e=0;e<=q;e++){
  let count=0;
  for(let j=4*d;j<=2*N+4*d;j+=2)if(Math.abs(j-(N+4*e))<=N&&N<=j+N+4*e)count++;
  ok(count===N-2*Math.abs(d-e)+1);
  if(n===8&&d===0&&e===1){
   fixture=0;
   for(let k=0;k<=3*N;k+=2){
    let mult=0;
    for(let j=4*d;j<=2*N+4*d;j+=2)if(Math.abs(j-(N+4*e))<=k&&k<=j+N+4*e)mult++;
    fixture+=mult*formula([N,N,N,k],M)[2];
   }
   verify([16,16,16,16],M);
  }
 }
}
console.log(JSON.stringify({checks,example_r2_H1:fixture}));
