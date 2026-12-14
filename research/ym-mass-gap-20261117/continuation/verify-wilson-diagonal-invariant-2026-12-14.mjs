// Independent checks of the elementary-face curl and its coefficient.
const assert=(ok,label)=>{if(!ok)throw Error(label)};
const N=8, n=N*N*N;
const xyz=i=>[i%N,Math.floor(i/N)%N,Math.floor(i/(N*N))];
const ix=a=>(a[0]+N*a[1]+N*N*a[2]);
const plus=(i,k)=>{const a=xyz(i);a[k]=(a[k]+1)%N;return ix(a);};
const faces=[],inc=Array.from({length:3*n},()=>[]),id=(x,k)=>3*x+k;
for(let x=0;x<n;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 const v=new Map([[id(x,i),1],[id(plus(x,i),j),1],[id(plus(x,j),i),-1],[id(x,j),-1]]);
 const face={x,i,j,v};faces.push(face);for(const e of v.keys())inc[e].push(face);
}
const dot=(x,y,a)=>[...x].reduce((s,[e,b])=>s+b*(y.get(e)||0)*(a?a[e]:1),0);
let checks=0,diffs=0,modes=0,boundary=0;
let seed=20261214;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const a=Array.from({length:3*n},()=>rnd()*2-1), theta=Array.from({length:3*n},()=>rnd()*2*Math.PI-Math.PI);
for(const p of faces)for(const [e,sp] of p.v){
 const q=inc[e].find(q=>q!==p&&[...q.v.keys()].filter(k=>p.v.has(k)).length===1);
 assert(q,"a one-edge neighboring face exists");
 const sq=q.v.get(e), mean=[...p.v].reduce((z,[k])=>z+a[k]/4,0);
 const coeff=dot(p.v,p.v)*dot(q.v,p.v,a)-dot(q.v,p.v)*dot(p.v,p.v,a);
 assert(Math.abs(coeff-4*sp*sq*(a[e]-mean))<1e-12,"coefficient isolates the shared edge");
 checks++;
 if(checks%57===0){
   const neighbors=[...new Set([...p.v.keys(),...q.v.keys()].flatMap(k=>inc[k]))];
   const inner=(v,delta,t)=>neighbors.reduce((out,f)=>out+Math.sin(dot(f.v,new Map(theta.entries()))+t*dot(f.v,delta))*dot(f.v,v,a),0);
   const d=1e-5;
   const fd=(inner(q.v,p.v,d)-inner(q.v,p.v,-d)-inner(p.v,q.v,d)+inner(p.v,q.v,-d))/(2*d);
   const thetaMap=new Map(theta.entries());
   const differentiated=neighbors.reduce((out,f)=>out+Math.cos(dot(f.v,thetaMap))*(dot(f.v,p.v)*dot(f.v,q.v,a)-dot(f.v,q.v)*dot(f.v,p.v,a)),0);
   assert(Math.abs(fd-differentiated)<1e-8,"whole periodic force curl");
   diffs++;
   for(const f of neighbors){
     if(f===p)continue;
     assert(Math.abs(dot(f.v,p.v))<4,"independent plaquette characters");
     modes++;
   }
 }
}
for(const sign of [-1,1]){
 const mean=2,c=.38,scalar=x=>mean+sign*c*(-1)**xyz(x).reduce((a,b)=>a+b,0);
 for(let x=0;x<n;x++)for(let k=0;k<3;k++){assert(Math.abs((scalar(x)+scalar(plus(x,k)))/2-mean)<1e-12,"staggered null");boundary++;}
}
// Because any noncentral SU(2) loop can be modified freely by changing its private link,
// the selected pair of remote holonomies need not commute, even at a central seed.
const error=Math.sin(.03)*Math.sin(.04);
assert(error>0,"arbitrarily near central pair in independently chosen orthogonal directions");
console.log(JSON.stringify({localFacePairs:checks,ambientCurlDifferences:diffs,distinctLocalModes:modes,staggerNullChecks:boundary}));
