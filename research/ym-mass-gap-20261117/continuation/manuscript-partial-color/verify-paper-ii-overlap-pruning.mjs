// Independent bracket-coordinate lower ranks and exact overlap-pruning geometry.
// No Segre presentation or stored pivot table is used.
const P=65521, mod=x=>((x%P)+P)%P, chk=(b,s)=>{if(!b)throw Error(s)};
function inv(x){let y=1;for(let k=P-2;k;k>>=1,x=mod(x*x))if(k&1)y=mod(y*x);return y}
const E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[0,1],[2,3]];
const dis=(a,b)=>a.every(i=>!b.includes(i));
const matches=[[2,7,9],[3,6,9]];
const outer=new Set([0,1,4,5,8]);
let masks=0,particulars=0;
for(let mask=0;mask<1024;mask++){
 const use=i=>Boolean(mask&(1<<i)), pairs=[];
 for(let i=0;i<10;i++)if(use(i))for(let j=i+1;j<10;j++)if(use(j)&&dis(E[i],E[j]))pairs.push([i,j]);
 const live=pairs.filter(([i,j])=>!outer.has(i)&&!outer.has(j)), triangles=matches.filter(t=>t.every(use));
 chk(live.every(([i,j])=>matches.some(t=>t.includes(i)&&t.includes(j))),"external pruning removes all other pairs");
 const incid=live.map(([i,j])=>{const a=new Float64Array(10);a[i]=1;a[j]=P-1;return a});
 function rnk(cols){const piv=[];let r=0;for(const v of cols){
  for(let i=v.length-1;i>=0;i--){const x=v[i];if(!x)continue;
   const w=piv[i];if(w){for(let j=0;j<=i;j++)v[j]=mod(v[j]-x*w[j]);}
   else{const a=inv(x);for(let j=0;j<=i;j++)v[j]=mod(v[j]*a);piv[i]=v;r++;break;}
  }
 }return r;}
 chk(live.length-rnk(incid)===triangles.length,"pruned scalar graph cycles");masks++;
}
function binom(n,k){if(k<0||k>n)return 0;let a=1;for(let i=1;i<=k;i++)a=a*(n-i+1)/i;return a}
for(let n=3;n<=38;n++){
 for(let q=0;q<=Math.floor((n-2)/3);q++){
  let cols=[];
  for(let x of [2,5,9])for(let j=0;j<=q;j++){
   const v=new Float64Array(n+1);
   for(let k=0;k<=n-q;k++)v[j+k]=mod(binom(n-q,k)*(Number(BigInt(P-x)**BigInt(k)%BigInt(P))));
   cols.push(v);
  }
  const piv=new Map();
  for(let a of cols){for(let i=n;i>=0;i--){let x=a[i];if(!x)continue;
   if(piv.has(i)){const w=piv.get(i);for(let j=0;j<=i;j++)a[j]=mod(a[j]-x*w[j]);}
   else{const y=inv(x);for(let j=0;j<=i;j++)a[j]=mod(a[j]*y);piv.set(i,a);break;}
  }}
  chk(piv.size===3*(q+1),"three physical partner families attain the polynomial cap");particulars++;
 }
}
function* nc(degrees,i=0,stack=[],pairs=[]){
 if(i===6){if(!stack.length)yield pairs;return;}
 const d=degrees[i],left=degrees.slice(i+1).reduce((a,b)=>a+b,0);
 for(let c=0;c<=Math.min(d,stack.length);c++){
  const keep=stack.slice(0,stack.length-c), ns=keep.concat(Array(d-c).fill(i));
  if(ns.length>left)continue;
  const pe=stack.slice(stack.length-c).map(x=>[x,i]);
  yield* nc(degrees,i+1,ns,pairs.concat(pe));
 }
}
function physical(n,q){
 const b=n+1,w=[1,b,b*b],k=b*b*b,piv=new Map(),m=n-q;
 const z=[-1,-2,-2,0,1,2]; // 0=infinity, 1=0, 2=1, 3..5 affine variables
 function lin(i,j){
   if(i===0)return [[0,P-1]];
   if(i===1&&j===2)return [[0,1]];
   if(i===2)return [[w[z[j]],1],[0,P-1]];
   if(i===1)return [[w[z[j]],1]];
   return [[w[z[j]],1],[w[z[i]],P-1]];
 }
 function poly(p){let a=new Map([[0,1]]);for(const [i,j] of p){
   const v=new Map();for(const [a0,x] of a)for(const [b0,y] of lin(i,j)){
    const ix=a0+b0,h=mod((v.get(ix)||0)+x*y);if(h)v.set(ix,h);else v.delete(ix);
   }a=v;
 }return a;}
 let columns=0;
 for(const [i,j] of E){
   const d=Array(6).fill(n);d[i]=d[j]=q;
   for(const f of nc(d)){
    const p=poly(f.concat(Array(m).fill([i,j]))), a=new Float64Array(k);for(const [ii,x]of p)a[ii]=x;
    for(let ii=k-1;ii>=0;ii--){
      const x=a[ii];if(!x)continue;const t=piv.get(ii);
      if(t){for(let jj=0;jj<=ii;jj++)if(t[jj])a[jj]=mod(a[jj]-x*t[jj]);}
      else {const h=inv(x);for(let jj=0;jj<=ii;jj++)if(a[jj])a[jj]=mod(a[jj]*h);piv.set(ii,a);break;}
    }columns++;
   }
 }
 return [columns,piv.size]
}
const physicalCases=[[3,0,24,1],[5,1,111,7],[8,2,369,28],[10,2,576,1]],result=[];
for(const [n,q,want,H] of physicalCases){
 const D=((q+1)**3+q+1)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3,R=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2;
 const [cols,lb]=physical(n,q);
 chk(cols===10*R&&lb===want&&10*R-lb-17*J+2*D===H,"physical rank lower and analytic overlap debit");
 result.push({n,q,cols,rankLower:lb,defectAgainstExistingExactUpper:H});
}
console.log({masks,particulars,result});
