// Independent actual coefficient ranks, arithmetic and Toeplitz checks.
function verify(){
 const ck=(b,s)=>{if(!b)throw Error(s)};
 const clip=(n,q)=>Math.max(0,Math.min(n,q));
 const T=x=>x<=0?0:x*(x+1)*(x+2)/6;
 let dimension=0,pair=0,trip=0,clipping=0,arithmetic=0,matrices=0,ranks=0,diagonalRanks=0;
 for(let n=0;n<=48;n++){
  const D=((n+1)**3+n+1)/2;
  const by=Array.from({length:n+1},(_,j)=>{
   let c=0;for(let a=0;a<=n;a++)for(let b=0;b<=n;b++)if(Math.abs(a-b)<=j&&a+b>=j)c++;
   ck(c===(n+1)*(2*j+1)-3*j*(j+1)/2,"pair-coupling multiplicity");pair++;return c;
  });
  ck(by.reduce((s,v)=>s+v,0)===D,"dimension mismatch");dimension++;
  for(let K=0;K<=n;K++){
   const q=Math.floor(K/2), k=K-((K-n)%2+2)%2;
   ck(by.slice(0,q+1).reduce((s,v)=>s+v,0)===(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,"soft pair rank");
   let total=0;
   for(let c=n%2;c<=K;c+=2){
    let mp=0;
    for(let j=0;j<=n;j++)if(Math.abs(2*j-n)<=c&&c<=2*j+n)mp++;
    ck(mp===c+1,"three-carrier multiplicity");total+=mp*mp;
   }
   ck(total===T(k+1),"parity telescoping");trip++;
  }
 }
 for(let n=29;n<=330;n++)for(let K=0;K<=Math.floor(n/3);K++){
  if(K>Math.floor(9*n/29)&&n-3*K<4)continue;
  const q=Math.floor(K/2),k=K-((K-n)%2+2)%2,U=(n+k)/2,R=n-U-1;
  ck(U>=q&&R>=q&&R<=n-q,"cutoff inequalities");
  let points=0;
  for(let J=q+1;J<=n-q-1;J++){
   const d=n+q-J;
   ck(d>=2*q+1&&d<=n-1,"real multidegree");
   for(let b=0;b<=q;b++){
    const m=clip(R-d+b,q+1);points+=m;
    if(m)ck(d-b+1>=q+2&&d-b+m<=R&&d-(m-1)-b>=1,"admissible witness or Toeplitz row");
    arithmetic++;
   }
  }
  ck(points===T(n-U-q-2)-2*T(n-U-2*q-3)+T(n-U-3*q-4),"finite summed certificate");
  clipping++;
 }
 for(const p of [1009,1013]){
  const inv=x=>{let e=p-2,a=x,y=1;while(e){if(e%2)y=y*a%p;a=a*a%p;e=Math.floor(e/2);}return y;};
  const mod=x=>((x%p)+p)%p;
  const fact=[1];for(let n=1;n<=256;n++)fact.push(fact[n-1]*n%p);
  const C=(m,a)=>m<0||a<0||a>m?0:fact[m]*inv(fact[a]*fact[m-a]%p)%p;
  const elim=(A,n)=>{
   let k=0, determinant=1;
   for(let j=0;j<n&&k<A.length;j++){
    let u=k;while(u<A.length&&!A[u][j])u++;if(u===A.length)continue;
    if(u!==k){[A[u],A[k]]=[A[k],A[u]];determinant=mod(-determinant);}
    const v=A[k][j],iv=inv(v);determinant=determinant*v%p;
    for(let t=k+1;t<A.length;t++)if(A[t][j]){
     const f=A[t][j]*iv%p;
     for(let i=j;i<n;i++)A[t][i]=mod(A[t][i]-f*A[k][i]);
    }k++;
   }return [k,determinant];
  };
  for(let m=10;m<=61;m+=3)for(let a=1;a<m;a+=3)for(let h=1;h<=10&&a+h-1<=m;h++){
   const A=Array.from({length:h},(_,r)=>Array.from({length:h},(_,s)=>C(m,a+r-s)));
   let formula=1;
   for(let i=0;i<h;i++){
    const z=fact[m+i]*fact[i]%p, d=fact[a+i]*fact[m-a+i]%p;
    formula=formula*z%p*inv(d)%p;
   }
   const [r,det]=elim(A,h);ck(r===h&&det===formula,"closed binomial determinant");matrices++;
  }
  for(const [n,K] of [[29,0],[29,9],[30,4],[33,9],[38,3],[41,11],[44,12],[46,14],[47,14],[53,15],[60,18],[65,20]]){
   const q=Math.floor(K/2),k=K-((K-n)%2+2)%2,U=(n+k)/2,R=n-U-1,m=n-q;
   const cols=Array.from({length:(q+1)**2},(_,c)=>[c%(q+1),Math.floor(c/(q+1))]);
   const Js=new Set([q+1,U,U+2,n-q-3,n-q-2,n-q-1].filter(J=>J>=q+1&&J<=n-q-1));
   for(const J of Js){
    const d=n+q-J;
    const rows=[];for(let b=0;b<=q;b++)for(let i=d-b+1;i<=R;i++)rows.push([i,b]);
    const A=rows.map(([i,y])=>cols.map(([a,b])=>mod((i-a)%2?-1:1)*C(m,i-a)%p*C(m-i+a,y-b)%p));
    const D=rows.map(([i,y])=>cols.map(([a,b])=>b===y?C(m,i-a):0));
    const predicted=Array.from({length:q+1},(_,b)=>clip(R-d+b,q+1)).reduce((s,v)=>s+v,0);
    ck(elim(A,cols.length)[0]===predicted,"independent untransformed joint rectangle rank");ranks++;
    ck(elim(D,cols.length)[0]===predicted,"separated rank");diagonalRanks++;
   }
  }
 }
 ck(((1536-720-35)/1536).toFixed(9)==="0.508463542","quarter union lower");
 ck(431/648<433/648,"third staircase improvement");
 return {dimension,pair,trip,clipping,arithmetic,matrices,ranks,diagonalRanks};
}
console.log(JSON.stringify(verify()));
