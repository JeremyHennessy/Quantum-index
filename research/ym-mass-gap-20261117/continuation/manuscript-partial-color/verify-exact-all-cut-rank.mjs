import assert from 'node:assert/strict';

function exact(ns,K){
 const edges=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)edges.push([i,j]);
 const by=Array.from({length:6},(_,i)=>edges.map(([u,v],k)=>u===i?k:-1).filter(k=>k>=0));
 const all=[0,1,2,3,4,5], cuts=edges.map(e=>new Set(e));
 for(let i=1;i<6;i++)for(let j=i+1;j<6;j++)cuts.push(new Set([0,i,j]));
 const cross=cuts.map(s=>edges.map(([i,j],k)=>s.has(i)!==s.has(j)?k:-1).filter(k=>k>=0));
 const w=[1];for(let i=1;i<6;i++)w.push(w[i-1]*(ns[i-1]+1));
 const iso=ns.reduce((z,n)=>z+n,0), rem=ns.slice(), mult=Array(15).fill(0);
 const rows=new Map();let numGraphs=0,softGraphs=0;
 const abs=x=>x<0n?-x:x;
 const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
 function normalize(a){
   let g=0n;for(const x of a.values()){g=gcd(g,x);if(g===1n)break;}
   if(g>1n)for(const [k,x] of a)a.set(k,x/g);
 }
 function add(a){
   for(;;){
      if(!a.size)return;
      let k=Infinity;for(const key of a.keys())k=Math.min(k,key);
      if(!rows.has(k)){normalize(a);rows.set(k,a);return;}
      const row=rows.get(k),p=a.get(k),q=row.get(k);
      for(const [j,x] of a)a.set(j,x*q);
      for(const [j,x] of row){const v=(a.get(j)??0n)-p*x;if(v)a.set(j,v);else a.delete(j);}
      normalize(a);
   }
 }
 function push(){
   numGraphs++;
   if(!cross.some(xs=>xs.reduce((s,k)=>s+mult[k],0)<=K))return;
   softGraphs++;
   let p=new Map([[0,1n]]);
   for(let k=0;k<15;k++){
      const m=mult[k];if(!m)continue;
      const [i,j]=edges[k], q=new Map();
      let bin=1n;
      for(let s=0;s<=m;s++){
        const sign=(s%2)?-bin:bin, off=s*w[i]+(m-s)*w[j];
        for(const [key,x] of p){const v=(q.get(key+off)??0n)+sign*x;if(v)q.set(key+off,v);else q.delete(key+off);}
        if(s<m)bin=bin*BigInt(m-s)/BigInt(s+1);
      }
      p=q;
   }
   add(p);
 }
 function vertex(i){
   if(i===6){push();return;}
   const inds=by[i],left=rem[i];
   function place(j,d){
      if(j===inds.length){if(!d)vertex(i+1);return;}
      const k=inds[j],v=edges[k][1];let sum=0;for(let t=j+1;t<inds.length;t++)sum+=rem[edges[inds[t]][1]];
      for(let z=Math.max(0,d-sum);z<=Math.min(d,rem[v]);z++){
        mult[k]=z;rem[v]-=z;place(j+1,d-z);rem[v]+=z;
      }
      mult[k]=0;
   }
   place(0,left);
 }
 if(iso%2!==0||Math.min(...ns)<=K)throw Error('fixture requires even total and min label > K');
 if(w[5]*(ns[5]+1)>Number.MAX_SAFE_INTEGER)throw Error('integer key exceeds safe range');
 vertex(0);
 return {numGraphs,softGraphs,rank:rows.size};
}
const cases=[
 [[1,1,1,1,1,1],0,15,15,5],
 [[2,2,2,2,2,2],0,130,70,15],
 [[3,3,3,3,3,3],0,760,120,29],
 [[4,4,4,4,4,4],1,3355,205,55],
 [[5,5,5,5,5,5],1,12043,375,91],
 [[6,6,6,6,6,6],1,36935,400,80],
 [[3,3,4,4,5,5],1,2335,307,56],
 [[2,3,3,4,4,4],1,856,232,36]
];
for(const [ns,K,g,s,r] of cases){
 const a=exact(ns,K);assert.equal(a.numGraphs,g);assert.equal(a.softGraphs,s);assert.equal(a.rank,r);console.log(ns,K,a);
}
