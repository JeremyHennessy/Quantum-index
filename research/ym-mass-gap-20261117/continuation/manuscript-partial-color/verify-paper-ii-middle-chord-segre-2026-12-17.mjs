import assert from 'node:assert/strict';
let verified=0;
const same=(x,y,...m)=>{assert.equal(x,y,JSON.stringify(m));++verified;};
const choose=(n,k)=>{let x=1;if(k<0||k>n)return 0;for(let i=1;i<=k;i++)x=x*(n-i+1)/i;return Math.round(x);};
const polyRank=(cols,prime)=>{
 const mod=x=>((x%prime)+prime)%prime;
 const inv=x=>{let a=1,k=prime-2;while(k){if(k&1)a=a*x%prime;x=x*x%prime;k>>=1}return a};
 const pivot=new Map();
 for(const c of cols){
  const v=new Map();
  for(const [row,x] of c){const y=mod((v.get(row)||0)+x);if(y)v.set(row,y);else v.delete(row);}
  while(v.size){
   const i=Math.min(...v.keys()),a=v.get(i),old=pivot.get(i);
   if(!old){const y=inv(a);for(const [j,x] of v)v.set(j,mod(x*y));pivot.set(i,v);break;}
   for(const [j,x] of old){const y=mod((v.get(j)||0)-a*x);if(y)v.set(j,y);else v.delete(j);}
  }
 }
 return pivot.size;
};
const ID=(b,d,z)=>b*10000+d*100+z;
const at=(l,w)=>l.get(w)||[];
const group=(l,w,c)=>{if(c.length){if(!l.has(w))l.set(w,[]);l.get(w).push(c);}};
function graded(u,v,p,e){
 const basis=new Map(),rel=new Map();
 for(let b=0;b<=u;b++)for(let d=0;d<=v;d++)for(let z=0;z<e;z++)
  basis.set(b+d+z,(basis.get(b+d+z)||0)+1);
 if(v>=p)for(let b=0;b<=u;b++)for(let d=0;d<=v-p;d++)for(let z=0;z<e;z++){
  group(rel,b+d+z+p,[[ID(b,d+p,z),1]]);
  const L=[];
  for(let j=0;j<=p&&z+j<e;j++)L.push([ID(b,d+p-j,z+j),choose(p,j)*(-1)**j]);
  group(rel,b+d+z+p,L);
 }
 return {basis,rel};
}
function observed(p,u,v,e,prime=1009){
 const A=graded(u-1,v-1,p,e),B=graded(u,v,p,e),added=new Map(),ans=new Map();
 for(let b=0;b<u;b++)for(let d=0;d<v;d++)for(let z=0;z<e;z++)
  group(added,b+d+z+1,[[ID(b,d+1,z),1],[ID(b+1,d,z),-1]]);
 for(let j=0;j<=u+v+e;j++){
  const start=(A.basis.get(j-1)||0)-polyRank(at(A.rel,j-1),prime);
  const present=polyRank([...at(B.rel,j),...at(added,j)],prime)-polyRank(at(B.rel,j),prime);
  if(start-present)ans.set(j,start-present);
 }
 return ans;
}
function expected(p,u,v,e){
 const m=v-p+1,r=p-m,d=Math.max(0,e-(2*m-1)),out=new Map();
 for(let i=1;i<=u;i++)
  for(let j=i<=r?Math.max(0,d-2*i):0;j<d;j++){
   const w=p+m-1+i+j;out.set(w,(out.get(w)||0)+1);
  }
 return out;
}
function equiv(A,B){return JSON.stringify([...A].sort((a,b)=>a[0]-b[0]))===JSON.stringify([...B].sort((a,b)=>a[0]-b[0]));}
let cases=0;
for(let p=1;p<=7;p++)for(let v=p;v<2*p;v++)for(let u=1;u<=4;u++)for(let e=1;e<=10;e++){
 const A=observed(p,u,v,e), B=expected(p,u,v,e);
 same(equiv(A,B),true,p,u,v,e,[...A],[...B]);cases++;
 const threshold=e>2*(v-p+1)-1;
 same(A.size>0,threshold,p,u,v,e);
}
same(equiv(observed(3,1,3,3),new Map([[4,1],[5,1]])),true);
let failures=0;
for(let e=1;e<=8;e++)for(let u=1;u<=4;u++)for(let v=2;v<=3;v++)
 if(!equiv(observed(2,u,v,e,2),expected(2,u,v,e)))failures++;
assert.ok(failures>0);
console.log(cases+' raw homogeneous chord ranks; '+verified+' checks; '+failures+' characteristic-two discrepancies to the characteristic-zero formula.');
