
const assert=(t,m)=>{if(!t) throw Error(m);};
const pair=(i,j)=>[Math.min(i,j),Math.max(i,j)];
const disjoint=(a,b)=>a.every(i=>!b.includes(i));
const edges=[...[0,1].flatMap(i=>[2,3,4,5].map(j=>pair(i,j))),pair(0,1),pair(2,3)];
const faces=edges.flatMap((a,i)=>[[i],...edges.flatMap((b,j)=>j>i&&disjoint(a,b)?[[i,j],...edges.flatMap((c,k)=>k>j&&disjoint(a,c)&&disjoint(b,c)?[[i,j,k]]:[])]:[])]);
const bit=(M,j)=>!!(M&(1<<j));
const full=(1<<edges.length)-1;
const count=M=>[1,2,3].map(k=>faces.filter(F=>F.length===k&&F.every(i=>bit(M,i))).length);
for(const [M,b] of [[full,[10,17,2]],[full^(1<<4),[9,14,2]],[full^(1<<2),[9,13,1]]])
 assert(String(count(M))===String(b),"named original face count");
let checked=0, coreBearing=0, partial=0;
for(let J=0;J<=full;J++){
 const core=(J&255)===255&&bit(J,9);
 if(core) coreBearing++;else partial++;
 for(const F of faces) {
  if(F.length===2) assert(faces.filter(G=>G.length===3&&F.every(i=>G.includes(i))).length<=1,"double completion");
  // Exact integral simplex differential in each intersection piece.
  const active=F.filter(i=>bit(J,i)), k=active.length;
  for(let S=1;S<1<<k;S++){
   const out=new Map();
   let a=0;
   for(let i=0;i<k;i++)if(bit(S,i)){
    let b=0, T=S^(1<<i);
    for(let j=0;j<k;j++)if(bit(T,j)){
     const R=T^(1<<j);
     out.set(R,(out.get(R)||0)+((-1)**(a+b)));
     b++;
    }
    a++;
   }
   assert([...out.values()].every(v=>!v),"d^2");checked++;
  }
 }
}
assert(coreBearing===2&&partial===1022,"essential support");
const choose=(n,k)=>{let v=1;for(let i=1;i<=k;i++)v=v*(n+1-i)/i;return Math.round(v);};
const P=65521, mod=x=>((x%P)+P)%P;
const pow=(x,n)=>{let r=1;while(n){if(n&1)r=mod(r*x);x=mod(x*x);n>>=1;}return r;};
function fall(a,h){let r=1;for(let k=0;k<h;k++)r=mod(r*(a-k));return r;}
function rank(mat){
 const d=mat[0]?.length||0;let r=0;
 for(let j=0;j<d&&r<mat.length;j++){
  const k=mat.findIndex((v,i)=>i>=r&&v[j]);
  if(k<0)continue;
  [mat[r],mat[k]]=[mat[k],mat[r]];
  const p=pow(mat[r][j],P-2);
  for(let i=r+1;i<mat.length;i++)if(mat[i][j]){
   const w=mod(p*mat[i][j]);
   for(let l=j;l<d;l++) mat[i][l]=mod(mat[i][l]-w*mat[r][l]);
  }
  r++;
 }
 return r;
}
function derivative(p,r,s){
 let nullity=0,cols=0;
 for(let T=0;T<=p+r;T++){
  const a=Math.max(0,T-r),b=Math.min(T,p),m=Math.max(0,T-r+s),n=Math.min(T,p+s);
  const mat=[];
  for(let y=m;y<=n;y++){
   const row=[];
   for(let i=a;i<=b;i++){
    const j=T-i, l=y-i;
    row.push(l<0||l>s||l>j||s-l>r-j?0:mod(choose(s,l)*fall(j,l)*fall(r-j,s-l)));
   }
   mat.push(row);
  }
  nullity+=(b+1-a)-rank(mat);cols+=b+1-a;
 }
 return [nullity,cols];
}
let matrices=0,columns=0,negatives=0;
for(let q=1;q<=18;q++) {
 const s=q+1, n=5*q+4, N=n-2*s;
 for(const [p,r] of [[q,N],[q+s,N],[q,N-s],[q+s,n-s]]){
  const [z,c]=derivative(p,r,s);assert(z===0,"qualifying slot arrow");matrices++;columns+=c;
 }
 const [z,c]=derivative(q+s,N-1,s);assert(z===q+1,"sharp isolated below-boundary nullity");matrices++;columns+=c;negatives++;
}
function rankFormula(n,q,[s,j,d]){
 const R=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3,D=((q+1)**3+q+1)/2;
 return s*R-j*J+d*D;
}
assert(rankFormula(19,3,[9,14,2])===2062&&rankFormula(19,3,[9,13,1])===2072,"new boundary ranks");
console.log(JSON.stringify({subfamilies:1<<edges.length,partial,coreBearing,checked,matrices,columns,negatives}));
