import assert from 'node:assert/strict';
const prime=1009;
const mod=x=>(x%prime+prime)%prime;
function inv(x){let r=1;for(let k=prime-2;k;k>>=1){if(k&1)r=r*x%prime;x=x*x%prime}return r}
function bin(n,k){let t=1;for(let i=1;i<=k;i++)t=t*(n-i+1)/i;return t}
function mons(D,S,out,i=0,row=[]){if(S<0||D.some(d=>d<0))return;if(i===D.length){if(S===0)out(row);return}for(let k=0;k<=Math.min(S,D[i]);k++)mons(D,S-k,out,i+1,[...row,k]);}
function cspace(D,S,spec){const m=new Map;mons(D,S,x=>m.set(x.join(','),m.size));const piv=[];
 function add([i,j,p]){
  const d=D.map((v,n)=>v-((n===i||n===j)?p:0));
  mons(d,S-p,x=>{
   const v=new Uint16Array(m.size); for(let k=0;k<=p;k++) {const r=x.slice();r[i]+=k;r[j]+=p-k;v[m.get(r.join(','))]=mod((k%2?-1:1)*bin(p,k));}
   for(let n=0;n<v.length;n++){if(v[n]===0)continue;if(!piv[n]){const a=inv(v[n]);for(let j=n;j<v.length;j++)v[j]=v[j]*a%prime;piv[n]=v;return}const a=v[n],w=piv[n];for(let j=n;j<v.length;j++)v[j]=mod(v[j]-a*w[j]);}
  })
 }
 for(const s of spec)add(s);
 return {add,dim:()=>m.size-piv.filter(Boolean).length}
}
function count(D,S){let n=0;mons(D,S,()=>n++);return n}
let grades=0,lowerInactive=0,nonzero=0,checked=0,singletTotal=0;
const tuples=[[2,2,2,2,2,2],[2,3,1,2,2,3],[3,2,2,2,3,1],[3,3,2,3,3,2],[4,3,3,2,2,3],[3,4,2,3,3,3],[4,4,3,3,3,4],[4,3,4,2,1,3]];
for(const [a,b,m,n,p,q] of tuples){
 const limit=m+n-Math.max(a-p+1,b-q+1);
 for(let h=0;h<limit;h++)for(let u=1;u<=3;u++)for(let v=1;v<=p+q+1;v++){
  const D=[a,b,u,h,v], E=[a,b,u-1,h,v-1];
  const G=[[0,3,m],[1,3,n],[0,4,p],[1,4,q]];
  const active=v>=Math.max(p,q)&&v<p+q;
  const res=[a-p,b-q,h,u+v-p-q],resTot=res.reduce((r,x)=>r+x,0);
  const T=D.reduce((r,x)=>r+x,0);
  let invCount=0,expectedInv=0;
  for(const w of new Set([T%2,T%2+2,T])){
   const S=(T-w)/2, B=cspace(D,S,G), A=cspace(E,S-1,G);
   const before=B.dim();
   B.add([2,4,1]);
   const got=A.dim()-before+B.dim(),want=active?count(res,(resTot-w)/2):0;
   assert.equal(got,want,JSON.stringify({a,b,m,n,p,q,h,u,v,w}));checked++;
   if(w===0){invCount+=got;expectedInv+=want}if(w===2){invCount-=got;expectedInv-=want}
  }
  assert.equal(invCount,expectedInv);grades++;
  if(v<Math.max(p,q))lowerInactive++;
  if(active&&res[3]>=0)nonzero++;
  singletTotal+=invCount;
 }
}
console.log(JSON.stringify({grades,lowerInactive,nonzero,checked,singletTotal}));
