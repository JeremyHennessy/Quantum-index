// Exact fixtures for the ten-pair physical descent (Node; no packages).
// The original noncrossing-basis physical rank generator is carried forward
// from verify-two-center-chord-opposing-jets.mjs, with a new explicit witness.
let clusterChecks=0,jetChecks=0,fullChecks=0,witnessChecks=0;
const check=(v,m)=>{if(!v)throw Error(m)};
const p=65521;
const M=a=>((a%p)+p)%p;
function power(x,k){let z=1;for(x=M(x);k;x=M(x*x),k>>=1)if(k&1)z=M(z*x);return z}
function inv(x){check(M(x)!==0,"pivot");return power(x,p-2)}
function choose(n,k){if(k<0||k>n)return 0;let a=1;for(let j=1;j<=k;j++)a=M(M(a*(n+1-j))*inv(j));return a}
function rank(cols){let z=new Map();for(const c of cols){const a=c.slice();for(let i=0;i<a.length;i++)if(a[i]){
 if(z.has(i)){const b=z.get(i),x=a[i];for(let j=i;j<a.length;j++)a[j]=M(a[j]-x*b[j]);}
 else{const y=inv(a[i]);for(let j=i;j<a.length;j++)a[j]=M(y*a[j]);z.set(i,a);break;}
}}return z.size}
for(let q=0;q<=20;q++)for(const extra of [5,6,8]){
 const n=6*q+extra,s=q+1,cols=[];
 // At collision the merged c,d block has the first 2s jets, not
 // two separately chosen bases at the same node. a,b are distinct nodes.
 for(let j=0;j<2*s;j++)cols.push(Array.from({length:n+1},(_,r)=>+(r===j)));
 for(const t of [2,3])for(let h=0;h<s;h++)cols.push(Array.from({length:n+1},(_,r)=>r<h?0:M(choose(n-h,r-h)*power(t,r-h))));
 check(rank(cols)===4*s,"merged cluster split with genuine away rows");clusterChecks++;
}
for(let q=1;q<=12;q++)for(let j=1;j<=q;j++)for(const extra of [5,9]){
 const n=6*q+extra,g=j,left=[{a:0,w:1}],right=[];
 // Represent evaluation at alpha=0 on the opposite corner by the
 // interpolation weights at distinct alpha=n-j+1,...,n.
 for(let i=0;i<j;i++){const a=n-i;let w=-1;
  for(let k=0;k<j;k++)if(k!==i)w=M(M(w*(-(n-k)))*inv(a-(n-k)));
  right.push({a,w});
 }
 const v=(r,u,v,w)=>r.reduce((t,c)=>M(t+M(M(c.w*choose(c.a,u))*choose(n-c.a,v))*choose(g,w)),0);
 check(v(left,0,0,0)===1&&v(right,0,0,0)===p-1,"genuine opposing singularities");
 for(let u=0;u<j;u++)for(let v0=0;v0<j-u;v0++)for(let w=0;w<j-u-v0;w++){
   check(M(v(left,u,v0,w)+v(right,u,v0,w))===0,"total singular jet cancels");
   check(u<=q&&v0<=q,"each singular monomial lies in both fixed families");jetChecks++;
 }
}
function physical(n,q,withWitness){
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
 for(const edge of [...left,...right])addPair(edge);
 const arms=space.size;
 if(withWitness){
   if(q!==1)throw Error("explicit obstruction fixture uses q=1");
   const A=[[0,5],[4,1]],B=[[4,0],[1,5]],additions=[[[2,5],[4,3]],[[3,5],[4,2]]],row=new Map();
   for(let j=0;j<n;j++){
     const edges=[...Array(k0).fill([2,3]),[0,1],...Array(n-1-j).fill(A).flat(),...Array(j).fill(B).flat()];
     for(const add of additions)for(const [e,z] of expand([...edges,...add]))row.set(e,(row.get(e)??0n)+z);
   }
   rankAdd(row);check(space.size===arms+1,"projective-local witness not in physical full arm sum");
 }
 addPair([2,3]);const prior=space.size;addPair([0,1]);return {arms,prior,all:space.size};
}
const cases=[[7,0],[9,0],[11,1],[15,1],[16,1],[18,2],[19,2],[24,3]];
for(const [n,q] of cases){
 const R=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2;
 const J=(q+1)**2+q*(q+1)*(2*q+1)/3;
 const D=((q+1)**3+q+1)/2;
 const w=q===1,g=physical(n,q,w);
 check(g.arms===8*R-12*J,"eight spokes");
 check(g.prior===9*R-16*J+2*D,"eight spokes and chord");
 check(g.all===10*R-17*J+2*D,"all ten cuts");
 fullChecks++;if(w)witnessChecks++;
}
console.log(JSON.stringify({clusterChecks,jetChecks,fullChecks,witnessChecks}));
