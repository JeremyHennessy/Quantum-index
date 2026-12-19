// Literal seven-link support and exact weak-star precision/contrast arithmetic.
import assert from "node:assert/strict";
let checks=0;
const key=(v,a)=>v.join(",")+":"+a;
function shifts(v,axis,step,dims){const w=v.slice();w[axis]=(v[axis]+step+dims[axis])%dims[axis];return w;}
for(const dims of [[4,4,4,4],[4,5,6,7],[5,5,5,5],[6,7,5,4]])for(let axis=0;axis<4;axis++){
 const root=dims.map(x=>x-1),star=new Set([key(root,axis)]);
 for(let j=0;j<4;j++)if(j!==axis)for(const s of [-1,1])star.add(key(shifts(root,j,s,dims),axis));
 assert.equal(star.size,7);checks++;
 let single=0,double=0,zero=0;
 for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)
 for(let x=0;x<dims[0];x++)for(let y=0;y<dims[1];y++)for(let z=0;z<dims[2];z++)for(let w=0;w<dims[3];w++){
  const v=[x,y,z,w];const edges=[key(v,a),key(v,b),key(shifts(v,a,1,dims),b),key(shifts(v,b,1,dims),a)];const n=edges.filter(e=>star.has(e)).length;
  if(n===2){assert(edges.includes(key(root,axis)));double++;}
  else if(n===1)single++;
  else {assert.equal(n,0);zero++;}
  checks++;
 }
 assert.equal(single,30);assert.equal(double,6);assert(zero>0);checks+=3;
}
const Q=(i,j)=>i===j?6n:i===0||j===0?-1n:0n;
const N=(i,j)=>i===0&&j===0?36n:i===0||j===0?6n:1n+(i===j?30n:0n);
for(let i=0;i<7;i++)for(let j=0;j<7;j++){
 let v=0n;for(let k=0;k<7;k++)v+=Q(i,k)*N(k,j);
 assert.equal(v,i===j?180n:0n);checks++;
}
const sum=a=>a.reduce((s,x)=>s+x,0n);
function contrast(a){
 const A=sum(a),w=a.map(x=>6n*x-A);
 let v=0n;for(let i=0;i<6;i++)for(let j=0;j<6;j++)v+=w[i]*N(i+1,j+1)*w[j];
 const sq=sum(w.map(x=>x*x));
 assert.equal(sum(w),0n);assert.equal(v,30n*sq);checks+=2;
 return sq; // answer sq/(36*12)
}
for(let bits=0;bits<3**6;bits++)contrast(Array.from({length:6},(_,i)=>BigInt(Math.floor(bits/3**i)%3-1)));
assert.equal(contrast([-1n,-1n,1n,1n,1n,1n]),192n);checks++;
console.log(`${checks} star geometry, precision and exact contrast checks passed`);
