// Finite cubical curl support and exact quadratic Gaussian checks.
const p=1009, mod=a=>(a%p+p)%p;
function inv(a){let x=1,n=p-2;while(n){if(n&1)x=mod(x*a);a=mod(a*a);n>>=1;}return x;}
function reduce(A,n){
 const a=A.map(r=>r.map(mod)), piv=[];let k=0;
 for(let j=0;j<n&&k<a.length;j++){
  const q=a.findIndex((r,i)=>i>=k&&r[j]!==0);if(q<0)continue;
  [a[k],a[q]]=[a[q],a[k]];const s=inv(a[k][j]);a[k]=a[k].map(v=>mod(v*s));
  for(let i=0;i<a.length;i++)if(i!==k&&a[i][j]){
   const c=a[i][j];a[i]=a[i].map((v,l)=>mod(v-c*a[k][l]));
  }piv.push(j);k++;
 }return [a,piv];
}
const E=[],lookup=new Map(),F=[];
for(let v=0;v<16;v++)for(let i=0;i<4;i++)if(!(v>>i&1)){
 lookup.set(v*4+i,E.length);E.push([v,v+(1<<i)]);
}
for(let v=0;v<16;v++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(!(v>>i&1)&&!(v>>j&1)){
 const z=Array(E.length).fill(0);
 z[lookup.get(v*4+i)]=1; z[lookup.get((v+(1<<i))*4+j)]=1;
 z[lookup.get((v+(1<<j))*4+i)]=-1; z[lookup.get(v*4+j)]=-1;F.push(z);
}
const cols=reduce(F,E.length)[1],D=F.map(f=>cols.map(i=>f[i])), n=cols.length;
if(n!==17||F.length!==24)throw Error("wrong curl rank");
const dot=(a,b)=>mod(a.reduce((t,x,i)=>t+x*b[i],0));
const T=D[0].map((_,j)=>D.map(row=>row[j])), C=T.map(a=>T.map(b=>dot(a,b)));
const [IC,pivs]=reduce(C.map((r,i)=>r.concat(C.map((_,j)=>+(j===i)))),n);
if(pivs.length!==n)throw Error("singular Gram");
const I=IC.map(a=>a.slice(n)),P=D.map(r=>D.map(s=>dot(I.map(a=>dot(a,r)),s)));
let checks=0;
const test=(b,t)=>{if(!b)throw Error(t);checks++;};
for(let i=0;i<24;i++)for(let j=0;j<24;j++)test(dot(P[i],P.map(r=>r[j]))===P[i][j],"projection");
let seed=17;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed;}
for(let a=0;a<3000;a++){
 const set=F.map((_,i)=>i).filter(()=>((rnd()>>>20)%8)<5);
 test(reduce(set.map(i=>D[i]),n)[1].length===reduce(set.map(i=>set.map(j=>P[i][j])),set.length)[1].length,"support rank");
}
const g=(n)=>n%2?0:n<=0?1:(n-1)*g(n-2);
for(let i=0;i<9;i++)for(let j=0;j<9;j++)for(let m=-4;m<=4;m++){
 let close=0;const choose=(n,k)=>k<0||k>n?0:k===0||k===n?1:choose(n-1,k)+choose(n-1,k-1);
 for(let x=0;x<=i;x++)for(let y=0;y<=j;y++)close+=choose(i,x)*choose(j,y)*m**(i+j-x-y)*g(x+y);
 let rhs=0;
 for(let x=0;x<=i+j;x++)rhs+=choose(i+j,x)*m**(i+j-x)*g(x);
 let reflected=0; for(let x=0;x<=i+j;x++)reflected+=choose(i+j,x)*(-m)**(i+j-x)*g(x);
 test(close===rhs&&rhs===(-1)**(i+j)*reflected,"Gaussian moment parity");
}
console.log(checks+" exact curl and Wick identities");
