import assert from 'node:assert/strict';
const sum=(x,f)=>x.reduce((s,v,i)=>s+f(v,i),0);
let count=0;
for(let j=1;j<=128;j++){
 const N=6,T=.25+j/512,rootP=.22+.35*((j%29)/29);
 const traces=Array.from({length:2**N},(_,i)=>{
  let p=1,H=1;const old=[],v=[];
  for(let k=0;k<N;k++){
   const prefix=i&(2**k-1),b=.41+.07*((k+prefix)%3);
   const c=k===0?rootP:b,velocity=k%2&&prefix%3===0 ? .025+.15*((k+j)%7)/7 : 0;
   const q=c+T*velocity,x=(i>>k)&1; p*=x?q:1-q;
   old.push({q,x,velocity,prefix,k});v.push(x);
  }
  H=(.1+(i%7)/7)*(i===((13*j)&63)?80:1)*(v[0]?13:1);
  return {p,H,old};
 });
 const Z=sum(traces,a=>a.p*a.H),paths=traces.map(a=>({...a,w:a.p*a.H/Z}));
 let D=0,K=0,score=0,allD=0;
 for(let k=0;k<N;k++)for(let prefix=0;prefix<2**k;prefix++){
  const pathsHere=paths.filter(a=>a.old[k].prefix===prefix),w=sum(pathsHere,a=>a.w);
  const {q,velocity}=pathsHere[0].old[k],y=sum(pathsHere,a=>a.old[k].x*a.w)/w;
  const D0=y*Math.log(y/q)+(1-y)*Math.log((1-y)/(1-q));
  allD+=w*D0;
  if(velocity===0)continue;
  const scoreRange=velocity/(q*(1-q)),kp=scoreRange**2/4;
  D+=w*D0;K+=w*kp;score+=w*velocity*(y/q-(1-y)/(1-q));
 }
 assert.ok(Math.abs(score)<=Math.sqrt(2*D*K)+1e-13);count++;
 assert.ok(D<=allD+1e-13);count++;
 assert.ok(Math.abs(allD-sum(paths,a=>a.w*Math.log(a.H/Z)))<1e-12);count++;
}
console.log(count+" conditional entropy and adaptive score fixture checks passed");
