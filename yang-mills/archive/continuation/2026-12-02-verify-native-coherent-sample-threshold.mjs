import assert from "node:assert/strict";
let n=0; const ok=x=>{assert.ok(x);n++;};
function current(L,z){
  const [x,y,t,s]=z,M=new Map();
  for(let i=0;i<L;i++){
    M.set([0,x+i,y,t,s].join(","),1);
    M.set([0,x+i,y+L,t,s].join(","),-1);
    M.set([1,x+L,y+i,t,s].join(","),1);
    M.set([1,x,y+i,t,s].join(","),-1);
  }
  return M;
}
function dot(a,b){let ans=0;for(const [k,v] of a)ans+=v*(b.get(k)??0);return ans;}
for(const L of [3,5,9,13]){
   const vectors=Array.from({length:9},(_,i)=>current(L,[i%4-(i%2)*L,i%3-(i%4)*L,i%3,i%6]));
   for(const x of vectors)ok(dot(x,x)===4*L);
   for(let M=1;M<=vectors.length;M++){
     const mean=new Map();
     for(const v of vectors.slice(0,M))for(const [k,x] of v)mean.set(k,(mean.get(k)??0)+x/M);
     let cross=0;
     for(let i=0;i<M;i++)for(let j=0;j<M;j++)if(i!==j)cross+=dot(vectors[i],vectors[j])/M**2;
     ok(Math.abs(dot(mean,mean)-4*L/M-cross)<1e-10);
   }
   // Exact enumeration of one-roll offset differences, sufficient to check the unused-coordinate bound.
   const joint=Array.from({length:L*L},(_,i)=>[i%L,Math.floor(i/L)]);
   let support=0;
   for(const z of joint)for(const u of joint){
     const overlap=dot(current(L,[0,0,...z]),current(L,[0,0,...u]));
     if(overlap)support++;
     if(z[0]!==u[0]||z[1]!==u[1])ok(overlap===0);
   }
   ok(support/joint.length**2===1/L**2);
}
console.log(n+" loop-current norm and offset overlap checks");
