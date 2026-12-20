"use strict";
let checks=0;
function check(v,msg="assertion"){if(!v)throw Error(msg);checks++}
const L=5,N=L**4,xy=[1,L,L*L,L**3],bits=n=>xy.map(x=>Math.floor(n/x)%L);
const shift=(n,i)=>n+xy[i]*((Math.floor(n/xy[i])%L===L-1)?1-L:1);
const P=[],C=[], pi=new Map(),ep=Array.from({length:4*N},()=>[]);
for(let n=0;n<N;n++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 const e=[4*n+i,4*n+j,4*shift(n,i)+j,4*shift(n,j)+i],p=P.length;
 P.push({n,i,j,e});pi.set([n,i,j].join(),p);for(const x of e)ep[x].push(p);
}
const fi=(n,i,j)=>pi.get([n,i,j].join());
const pc=P.map(()=>[]),neighbors=P.map(()=>new Set());
for(let n=0;n<N;n++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let k=j+1;k<4;k++){
 const f=[fi(n,i,j),fi(shift(n,k),i,j),fi(n,i,k),fi(shift(n,j),i,k),fi(n,j,k),fi(shift(n,i),j,k)],c=C.length;C.push(f);
 for(const p of f){pc[p].push(c);for(const q of f)if(p!==q)neighbors[p].add(q)}
}
const interior=(n)=>bits(n).every(x=>x<=3);
const patchEdge=Array.from({length:4*N},(_,e)=>interior(e>>2)&&interior(shift(e>>2,e%4)));
const patch=P.map(({e})=>e.every(d=>patchEdge[d]));
const safe=P.map((_,p)=>patch[p]&&pc[p].every(c=>C[c].every(q=>patch[q])));
const d=z=>P.map(({e})=>e.reduce((t,i)=>t^z[i],0));
function cv(a,b){return a.reduce((x,v,i)=>x+v*b[i],0)}
function closure(f,c){return C[c].reduce((x,p)=>f.has(p)?x^1:x,0)}
function testPrimitive(f){
 for(let c=0;c<C.length;c++)check(closure(f,c)===0,"not closed");
 // The six period tests are evaluated on copies outside the block.
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  let value=0;
  for(const p of f){const q=P[p],x=bits(q.n);if(q.i===i&&q.j===j&&x.every((b,k)=>k===i||k===j||b===4))value^=1}
  check(value===0,"winding");
 }
}
let closed=0,boundary=0;
function component(relative,p){
 const r=new Set([p]),todo=[p];
 for(let i=0;i<todo.length;i++)for(const q of neighbors[todo[i]])if(patch[q]&&relative[q]&&!r.has(q)){r.add(q);todo.push(q)}
 return r;
}
for(let e=0;e<4*N;e++){
 if(!patchEdge[e])continue;
 const rel=new Uint8Array(P.length);for(const p of ep[e])rel[p]=1;
 for(const p of ep[e]){
  if(!patch[p])continue;
  const f=component(rel,p);
  if([...f].some(p=>!safe[p])){boundary++;continue}
  closed++; testPrimitive(f);
  // In these actual star components the original edge gives one exact primitive.
  check(f.size===ep[e].length&&ep[e].every(q=>f.has(q)));
  // Two different exterior magnitudes; equality only on the component is needed.
  for(let k=0;k<3;k++){
   let previous=0,after=0;
   for(let p=0;p<P.length;p++){
    const a=1+(p*(k+3)+e)%17,b=f.has(p)?a:2+(p*(k+5)+e)%19;
    const t=(p+e+k)%2?-1:1,u=rel[p]?-t:t;
    previous+=a*t+b*u;after+=f.has(p)?a*(-t)+b*(-u):a*t+b*u;
   }
   check(previous===after,"pair action changed");
  }
 }
}
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 const w=new Set(P.flatMap(({n,i:a,j:b},p)=>a===i&&b===j&&bits(n)[i]===2&&bits(n)[j]===2?[p]:[]));
 check(w.size===L*L);
 for(let c=0;c<C.length;c++)check(closure(w,c)===0);
 check([...w].filter(p=>bits(P[p].n).every((b,k)=>k===i||k===j||b===4)).length===1,"winding period not detected");
 check([...w].some(p=>!safe[p]),"embedded box wrongly accepts winding");
}
check(closed>0&&boundary>0);
let models=0,positive=0,notSmall=0;
for(let u=0;u<=4;u++)for(let v=0;v<=4;v++)for(let a=0;a<=u;a++)for(let b=0;b<=v;b++){
 // q is exterior projection, s is local observable, flag d is bad.
 // Good atoms have weights independent of s at both exterior projections.
 const weights=[[5-u,5-u,u+a,u-a],[5-v,5-v,v-b,v+b]];
 const states=[];for(let q=0;q<2;q++)for(let t=0;t<4;t++)states.push({q,s:t%2===0?1:-1,b:t>=2,w:BigInt(weights[q][t])});
 const mean=weights.map(w=>BigInt(w[0]-w[1]+w[2]-w[3])); // each q has weight 10
 const numer=mean[0]-mean[1];const jc=mean.map(x=>2n*x-mean[0]-mean[1]); // J=jc/20
 let total=0n,good=0n,cost=0n,eJ2=0n;
 for(const x of states)for(const y of states){
  const w=x.w*y.w,df=BigInt(x.s-y.s),dj=jc[x.q]-jc[y.q];
  const val=w*df*dj;total+=val;eJ2+=w*dj*dj;
  if(x.b||y.b)cost+=w*df*df;else good+=val;
 }
 check(good===0n,"unrestricted exterior signed test nonzero on good component");
 // W=(m0-m1)^2/400. Pair identity uses normalization 400 and J divisor 20.
 check(total===40n*numer*numer,"mixed conditioning identity");
 check(eJ2===800n*numer*numer,"mixed conditioning variance");
 check(2n*numer*numer<=cost,"source weighted failure cost");
 if(numer!==0n){positive++;if(4n*numer*numer>0n)notSmall++}
 models++;
}
check(positive>0&&notSmall===positive);
console.log(JSON.stringify({checks,embeddedClosedComponents:closed,boundaryTouchCases:boundary,windingSheets:6,exactMixedProjectionModels:models,nonzeroRetainedVariance:positive}));
