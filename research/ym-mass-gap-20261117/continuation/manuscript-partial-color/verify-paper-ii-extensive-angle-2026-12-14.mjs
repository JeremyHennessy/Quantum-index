// Exact independent Casimir moments and literal Clebsch multiplicities.
const ck=(x,m)=>{if(!x)throw Error(m);};
function choose(n,k){if(k<0||k>n)return 0n;k=Math.min(k,n-k);let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-k+i)/BigInt(i);return a;}
const dim=(n,A,B,j)=>{let k=0;for(let l=Math.abs(A-B);l<=A+B;l+=2)if(Math.abs(n-l)<=j&&j<=n+l&&(n+l-j)%2===0)k++;return k;};
let moments=0,triangles=0,tails=0,contact=0;
for(let a=1;a<=25;a++)for(const b of new Set([a,a+1,2*a,2*a+1])){
  const D=BigInt(a+b+1)*choose(a+b,a);
  const weights=Array.from({length:a+1},(_,s)=>BigInt(b-a+2*s+1)*choose(a+b+1,a-s));
  const lam=weights.map((_,s)=>BigInt((b-a+2*s)*(b-a+2*s+2)));
  let v=weights.map((_,i)=>i===0?1n:0n), ps=weights.slice();
  for(let k=0;k<=a;k++){
    ck(D*v[0]===ps.reduce((x,y)=>x+y,0n),"independent spectral moment");
    moments++;
    v=v.map((_,i)=>{
      const d=BigInt(a*(a+2)+b*(b+2)+2*(a-2*i)*(-b+2*i));
      return d*v[i]+(i>0?BigInt(4*i*(b-i+1))*v[i-1]:0n)+(i<a?BigInt(4*(i+1)*(a-i))*v[i+1]:0n);
    });
    ps=ps.map((x,i)=>x*lam[i]);
  }
}
for(const n of [...Array.from({length:93},(_,k)=>k+8),256,257,1024,4096,16384]){
 const q=Math.floor(n/8),u=Math.floor(n/256),low=Math.ceil(n/3),high=Math.floor(n/2);
 ck(2*(n-q)>n,"adjacent disjointness");
 ck((u+1)*(high-low+1)>=Math.floor(n*n/3072),"extensive sequence");
 for(const s of new Set([0,Math.floor(u/2),u]))for(const d of new Set([0,Math.floor(q/2),q]))for(const e of new Set([0,Math.floor(q/2),q])){
   const j=n+2*s,A=n+2*d,B=n+2*e;
   ck(dim(n,A,B,j)>=high-low+1,"fixed spectator interval");
   ck(3*(n-s+1)>=2*n+s+1,"lower mass product");
   triangles++;
 }
 if(n<=256){let t=0n;
   for(let i=q+1;i<=n;i++) t+=BigInt(2*i+1)*choose(2*n+1,n-i);
   ck(t===BigInt(2*n+1)*choose(2*n,n-q-1),"exact telescoping pair tail");
   const K=2*q;ck(K+1<n,"same admitted parity");tails++;
 }
 // All complete-spectrum overlap ingredients are pair-local, not a bound for an eleven-cut Gram.
 ck(n-q>=1,"literal power");contact++;
}
console.log(JSON.stringify({moments,triangles,tails,degree:contact},null,2));