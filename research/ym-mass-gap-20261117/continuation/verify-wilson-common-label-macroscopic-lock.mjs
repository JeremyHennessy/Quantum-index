import assert from 'node:assert/strict';
const key=(x,y)=>x+','+y,xy=k=>k.split(',').map(Number);
const near4=[[1,0],[-1,0],[0,1],[0,-1]],near8=[...near4,[1,1],[1,-1],[-1,1],[-1,-1]];
function flood(start,allow,steps){const seen=new Set([start]),q=[start];for(let j=0;j<q.length;j++){
 const [x,y]=xy(q[j]);for(const [a,b] of steps){const n=key(x+a,y+b);if(!seen.has(n)&&allow(n)){seen.add(n);q.push(n);}}
}return seen;}
let tests=0,outerBoundaries=0,crossings=0;
const U=Array.from({length:16},(_,i)=>key(i%4,Math.floor(i/4)));
const box=new Set(Array.from({length:36},(_,i)=>key(i%6-1,Math.floor(i/6)-1)));
for(let mask=0;mask<65536;mask++){
 const good=new Set(U.filter((_,i)=>mask&(1<<i))),bad=new Set(U.filter(x=>!good.has(x)));
 const left=U.filter(x=>xy(x)[0]===0&&good.has(x)),top=U.filter(x=>xy(x)[1]===3&&bad.has(x));
 const lr=left.some(x=>[...flood(x,k=>good.has(k),near4)].some(y=>xy(y)[0]===3));
 const tb=top.some(x=>[...flood(x,k=>bad.has(k),near8)].some(y=>xy(y)[1]===0));
 assert(lr!==tb);crossings++;
 const outside=flood('-1,-1',k=>box.has(k)&&!bad.has(k),near4);
 const pending=new Set([...good].filter(x=>!outside.has(x)));
 while(pending.size){
  const x=[...pending][0],C=flood(x,k=>good.has(k),near4);for(const c of C)pending.delete(c);
  const ext=flood('-1,-1',k=>box.has(k)&&!C.has(k),near4);
  const b=new Set();for(const c of C){const [i,j]=xy(c);for(const [a,d] of near4){const y=key(i+a,j+d);if(ext.has(y))b.add(y);}}
  assert(b.size&&[...b].every(r=>bad.has(r)));assert(flood([...b][0],k=>b.has(k),near8).size===b.size);
  for(const c of C){
   const [i,j]=xy(c),ray=[...b].map(xy).filter(([a,d])=>d===j&&a>i);
   assert(ray.some(([a])=>a-i<=b.size));tests++;
  }
  outerBoundaries++;
 }
}
let detChecks=0;
for(let s=1;s<=60;s++){
 const x=Array.from({length:5},(_,i)=>[BigInt((i*s+1)%5-2),BigInt((i*(s+1)+2)%7-3),BigInt(1+(i*s)%7)]);
 let ff=0n,gg=0n,fg=0n,det=0n;
 for(const [f,g,w] of x){ff+=w*f*f;gg+=w*g*g;fg+=w*f*g;for(const [f2,g2,w2] of x)det+=w*w2*(f*g2-g*f2)**2n;}
 assert(det===2n*(ff*gg-fg*fg));detChecks++;
}
console.log({rectangularCrossingPatterns:crossings,externalBoundaries:outerBoundaries,rayAnchors:tests,exactDeterminants:detChecks});
