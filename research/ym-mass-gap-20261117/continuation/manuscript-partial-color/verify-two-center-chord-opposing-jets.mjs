// Verify the chord quotient and the exact finite-rank brackets (Node.js).
// The compactModular() generator is carried forward explicitly from
// verify-two-center-moving-diagonal.mjs; its new assertions test chord relations.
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



function saturation(n,q) {
  const p=65521, B=n+1, off=[1,B,B*B,0,0,0], x=[1,1,1,1,1,0], y=[1,1,1,1,0,1];
  const deg=[n,n,q,q,n,n], suffix=[0,0,0,0,0,0,0], piv=new Map;
  let total=0;
  const mod=t=>{const r=t%p;return r<0?r+p:r};
  const pow=(a,j)=>{let b=1;while(j){if(j&1)b=mod(b*a);a=mod(a*a);j>>=1}return b};
  function add(row){
    while(row.size){let k=Infinity;for(const j of row.keys())if(j<k)k=j;
      const a=row.get(k),old=piv.get(k);
      if(!old){const inv=pow(a,p-2);for(const [i,c] of row)row.set(i,mod(c*inv));piv.set(k,row);return;}
      row.delete(k);for(const [i,c] of old)if(i!==k){
        const v=mod((row.get(i)??0)-a*c);if(v)row.set(i,v);else row.delete(i);
      }
    }
  }
  function evaluate(edges){
    let row=new Map([[0,1]]);
    for(const [i,j] of edges){
       const next=new Map();
       for(const [t,d] of row) {
          if(x[i]&&y[j]){let a=t+off[j];next.set(a,mod((next.get(a)??0)+d))}
          if(x[j]&&y[i]){let a=t+off[i];next.set(a,mod((next.get(a)??0)-d))}
       }
       row=next;
    }
    total++;
    add(new Map([...row].filter(([i,b])=>{const u=i%B,v=Math.floor(i/B)%B;return b&&u>q&&u<n-q&&v>q&&v<n-q;})))
  }
  for(let j=5;j>=0;j--)suffix[j]=suffix[j+1]+deg[j];
  function loop(j,opened,edges){
    if(opened.length>suffix[j])return;
    if(j===6){if(!opened.length)evaluate(edges);return;}
    for(let a=0;a<=Math.min(deg[j],opened.length);a++){
      loop(j+1,[...opened.slice(0,opened.length-a),...Array(deg[j]-a).fill(j)],
        [...edges,...opened.slice(opened.length-a).map(i=>[i,j])]);
    }
  }
  loop(0,[],[]);
  const T=((q+1)**3+(q+1))/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3;
  return {n,q,total,rank:piv.size,sat:total-piv.size,lower:4*J-2*T};
}


function rootNullity(q,N){
 const p=65521,s=q+1,b=N+1,c=b*b, piv=new Map();
 const mod=t=>{const r=t%p;return r<0?r+p:r};
 const inv=(x,n=p-2)=>{let z=1;while(n){if(n&1) z=mod(z*x);x=mod(x*x);n>>=1;}return z;};
 const C=(n,k)=>{let x=1;for(let h=1;h<=k;h++)x=x*(n+1-h)/h;return x};
 const fall=(n,k)=>{if(k>n)return 0;let x=1;for(let i=0;i<k;i++)x=mod(x*(n-i));return x};
 const f=(k,u)=>mod(mod(C(s,u)*fall(k,u))*fall(N-k,s-u));
 const add=row=>{while(row.size){let i=Infinity;for(const j of row.keys())i=Math.min(i,j);const q=row.get(i),x=piv.get(i);
   if(!x){const t=inv(q);for(const [k,a] of row)row.set(k,mod(a*t));piv.set(i,row);return}
   row.delete(i);for(const [j,v] of x)if(j!==i){const d=mod((row.get(j)??0)-q*v);if(d)row.set(j,d);else row.delete(j)}
 }};
 for(let i=0;i<=q;i++)for(let j=0;j<=N;j++)for(let k=0;k<=N;k++){
    const row=new Map();
    for(let u=0;u<=s;u++)for(let v=0;v<=s;v++){
      const m=mod(f(j,u)*f(k,v)),r=(i+u+v)*c+(j-u)*b+k-v;
      if(m)row.set(r,mod((row.get(r)??0)+m));
    }add(row)
 }
 return(q+1)*(N+1)**2-piv.size;
}

let rootChecks=0, saturationChecks=0, physicalChecks=0;
for(let q=0;q<=5;q++)for(const N of [3*q+1,3*q+2,3*q+3]){
 assert.equal(rootNullity(q,N),N===3*q+1?q+1:0);rootChecks++;
}
const instances=[[5,0],[6,0],[8,0],[11,1],[12,1],[13,1],[17,2],[23,3]];
for(const [n,q] of [...instances,[29,4],[35,5],[41,6]]){
 const s=saturation(n,q),D=q*(q+1)*(q+2)/6;
 assert.equal(s.sat,2*(q+1)**3-D);
 assert.equal(s.sat-s.lower,D);
 saturationChecks++;
}
const selected=[...instances,[4,0],[10,1],[16,2],[22,3]];
for(const [n,q] of selected){
 const R=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3,T=((q+1)**3+q+1)/2;
 const r=compactModular(n,q,true);
 assert.equal(r.arms,8*R-12*J);
 assert.equal(R-r.prior+r.arms,4*J-2*T);
 assert.equal(r.all,10*R-17*J+2*T);
 if(n>=6*q+5)physicalChecks++;
}
console.log(JSON.stringify({rootChecks,saturationChecks,physicalChecks,extraBoundaryModularChecks:selected.length-physicalChecks}));
