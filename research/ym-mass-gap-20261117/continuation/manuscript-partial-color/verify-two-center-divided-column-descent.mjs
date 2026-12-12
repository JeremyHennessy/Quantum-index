import assert from "node:assert/strict";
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

const P=65521,mod=n=>((n%P)+P)%P;
function pow(n,k){let v=1;for(;k;k>>=1,n=mod(n*n))if(k&1)v=mod(v*n);return v;}
function raising(q,N){
 const s=q+1, cols=(q+1)*(N+1);
 if(N<s)return [cols,0,cols];
 function C(n,k){let a=1;for(let i=1;i<=k;i++)a=mod(mod(a*(n+1-i))*pow(i,P-2));return a;}
 function fall(n,k){if(k>n)return 0;let a=1;for(let i=0;i<k;i++)a=mod(a*(n-i));return a;}
 let rank=0;
 for(let weight=0;weight<=q+N;weight++){
  const mat=new Map();
  for(let i=0;i<=q;i++){
   const j=weight-i;if(j<0||j>N)continue;
   const r=Array(q+s+1).fill(0);
   for(let h=0;h<=s;h++){
    if(j<h||N-j<s-h)continue;
    r[i+h]=mod(mod(C(s,h)*fall(j,h))*fall(N-j,s-h));
   }
   for(let k=0;k<r.length;k++){
    if(!r[k])continue;
    if(mat.has(k)){const z=r[k],old=mat.get(k);for(let a=k;a<r.length;a++)r[a]=mod(r[a]-z*old[a]);}
    else{const c=pow(r[k],P-2);for(let a=k;a<r.length;a++)r[a]=mod(r[a]*c);mat.set(k,r);rank++;break;}
   }
  }
 }
 return [cols,rank,cols-rank];
}
const rows=[];
for(let q=0;q<=14;q++)for(const r of [0,1,2]){
 const N=2*q+r;
 const [cols,rank,kernel]=raising(q,N);
 assert.equal(kernel,r===0?q+1:0);
 rows.push([q,N,cols,rank,kernel]);
}
const physical=[];
for(const [n,q,ten] of [[4,0,true],[9,1,true],[14,2,false],[15,2,true]]){
 const R=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3,D=((q+1)**3+q+1)/2;
 const a=compactModular(n,q,false);
 assert.equal(a.arms,8*R-12*J);assert.equal(a.all,9*R-12*J);
 let rank10=null;
 if(ten){rank10=compactModular(n,q,true).all;assert.equal(rank10,10*R-17*J+2*D);}
 physical.push([n,q,a.arms,a.all,rank10]);
}
console.log(JSON.stringify({direct_raising_checks:rows.length,monomial_columns:rows.reduce((s,r)=>s+r[2],0),highest_weight_boundary_control:rows.filter(r=>r[4]>0).length,physical}));
