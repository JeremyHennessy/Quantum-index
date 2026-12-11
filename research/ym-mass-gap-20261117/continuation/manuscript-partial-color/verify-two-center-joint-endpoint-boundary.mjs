// Exact certificate for simultaneous chord endpoint removal at n=6q+4.
// Node, no packages. No numerical input and no large-q extrapolation.
const P=65521;
const mod=x=>(x%P+P)%P;
const inv=x=>{let a=1;for(let y=P-2;y;y>>=1,x=mod(x*x))if(y&1)a=mod(a*x);return a;};
function need(x,m){if(!x)throw Error(m)}
function count(M,s,j,k){
  const t=Math.max(0,Math.ceil((M-j-k)/2));
  return k<=M-2*s ? M-k+1-2*Math.max(0,s-t) : 2*t;
}
let peeling=0, enumerations=0, chartRanks=0;
for(let q=1;q<=132;q++){
  const s=q+1,M=4*q+2;
  for(let j=q;j<=M+q;j++){
    const H=M+q-j;
    for(let i=0;i<=H;i++){
      const k=Math.ceil(i/2);
      need(count(M,s,j,k)>H-i,"parallel diagonal peeling inequality");
      peeling++;
    }
  }
}
for(let q=0;q<=12;q++){
 const M=4*q+2;
 for(let j=0;j<=M+q;j++)for(let k=0;k<=M;k++){
  let C=0;
  for(let y=0;y<=M-k;y++){const x=y+k;
   C+= +(Math.abs(x+y-M)>j||(x>q&&x<M-q&&y>q&&y<M-q));
  }
  need(C===count(M,q+1,j,k),"exact discrete complement count");enumerations++;
 }
}
function rank(rows){
 const b=rows.map((r,i)=>[r.map(mod),i]);const cols=[];
 for(let j=0;j<rows[0].length;j++){
  const h=cols.length,a=b.findIndex(([r],i)=>i>=h&&r[j]!==0);if(a===-1)continue;
  [b[a],b[h]]=[b[h],b[a]];const p=b[h][0],v=inv(p[j]);for(let k=j;k<p.length;k++)p[k]=mod(p[k]*v);
  for(let i=h+1;i<b.length;i++){const r=b[i][0],u=r[j];if(u)for(let k=j;k<r.length;k++)r[k]=mod(r[k]-u*p[k]);}
  cols.push(j);
 }
 return {r:cols.length,cols,rows:b.slice(0,cols.length).map(x=>x[1])};
}
function chart(M,q,j){
 const pts=[];
 for(let x=0;x<=M;x++)for(let y=0;y<=M;y++)if(Math.abs(x+y-M)<=j&&(x<=q||x>=M-q||y<=q||y>=M-q))pts.push([x,y]);
 const D=M+j-q-1, mon=[];
 const pows=Array.from({length:M+1},(_,x)=>{const a=[1];for(let i=1;i<=D;i++)a.push(mod(a[i-1]*x));return a;});
 for(let d=0;d<=D;d++)for(let i=0;i<=d;i++)mon.push([i,d-i]);
 const A=pts.map(([x,y])=>mon.map(([i,j])=>mod(pows[x][i]*pows[y][j])));
 return pts.length-rank(A).r;
}
for(let q=0;q<=3;q++)for(let j=0;j<=5*q+2;j++){
 need(chart(4*q+2,q,j)===(q===0&&j===1?1:0),"independent moment rank of small support");chartRanks++;
}
const cuts=[];
for(let c=0;c<2;c++)for(let d=2;d<6;d++)cuts.push([c,d]);
cuts.push([2,3],[0,1]);
const minors=[],br=(A,i,j)=>A[i][0]*A[j][1]-A[i][1]*A[j][0];
for(let x=0;x<=4;x++)for(let y=0;y<=4;y++)for(let z=0;z<=4;z++){
 const v=[[1,x],[1,y],[1,z],[1,0],[1,1],[0,1]],row=[];
 for(const [i,j] of cuts){
  const [a,b,c,d]=[0,1,2,3,4,5].filter(k=>k!==i&&k!==j);
  const X=br(v,a,b)*br(v,c,d),Y=br(v,a,c)*br(v,b,d),B=br(v,i,j)**4;
  for(let r=0;r<=4;r++)row.push(B*X**r*Y**(4-r));
 }minors.push(row);
}
const rr=rank(minors);
need(rr.r===35,"physical n=4 rank");
function bareiss(X){
 let sign=1n,den=1n;X=X.map(r=>r.map(BigInt));const n=X.length;
 for(let k=0;k<n-1;k++){
  const i=X.findIndex((r,j)=>j>=k&&r[k]!==0n);if(i<0)return 0n;
  if(i!==k){[X[i],X[k]]=[X[k],X[i]];sign=-sign;}
  const p=X[k][k];
  for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){
   const d=X[i][j]*p-X[i][k]*X[k][j];
   need(d%den===0n,"fraction-free determinant exact division");
   X[i][j]=d/den;
  }
  for(let i=k+1;i<n;i++)X[i][k]=0n;
  den=p;
 }
 return sign*X[n-1][n-1];
}
const d=bareiss(rr.rows.map(i=>rr.cols.map(j=>minors[i][j])));
need(d!==0n&&d%BigInt(P)!==0n,"nonzero exact physical minor");
console.log(JSON.stringify({peeling,enumerations,chartRanks,q0Rank:rr.r,q0Minor:d.toString(),q0Residue:d%BigInt(P)+""}));
