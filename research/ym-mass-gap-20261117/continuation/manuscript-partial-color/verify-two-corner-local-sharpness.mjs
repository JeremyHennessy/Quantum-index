const P=1009, mod=x=>((x%P)+P)%P;
const pw=(x,n)=>{let a=1;for(;n;n>>=1,x=mod(x*x))if(n&1)a=mod(a*x);return a;};
let count=0,cases=0;
const ck=x=>{if(!x)throw Error('check failed');count++;};
function reduce(A){
 const n=A[0].length,piv=[];
 for(let c=0,r=0;c<n&&r<A.length;c++){
  let i=r;while(i<A.length&&!A[i][c])i++;if(i===A.length)continue;
  [A[i],A[r]]=[A[r],A[i]];
  const v=pw(A[r][c],P-2);
  for(let j=c;j<n;j++)A[r][j]=mod(A[r][j]*v);
  for(let k=0;k<A.length;k++)if(k!==r&&A[k][c]){
   const u=A[k][c];for(let j=c;j<n;j++)A[k][j]=mod(A[k][j]-u*A[r][j]);
  }
  piv.push(c);r++;
 }
 return piv;
}
for(let k=12;k<=18;k+=2)for(let b=3*k/2;b<=3*k/2+2;b++)
 for(let l=Math.floor(b/2);l<=k;l++){
  const e=2*l+2-b,d=2*l-k,n=2*(l+1);
  ck(e>=0&&d>=e&&2*d>=l);
  if(!e)continue;
  const bin=[1];for(let i=1;i<=b;i++)bin.push(mod(bin[i-1]*(b+1-i)*pw(i,P-2)));
  const coeff=(j,i)=>{let q=i-j%(l+1);return q<0||q>b?0:mod(bin[q]*((j<=l||((b-q)%2===0))?1:-1));};
  const L=Array.from({length:b},(_,i)=>Array.from({length:n},(_,j)=>coeff(j,i)));
  const piv=reduce(L);
  const free=Array.from({length:n},(_,j)=>j).filter(j=>!piv.includes(j));
  ck(free.length===e);
  const I=free.map(j=>Array.from({length:l+1},(_,i)=>mod(coeff(j,i+b)-piv.reduce((a,t,z)=>mod(a+coeff(t,i+b)*L[z][j]),0))));
  ck(reduce(I.map(a=>a.slice(0,e))).length===e);
  const S=Array.from({length:l-d+1},(_,i)=>Array.from({length:l+1},(_,j)=>+(j===d+i)));
  const pairs=[...I.flatMap(x=>I.map(y=>[x,y])),...I.flatMap(x=>S.map(y=>[x,y])),...S.flatMap(x=>I.map(y=>[x,y]))];
  const A=[];
  for(let x=0;x<l;x++)for(let y=0;y<l-x;y++) A.push(pairs.map(([a,b])=>mod(a[x]*b[y])));
  const defect=pairs.length-reduce(A).length;
  const cap=2*Array.from({length:e},(_,i)=>Math.min(k-l+1,i+1)).reduce((x,y)=>x+y,0);
  ck(l<k?defect===cap:defect<=cap+6);
  cases++;
 }
for(let l=1;l<=40;l++){
 const mon=new Set();
 for(let a=0;a<=l;a++)for(let b=0;b<=l-a;b++){let c=l-a-b;mon.add((a+c)+','+(b+c));}
 for(let a=0;a<=l;a++)for(let b=0;b<=l;b++)ck(mon.has(a+','+b)===(a+b>=l));
}
console.log(JSON.stringify({count,cases}));