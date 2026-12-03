import assert from 'node:assert/strict';
function exactLarge(n,K){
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
 function rankAdd(row){
   let a=new Map([...row].filter(x=>x[1]!==0n));
   while(a.size){
     let k=Infinity; for(const j of a.keys())k=Math.min(k,j);
     const prior=space.get(k);
     if(!prior){space.set(k,a);return;}
     const a0=a.get(k),b0=prior.get(k),d=gcd(a0,b0),v1=b0/d,v2=a0/d;
     a.delete(k);
     if(v1!==1n)for(const [j,v] of a)a.set(j,v1*v);
     for(const [j,v] of prior)if(j!==k){const w=(a.get(j)??0n)-v2*v;if(w)a.set(j,w);else a.delete(j);}
     let g=0n;for(const v of a.values()){g=gcd(g,v);if(g===1n)break;}
     if(g>1n)for(const [j,v] of a)a.set(j,v/g);
   }
 }
 const k0=Math.ceil((2*n-K)/2);
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
   const deg=all.map(s=>s===i||s===j?n-k0:n);
   const factors=Array(k0).fill([i,j]);
   stackBasis(all,deg,ed=>rankAdd(expand(ed.concat(factors))));
 }
 const pairRank=space.size;
 function covariants(trip,j){
   const out=[];
   stackBasis([...trip,6],[n,n,n,j],edges=>{
     const c=Array.from({length:j+1},()=>[]);
     for(const [key,v] of expand(edges))if(v)c[Math.floor(key/D)].push([key%D,v]);
     out.push(c);
   });
   return out;
 }
 for(let i=1;i<6;i++)for(let k=i+1;k<6;k++){
   const S=[0,i,k],T=all.filter(x=>!S.includes(x));
   for(let j=n%2;j<=K;j+=2){
     const F=covariants(S,j),G=covariants(T,j),w=Array.from({length:j+1},(_,r)=>(r%2?-1n:1n)*fac(r)*fac(j-r));
     for(const u of F)for(const v of G){
       const row=new Map();
       for(let t=0;t<=j;t++)for(const [a,x] of u[t])for(const [b,y] of v[j-t])
          row.set(a+b,(row.get(a+b)??0n)+w[t]*x*y);
       rankAdd(row);
     }
   }
 }
 return {pairRank,rank:space.size,D:(B**3+B)/2};
}
const cases=[[4,1,45,55,65],[6,1,75,80,175],[8,2,295,335,369],[10,2,420,515,671],[12,3,540,635,1105],[14,3,660,760,1695]];
for(const [n,K,p,r,D] of cases){
 const z=exactLarge(n,K);
 assert.equal(z.pairRank,p);assert.equal(z.rank,r);assert.equal(z.D,D);
 console.log([n,K,z.pairRank,z.rank,z.D-z.rank]);
}
