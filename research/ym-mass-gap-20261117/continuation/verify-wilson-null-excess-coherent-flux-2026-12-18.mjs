import assert from 'node:assert/strict';
let checks=0;
function eq(x,y){assert.deepEqual(x,y);checks++;}
const mod=(x,m)=>(x%m+m)%m;
for(let L=3;L<=19;L++)for(let K=3;K<=22;K++)for(const n of [-4,-1,0,1,3]){
 const M=L*K;
 const U=(x,y,d)=>d===1?n*x:x===L-1?-n*L*y:0;
 for(let x=0;x<L;x++)for(let y=0;y<K;y++){
  eq(mod(U(x,y,0)+U((x+1)%L,y,1)-U(x,(y+1)%K,0)-U(x,y,1),M),mod(n,M));
 }
}
// Free-group reduction: identities remain valid for arbitrary noncommuting link assignments.
function r(word){const out=[];for(const i of word){if(out.at(-1)===-i)out.pop();else out.push(i);}return out;}
const inv=a=>[...a].reverse().map(x=>-x);
for(let W=1;W<=18;W++)for(let H=1;H<=18;H++){
 const edge=(x,y,d)=>1+2*(x+(W+1)*y)+d;
 function path(steps){let x=0,y=0;return steps.map(d=>{const id=edge(x,y,d);if(d)y++;else x++;return id});}
 const steps=[...Array(W).fill(0),...Array(H).fill(1)],first=path(steps);
 let previous=first,product=[],faces=new Set();
 for(let a=0;a<H;a++)for(let j=W+a;j>a;j--){
  const i=j-1;assert.deepEqual(steps.slice(i,i+2),[0,1]);
  const front=steps.slice(0,i),x=front.filter(d=>d===0).length,y=i-x;
  steps[i]=1;steps[i+1]=0;
  const next=path(steps),pref=previous.slice(0,i);
  const loop=[edge(x,y,0),edge(x+1,y,1),-edge(x,y+1,0),-edge(x,y,1)];
  const ratio=r([...previous,...inv(next)]);
  eq(ratio,r([...pref,...loop,...inv(pref)]));
  product=r([...product,...ratio]);previous=next;faces.add(x+','+y);
 }
 eq(faces.size,W*H);eq(product,r([...first,...inv(previous)]));
}
console.log(checks+' exact seam and free-group checks');
