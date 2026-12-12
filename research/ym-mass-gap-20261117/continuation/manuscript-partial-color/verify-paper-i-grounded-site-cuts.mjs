// Node >=18. Integer tests for the actual split-site two-hit Wilson witness.
import assert from 'node:assert/strict';
const U=[];
for(let i=0;i<4;i++)for(const t of [-2,2])U.push([0,0,0,0].map((_,j)=>j===i?t:0));
for(let m=0;m<16;m++)U.push([0,1,2,3].map(j=>m&(1<<j)?1:-1));
const I=[2,0,0,0], inv=a=>[a[0],-a[1],-a[2],-a[3]];
function qmul(a,b){
 const [w,x,y,z]=a,[v,p,q,r]=b;
 const t=[w*v-x*p-y*q-z*r,w*p+x*v+y*r-z*q,w*q-x*r+y*v+z*p,w*r+x*q-y*p+z*v];
 assert(t.every(c=>!(c%2)));
 return t.map(c=>c/2);
}
const word=(...q)=>q.reduce(qmul,I), L2=q=>2-q[0];
const near=(a,b,c,d)=>{ // (sqrt(a)-sqrt(b))^2 <= 2(c+d), exactly.
 const y=a+b-2*(c+d);
 return y<=0 || y*y<=4*a*b;
};
let algebra=0, nonzero=0,cancellation=0, literal=0, tileSquares=0, rootWitnesses=0, coupledWitnesses=0, restrictionChecks=0;
for(const g of U)for(const h of U)for(const A of U)for(const B of U){
 const X=word(A,B),Y=word(g,A,inv(h),B);
 const x=L2(g),y=L2(h),z=L2(X),w=L2(Y);
 assert(near(x,y,z,w));
 if(x!==y && (z+w)>0)nonzero++;
 algebra++;
 // If both ends select only this link, coherent transport can leave the whole link unchanged.
 const hc=word(inv(A),g,A);
 assert.deepEqual(word(g,A,inv(hc)),A);
 cancellation++;
 const A1=word(g,B),d=L2(B)+L2(A1);
 assert(x<=2*d);
 // For anchored pair lambda >= 3/8. Verify the more precise 3/8 sum bound using an exact radical test:
 // x + (sqrt(x)-sqrt(y))^2 >= 3/8*(x+y) iff 13x+5y >= 16sqrt(xy).
 assert((13*x+5*y)**2>=256*x*y);
 assert(3*(x+y)<=16*(z+w+d));
}
const plus=(x,j,w,N)=>x.map((v,i)=>i===j?(v+w+N)%N:v);
const id=x=>x.join(',');
function rawSquare(x,a,b,N){const A=plus(x,a,1,N),B=plus(x,b,1,N),C=plus(A,b,1,N);return [x,A,C,B];}
function edge(x,y,N){
 const a=x.findIndex((v,i)=>v!==y[i]);
 assert(a>=0);
 const s=(y[a]-x[a]+N)%N===1?1:-1;
 assert((y[a]-x[a]+N)%N===(s===1?1:N-1));
 return [s===1?x:y,s===1?y:x,a,s];
}
function corners(v,star,N){
 return v.flatMap((x,i)=>{
  const w=star.get(id(x));if(!w)return [];
  const dirs=[v[(i+3)%4],v[(i+1)%4]].map(y=>{
   const [_,__,j,s]=edge(x,y,N);
   return (j+1)*s;
  });
  return (w.dirs.has(dirs[0])!==w.dirs.has(dirs[1]))?[w.index]:[];
 });
}
for(const N of [8,12,16,20]){
 const star=new Map(), cvs=[], es=[];
 for(let x=0;x<N;x+=4)for(let y=0;y<N;y+=4)for(let z=0;z<N;z+=4){
  const root=[x,y,z],child=plus(root,0,1,N),l=plus(root,0,-1,N);
  const i=star.size;
  star.set(id(root),{index:i,dirs:new Set([1,-1])});
  star.set(id(child),{index:i+1,dirs:new Set([-1])});
  cvs.push([rawSquare(l,0,1,N),i], [rawSquare(root,0,1,N),i,i+1]);
  es.push([i,i+1]);
 }
 const children=new Set(es.map(x=>x[1]));
 for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){
  const hit=corners(rawSquare([x,y,z],a,b,N),star,N);
  if(hit.length===1)assert(!children.has(hit[0]),'child has forbidden isolated witness');
  tileSquares++;
 }
 const seen=new Set();
 for(const [v,...want] of cvs){
  assert(!seen.has(JSON.stringify(v)));seen.add(JSON.stringify(v));
  const hit=corners(v,star,N);
  assert.deepEqual(hit.slice().sort((a,b)=>a-b),want);
  if(want.length===1)rootWitnesses++;else coupledWitnesses++;
  for(let mask=0;mask<2**want.length;mask++){
   const reduced=new Map([...star].filter(([_,w])=>!want.includes(w.index)||(mask&(1<<want.indexOf(w.index)))));
   assert.deepEqual(corners(v,reduced,N).sort((a,b)=>a-b),want.filter((_,j)=>mask&(1<<j)));
   restrictionChecks++;
  }
  for(let turn=0;turn<24;turn++){
   let w0=I,w1=I;
   for(let k=0;k<4;k++){
    const [a,b,mu,sgn]=edge(v[k],v[(k+1)%4],N);
    const T=U[(k*19+turn*17+want[0]+mu*7)%24];
    const flip=(x,d)=>{const m=star.get(id(x));return m?.dirs.has(d)?U[(m.index*7+turn)%24]:I;};
    const T1=word(flip(a,mu+1),T,inv(flip(b,-mu-1)));
    w0=qmul(w0,sgn===1?T:inv(T));w1=qmul(w1,sgn===1?T1:inv(T1));
   }
   const xl=L2(U[(want[0]*7+turn)%24]), p=L2(w0),q=L2(w1);
   if(want.length===1)assert(xl<=2*(p+q));
   else assert(near(xl,L2(U[(want[1]*7+turn)%24]),p,q));
   literal++;
  }
 }
}
// Principal grounded form under complete removal of saturated witnesses.
// One rooted pair has L=[[2,-1],[-1,1]], L-(3/8)I determinant 1/64;
// zeroing the dropped coordinate equals the rebuild in all four cases.
for(let m=0;m<4;m++)for(let a=-7;a<=7;a++)for(let b=-7;b<=7;b++){
 const x=m&1?a:0,y=m&2?b:0;
 const rebuild=(m&1?x*x:0)+(m?(x-y)**2:0);
 assert.equal(rebuild,x*x+(x-y)**2);
 assert(8*rebuild>=3*(x*x+y*y));restrictionChecks++;
}
console.log(JSON.stringify({algebra,nonzero,cancellation,literal,tileSquares,rootWitnesses,coupledWitnesses,restrictionChecks}));
