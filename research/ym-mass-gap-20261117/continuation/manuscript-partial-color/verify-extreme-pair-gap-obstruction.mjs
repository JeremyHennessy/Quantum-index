// Independent checks of the endpoint polynomial rank; no fit to the lift.
const pos=x=>Math.max(0,x);
const C=(n,k)=>{if(k<0||k>n)return 0n;let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v};
function requireThat(test,label){if(!test)throw Error(label)}
function rank(columns,rows,p){
 const basis=new Array(rows);let out=0;
 function mod(x){return (x%p+p)%p}
 function pow(x,y){let a=1;for(;y;y>>=1,x=x*x%p)if(y&1)a=a*x%p;return a}
 for(const co of columns){
   const v=co.slice();
   for(let j=0;j<rows;j++){
    if(!v[j])continue;
    if(basis[j]){const a=v[j];for(let k=j;k<rows;k++)v[k]=mod(v[k]-a*basis[j][k]);}
    else{const a=pow(v[j],p-2);for(let k=j;k<rows;k++)v[k]=mod(a*v[k]);basis[j]=v;out++;break;}
   }
 }
 return out;
}
let rankChecks=0, rawColumns=0, inverseChecks=0, firstBoundary=0, parameterChecks=0;
for(const p of [1009,1013]){
 for(let h=0;h<=14;h++)for(let d=1;d<=2*h+9;d++)for(let r=0;r<=Math.min(d-1,6);r++){
  const L=d+h+1,cols=[];
  for(let i=0;i<=h;i++){
   const a=Array(L).fill(0);a[d+i]=1;cols.push(a);
   cols.push(Array.from({length:L},(_,j)=>j<i?0:Number((C(d,j-i)*(j-i&1?-1n:1n)+BigInt(p))%BigInt(p)+BigInt(p))%p));
  }
  const image=rank(cols,L,p);
  const projection=rank(cols.map(c=>c.slice(r+1)),L-r-1,p);
  requireThat(image-projection===pos(h-d+r+2)-pos(h-d+1),`dimension ${h},${d},${r},${p}`);
  rankChecks++;rawColumns+=cols.length;
 }
}
// Independent exact negative-binomial residues at the two endpoints, then
// directly check the unique Bezout reconstruction for a constant target.
for(let d=1;d<=27;d++){
 const v=Array.from({length:d},(_,i)=>C(d+i-1,i));
 for(let k=0;k<d;k++){
  let sum=0n;
  for(let j=0;j<=k;j++)sum+=C(d,j)*(j&1?-1n:1n)*v[k-j];
  requireThat(sum===(k===0?1n:0n),'exact inverse coefficient');inverseChecks++;
 }
 for(let h=0;h<=31;h++){
  const first=d-1;
  requireThat((pos(h-d+2)-pos(h-d+1)===1)===(first<=h),'first forbidden degree');
  requireThat(v[first]>0n,'last inverse coefficient');
  firstBoundary++;
 }
}
// Actual chart: x=(alpha/D)X, 1-x=(gamma/D)Y. After
// X=1+gamma*t, Y=1-alpha*t, the two original high endpoint
// multipliers equal D^d*x^d and (-D)^d*(1-x)^d after b^d clears.
for(let A=-6;A<=6;A++)for(let b=-5;b<=6;b++){
 const a=BigInt(A*(1+b)+b),g0=BigInt(A*(1+b)-1),g=BigInt(b)*g0,D=a+g;
 if(a*g*D===0n)continue;
 for(let t=-4;t<=4;t++)for(let d=2;d<=10;d++){
  const X=1n+g*BigInt(t),Y=1n-a*BigInt(t),B=BigInt(b),H=X-Y;
  const U=1n-X,V=1n-Y,e=BigInt(d);
  requireThat(a*X+g*Y===D,'exact graph line');
  requireThat((B*V)**e*D**e===B**e*(a)**e*H**e,'left literal bracket factor');
  requireThat(U**e*D**e===B**e*(-g0)**e*H**e,'right literal bracket factor');
  parameterChecks++;
 }
}
console.log(JSON.stringify({rankChecks,rawColumns,inverseChecks,firstBoundary,parameterChecks}));
