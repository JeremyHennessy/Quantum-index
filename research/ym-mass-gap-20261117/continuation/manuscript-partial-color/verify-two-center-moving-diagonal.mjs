import assert from 'node:assert/strict';
function compactModular(n,q,leafFirst){
 const B=n+1,D=B**3, shift=[1,B,B**2,0,0,0,D],X=[1,1,1,1,1,0,1],Y=[null,null,null,0,1,1,null];
 const all=[0,1,2,3,4,5],space=new Map();
 const term=i=>Y[i]===null?[shift[i],1]:[0,Y[i]];
 const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;};
 const fac=n=>{let f=1n;for(let i=2;i<=n;i++)f*=BigInt(i);return f;};
 function expand(edges){
   let p=new Map([[0,1n]]);
   for(const [x,y] of edges){
      const t=term(y),s=term(x),q=new Map();
      for(const [k,v] of p){
        if(X[x]*t[1])q.set(k+t[0],(q.get(k+t[0])??0n)+v);
        if(X[y]*s[1])q.set(k+s[0],(q.get(k+s[0])??0n)-v);
      }
      p=q;
   }
   return p;
 }
 function stackBasis(ids,deg,add){
   const left=Array(deg.length+1).fill(0);
   for(let j=deg.length-1;j>=0;j--)left[j]=left[j+1]+deg[j];
   if(left[0]%2)return;
   function walk(j,open,edges){
     if(open.length>left[j])return;
     if(j===ids.length){if(!open.length)add(edges);return;}
     for(let i=0;i<=Math.min(open.length,deg[j]);i++)
       walk(j+1,open.slice(0,open.length-i).concat(Array(deg[j]-i).fill(ids[j])),
         edges.concat(open.slice(open.length-i).map(v=>[v,ids[j]])));
   }
   walk(0,[],[]);
 }
 const M=65521n;function rankAdd(row){let a=new Map([...row].map(([i,v])=>[i,(v%M+M)%M]).filter(x=>x[1]));while(a.size){let k=Infinity;for(const i of a.keys())if(i<k)k=i;const p=space.get(k),b=a.get(k);if(!p){let z=1n,B=b,e=M-2n;for(;e;e>>=1n,B=B*B%M)if(e&1n)z=z*B%M;for(const [i,v]of a)a.set(i,v*z%M);space.set(k,a);return;}a.delete(k);for(const [i,v] of p)if(i!==k){const c=((a.get(i)??0n)-b*v)%M;if(c)a.set(i,c);else a.delete(i);}}}
 const k0=n-q;const left=[],right=[];for(let i=2;i<6;i++){left.push([0,i]);right.push([1,i]);}
 function addPair([i,j]){const deg=all.map(s=>s===i||s===j?n-k0:n);stackBasis(all,deg,ed=>rankAdd(expand(ed.concat(Array(k0).fill([i,j])))));}
 for(const edge of [...left,...right])addPair(edge);const arms=space.size;if(leafFirst)addPair([2,3]);const prior=space.size;addPair([0,1]);return {arms,prior,all:space.size};
}

const p=65521;const mod=x=>{const r=x%p;return r<0?r+p:r};
function ipow(x,n){let r=1;while(n){if(n&1)r=mod(r*x);x=mod(x*x);n>>=1;}return r;}
const C=(n,k)=>{let r=1;if(k<0||k>n)return 0;for(let i=1;i<=k;i++)r=r*(n+1-i)/i;return r};
function jetRank(q,r,ts){
 const ex=[];
 for(let t=0;t<=r;t++)for(let x=0;x<=q;x++)for(let y=0;y<=q;y++)ex.push([t,x,y]);
 const v=new Map();
 function add(row){
  for(let k=0;k<row.length;k++){
   if(!row[k])continue;const prev=v.get(k),l=row[k];
   if(prev){for(let j=k;j<row.length;j++)row[j]=mod(row[j]-l*prev[j]);}
   else {const u=ipow(l,p-2);for(let j=k;j<row.length;j++)row[j]=mod(row[j]*u);v.set(k,row);return;}
  }
 }
 for(const s of ts)for(let side=1;side<=2;side++)for(let u=0;u<q;u++)for(let w=0;w<q-u;w++)for(let free=0;free<=q;free++){
  add(ex.map(e=>e[3-side]!==free||e[0]<u||e[side]<w?0:mod(C(e[0],u)*C(e[side],w)*ipow(s,e[0]+e[side]-u-w))));
 }
 return ex.length-v.size;
}
let jetCases=0;
for(const ts of [[0,1,2],[1,3,5],[2,5,11]])for(let q=0;q<=5;q++){
 const expected=(q+1)*(q+2)/2;
 assert.equal(jetRank(q,2*q,ts),expected);jetCases++;
 if(q>0){assert.equal(jetRank(q,2*q-1,ts),0);jetCases++;}
 if(q>1){assert.equal(jetRank(q,2*q-2,ts),0);jetCases++;}
}
let evaluations=0;
for(const ts of [[0,1,4],[2,6,9],[3,5,7]]){
 const [a,b,c]=ts,d2=-(a+b+c),d1=a*b+a*c+b*c,d0=-a*b*c;
 for(let k=0;k<41;k++)for(const [c0,c1] of [[1,0],[0,1],[2,-3]]){
  const t=k-12, y=k%7-4, D=t**3+d2*t*t+d1*t+d0;
  const A=c1*t*t+(c1*d2-c0)*t;
  const B=c0*t*t+c1*d1*t+c1*d0;
  const E=(c0*d2-c1*d1)*t*t+(c0*d1-c1*d0)*t+c0*d0;
  assert.equal(A*t*y+B*(t+y)+E,D*(c0+c1*y));evaluations++;
 }
}
const dimension=(n,q)=>[(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,(q+1)**2+q*(q+1)*(2*q+1)/3];
const instances=[[4,0],[6,0],[10,1],[12,1],[16,2],[17,2],[22,3]];
const physical=[];
for(const [n,q] of instances){
 const [R,J]=dimension(n,q), bare=compactModular(n,q,false), plus=compactModular(n,q,true);
 assert.equal(plus.arms,8*R-12*J);
 assert.equal(bare.all-bare.prior,R);
 assert.equal(plus.all-plus.prior,R-J);
 physical.push({n,q,arms:plus.arms,rank9:bare.all,rank10:plus.all,centralAfterChord:R-J});
}
console.log(JSON.stringify({jetCases,evaluations,physical}));
