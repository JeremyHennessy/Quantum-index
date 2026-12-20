// Independent cubic-link graph and exact quaternion numerator checks.
let tests=0;
const assert=b=>{if(!b)throw Error("fixture assertion "+tests);tests++;};
const dirs=[[1,0,0],[0,1,0],[0,0,1]], sum=(x,y)=>x.map((v,i)=>v+y[i]),key=(x,d)=>x.join(",")+":"+d;
function square(o,i,j){return [key(o,i),key(sum(o,dirs[i]),j),key(sum(o,dirs[j]),i),key(o,j)];}
function graph(n){
 const A=new Map();const link=(x,y)=>{if(!A.has(x))A.set(x,new Set());A.get(x).add(y)};
 for(let i=-1;i<=n+2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)
  for(let a=0;a<3;a++)for(let b=a+1;b<3;b++){const f=square([i,j,k],a,b);for(const x of f)for(const y of f)if(x!==y)link(x,y);}
 return A;
}
for(let r=2;r<=64;r++){
 const a=graph(r), origin=square([0,0,0],0,1), target=square([r,0,0],0,1), distance=new Map(origin.map(x=>[x,0])),counts=new Map(origin.map(x=>[x,1])), queue=[...origin];
 for(let i=0;i<queue.length;i++){
  const x=queue[i], v=distance.get(x);
  if(v>=r-1)continue;
  for(const y of a.get(x)){
   if(!distance.has(y)){distance.set(y,v+1);counts.set(y,0);queue.push(y);}
   if(distance.get(y)===v+1)counts.set(y,counts.get(y)+counts.get(x));
  }
 }
 const d=Math.min(...target.map(x=>distance.get(x)??Infinity));
 assert(d===r-1);assert(target.filter(x=>distance.get(x)===d).length===1);
 for(let x=1;x<=r;x++){const y=key([x,0,0],1);assert(distance.get(y)===x-1);assert(counts.get(y)===1);}
}
function mul(u,v){const [a,b,c,d]=u,[e,f,g,h]=v;return [a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];}
const conj=([a,b,c,d])=>[a,-b,-c,-d],I=[1,0,0,0];
const im=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
for(let i=0;i<3;i++)for(let j=0;j<3;j++)assert(-mul(im[i],conj(im[j]))[0]===(i===j?-1:0));
for(const sign of [-1,1]){
 const h=[20,15,0,0], k=[20,9*sign,12,0];
 assert(mul(h,conj(h))[0]===625&&mul(k,conj(k))[0]===625);
 const ab=mul(h,k), ba=mul(k,h);assert(ab[3]-ba[3]===360);
 const F=im.map(x=>-mul(x,conj(h))[0]),G=im.map(x=>-mul(x,conj(k))[0]);
 assert(F.reduce((a,x,i)=>a+x*G[i],0)===135*sign);
}
console.log(JSON.stringify({tests,separatedPairs:63}));