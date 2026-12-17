let checks=0;const ck=x=>{if(!x)throw Error("fixture "+checks);checks++};
for(let b=2n;b<=72n;b++)for(let a=1n;a<b;a++){const d=b+a,c=a-b;for(const [w,s] of [[2n*a,1n],[2n*b,-1n]]){ck((d-w)*s===-c);ck(s*d**3n===-c*(d*d+w*d+w*w)+s*w**3n)}ck(2n*d>=2n*b);}
const edges=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]];
const choose=(n,k)=>{let x=1;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return x};const mod=x=>((x%101)+101)%101;
for(let m=2;m<=15;m++)for(const size of [10,11]){
 const selected=edges.slice(0,size);
 const slots=selected.map(([a,b])=>a===0?b+":"+m:a+":"+(m-1)+","+b+":1");
 const all=selected.map(([a,b])=>{const arr=new Map();for(let j=0;j<=m;j++){
 if(!a&&j!==0) continue; const key=[[a,j],[b,m-j]].filter(([,e])=>e).map(([i,e])=>i+":"+e).join(",");arr.set(key,mod(choose(m,j)*(-1)**j));}return arr;});
 const M=slots.map(k=>all.map(v=>v.get(k)||0));let rank=0;for(let col=0;col<size;++col){const i=M.findIndex((r,ix)=>ix>=rank&&r[col]);if(i<0)continue;[M[rank],M[i]]=[M[i],M[rank]];const inv=Array.from({length:100},(_,j)=>j+1).find(j=>mod(j*M[rank][col])===1);for(let t=rank+1;t<size;t++){const q=mod(inv*M[t][col]);for(let j=col;j<size;j++)M[t][j]=mod(M[t][j]-q*M[rank][j]);}rank++;}ck(rank===size);ck(choose(m+4,4)-rank>=4);if(m===2)ck(15-rank===15-size);
}
if(checks!==12838)throw Error("check count");
console.log("PASS "+checks+" exact checks");
