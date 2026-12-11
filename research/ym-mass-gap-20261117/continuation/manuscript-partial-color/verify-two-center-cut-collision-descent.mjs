import assert from 'node:assert/strict';
// Independent physical chart and exact determinant checks; no numerical extrapolation.
function compactModular(n,q){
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
 for(const edge of [...left,...right])addPair(edge);const arms=space.size;addPair([0,1]);return {arms,all:space.size};
}
function compactRationals(n,q){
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
 const k0=n-q;function add([i,j]){stackBasis(all,all.map(s=>s===i||s===j?q:n),ed=>rankAdd(expand(ed.concat(Array(k0).fill([i,j])))));}for(let i=2;i<6;i++){add([0,i]);add([1,i]);}const arms=space.size;add([0,1]);return [arms,space.size-arms];}

const dimension=(n,q)=>[(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,(q+1)**2+q*(q+1)*(2*q+1)/3];
const modCases=[[4,0],[6,0],[7,1],[8,1],[9,1],[10,1],[11,1],[12,1],[12,2],[13,2],[14,2],[15,2],[16,2],[17,2],[18,2],[19,3],[20,3]];
for (const [n,q] of modCases) {
 const [R,J]=dimension(n,q), z=compactModular(n,q);
 assert.deepEqual([z.arms,z.all-z.arms],[8*R-12*J,R]);
}
const exactCases=[[2,0,12,3],[3,0,20,3],[4,0,28,5],[5,1,93,17],[6,1,127,22],[7,1,160,29],[8,1,192,33],[10,1,256,41]];
for(const [n,q,arms,inc] of exactCases) assert.deepEqual(compactRationals(n,q),[arms,inc]);
const C=(n,k)=>{if(k<0||k>n)return 0n;let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n+1-j)/BigInt(j);return r;};
function det(A){
 A=A.map(x=>x.slice());let sg=1n,old=1n;
 for(let i=0;i+1<A.length;i++){
  let k=i;while(k<A.length&&!A[k][i])k++;if(k===A.length)return 0n;
  if(k!==i){[A[k],A[i]]=[A[i],A[k]];sg=-sg;}let p=A[i][i];
  for(let j=i+1;j<A.length;j++)for(let l=i+1;l<A.length;l++){
   const x=A[j][l]*p-A[j][i]*A[i][l];assert.equal(x%old,0n);A[j][l]=x/old;
  }old=p;for(let j=i+1;j<A.length;j++)A[j][i]=0n;
 }return sg*A.at(-1).at(-1);
}
let connector=0,collision=0;
for(let m=0;m<=24;m++)for(let t=0;t<=m;t++)for(let L=1;L<=7;L++){
 const d=det(Array.from({length:L},(_,i)=>Array.from({length:L},(_,j)=>C(m,t+i-j))));
 assert.ok(d>0n);connector++;
}
for(let q=0;q<=8;q++)for(let n=2*q+1;n<=4*q+14;n++){
 const L=q+1;
 const d=det(Array.from({length:L},(_,i)=>Array.from({length:L},(_,j)=>C(n-j,L+i-j))));
 assert.ok(d!==0n);collision++;
}
console.log(JSON.stringify({finiteFieldChartCases:modCases.length,rationalChartCases:exactCases.length,connectorPositiveMinors:connector,collisionUnitMinors:collision,controls:'n=3 q=0 loses connector rank; n=5 q=1 and n=6 q=1 also lose arm rank'}));
