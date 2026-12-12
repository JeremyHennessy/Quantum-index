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

// Critical simultaneous endpoint support; characteristic-zero proof in the companion.
let peels=0, antidiag=0;
for(let q=2;q<=120;q++){
 const M=4*q+1,s=q+1;
 for(let j=0;j<=M+q;j++){
  if(j<q){assert.ok(2*j+2*q+1<=M+j-q-1);antidiag++;continue;}
  const A=M-j,H=A+q;
  for(let step=0;step<=H;step++){
   const k=Math.floor((step+1)/2),t=Math.max(0,Math.ceil((A-k)/2));
   const C=k<=M-2*s?M-k+1-2*Math.max(0,s-t):2*t;
   assert.ok(C>H-step,{q,j,k,step,C,H});peels++;
  }
 }
}
// At q=1 all upper ranks here are modular nonvanishing, all exceptional
// lower nullities are explicit characteristic-zero vanishing polynomials.
const P=65521, mod=x=>(x%P+P)%P;
function inverse(x){let ans=1,e=P-2;for(;e;e>>=1,x=mod(x*x))if(e&1)ans=mod(ans*x);return ans;}
function h1(j,x,y){
 const d=x-y;
 if(j===1)return d*(d*d-1)*(x*x+y*y-5*(x+y)+6);
 if(j===2)return 5*(10*y-17*y*y+8*y**3-y**4-10*x-6*x*y*y+17*x*x+6*x*x*y-8*x**3+x**4)+4*(x*y**3-x**3*y);
 if(j===3)return d*(d*d-1);
 if(j===4)return d*(x+y-5);
 throw Error("not an exceptional isotype");
}
const local=[];
for(let j=0;j<=6;j++){
 const H=6-j,es=[],zeros=[],support=[];
 for(let a=0;a<=Math.min(5,H);a++)for(let b=0;b<=Math.min(5,H-a);b++)es.push([a,b]);
 for(let x=0;x<=5;x++)for(let y=0;y<=5;y++)(Math.abs(x+y-5)<=j&&(Math.min(x,y)<=1||Math.max(x,y)>=4)?support:zeros).push([x,y]);
 const rows=new Map();
 for(const [x,y] of zeros){
  const r=es.map(([a,b])=>mod(x**a*y**b));
  for(let i=0;i<r.length;i++)if(r[i]){
   const v=r[i],old=rows.get(i);
   if(old){for(let k=i;k<r.length;k++)r[k]=mod(r[k]-v*old[k]);}
   else{for(let k=i,z=inverse(v);k<r.length;k++)r[k]=mod(r[k]*z);rows.set(i,r);break;}
  }
 }
 const expected=j>=1&&j<=4?1:0;
 assert.equal(es.length-rows.size,expected);
 if(expected){assert.ok(zeros.every(([x,y])=>h1(j,x,y)===0));assert.ok(support.some(([x,y])=>h1(j,x,y)!==0));}
 local.push([j,H,rows.size,expected]);
}
const physical=[];
for(const q of [1,2]){
 const n=6*q+3,R=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3,D=((q+1)**3+q+1)/2;
 const sp=compactModular(n,q,false),chord=compactModular(n,q,true);
 assert.equal(sp.arms,8*R-12*J);
 assert.equal(sp.all,9*R-12*J);
 assert.equal(chord.prior,9*R-16*J+2*D);
 assert.equal(chord.all,10*R-17*J+2*D);
 physical.push({n,q,eight:sp.arms,nine:sp.all,ten:chord.all});
}
console.log(JSON.stringify({peels,antidiag,local,physical}));
