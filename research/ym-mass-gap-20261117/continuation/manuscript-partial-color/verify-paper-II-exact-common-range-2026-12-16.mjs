// Exact arithmetic cross-checks, not a stand-in for the bracket proof.
const e=[[0,1],[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4]];
let count=0;
const req=(a,msg)=>{if(!a)throw Error(msg);count++;};
const degree=(s)=>{const d=[0,0,0,0,0,0];for(let i=0;i<11;i++)if(s&(1<<i)){d[e[i][0]]++;d[e[i][1]]++;}return d;};
const residual=(s,n,q)=>degree(s).map(x=>n-x*(n-q));
const feasible=r=>r.every(x=>x>=0)&&2*Math.max(...r)<=r.reduce((x,y)=>x+y,0);
function greedy(r){if(r.some(x=>x<0))return false;r=r.slice();while(true){r.sort((a,b)=>b-a);if(r[0]===0)return true;if(r[1]<=0)return false;r[0]--;r[1]--;}}
function dim(r){if(r.some(x=>x<0))return 0n;let p=[1n];for(const k of r){const a=Array(p.length+k).fill(0n);for(let i=0;i<p.length;i++)for(let j=0;j<=k;j++)a[i+j]+=p[i];p=a;}const m=(p.length-1)/2;return p[m]-(p[m-1]??0n);}
for(let n=1;n<=10;n++)for(let q=0;q<=n;q++)for(let s=0;s<2048;s++){
 const r=residual(s,n,q);req(feasible(r)===greedy(r),"independent socket matching");
}
for(let n=1;n<=45;n++)for(let q=0;q<=n;q++){
 req((dim(residual(2047,n,q))>0n)===(5*q>=4*n),"exact eleven threshold");
 req((dim(residual(2046,n,q))>0n)===(4*q>=3*n),"ten without common hub edge");
 for(let i=1;i<11;i++)req((dim(residual(2047^(1<<i),n,q))>0n)===(5*q>=4*n),"other ten-cut subfamilies");
}
for(let k=1;k<=12;k++){
 req(dim(residual(2047,5*k,4*k))===BigInt(k+1),"all-edge onset multiplicity");
 req(dim(residual(2046,4*k,3*k))===1n,"unique ten-edge onset ray");
}
function match(xs){if(!xs.length)return [[]];return xs.slice(1).flatMap(y=>match(xs.filter(x=>x!==xs[0]&&x!==y)).map(L=>[[xs[0],y],...L]));}
for(const matching of match([0,1,2,3,4,5])){
 const v=Array(64).fill(0);
 for(let bits=0;bits<8;bits++){let idx=0,sgn=1;matching.forEach(([i,j],k)=>{const b=(bits>>k)&1;idx|=1<<(b?i:j);sgn*=1-2*b;});v[idx]=sgn;}
 for(const h of [0,1])for(let i=0;i<64;i++){
  let v0=5*v[i];for(let j=0;j<6;j++)if(h!==j){const d=((i>>h)^(i>>j))&1;v0+=v[i^(d<<j)^(d<<h)];}
  req(v0===6*v[i],"operator star Casimir on product bonds");
 }
}
console.log(JSON.stringify({count}));
