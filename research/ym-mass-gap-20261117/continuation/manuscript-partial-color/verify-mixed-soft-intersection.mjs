import assert from 'node:assert/strict';

function exact(ns,tests){
 const edges=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)edges.push([i,j]);
 const by=Array.from({length:6},(_,i)=>edges.map(([u,v],k)=>u===i?k:-1).filter(k=>k>=0));
 const cuts=tests.map(([xs])=>new Set(xs));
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
   if(!cross.some((xs,i)=>xs.reduce((s,k)=>s+mult[k],0)<=tests[i][1]))return;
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
 if(iso%2!==0)throw Error('fixture requires even total');
 if(w[5]*(ns[5]+1)>Number.MAX_SAFE_INTEGER)throw Error('integer key exceeds safe range');
 vertex(0);
 return {numGraphs,softGraphs,rank:rows.size};
}

function three(ns){
 const [a,b,c]=ns,m=new Map();
 for(let j=Math.abs(a-b);j<=a+b;j+=2)for(let q=Math.abs(j-c);q<=j+c;q+=2)m.set(q,(m.get(q)??0)+1);
 return m;
}
function predict(ns,pairTests,AS,L){
 const n=ns.slice(),A=new Set(AS);
 for(const [[i,j],K] of pairTests){
   const p=Math.max(0,Math.ceil((ns[i]+ns[j]-K)/2));
   n[i]-=p;n[j]-=p;
   if(A.has(i)!==A.has(j))L-=p;
 }
 if(n.some(x=>x<0))return 0;
 const a=three(n.filter((_,i)=>A.has(i))),b=three(n.filter((_,i)=>!A.has(i)));
 return [...a].reduce((s,[q,m])=>s+(q<=L?m*(b.get(q)??0):0),0);
}
let count=0, positive=0;
for(const ns of [Array(6).fill(1),Array(6).fill(2),Array(6).fill(3),[1,2,2,3,3,3],[2,3,3,4,2,2],[2,2,3,3,4,4]]){
 const AS=[0,1,2];
 for(const [i,j] of [[0,3],[0,1],[3,4]])for(const K of [0,1,2,3])for(const L of [0,1,2,3]){
   const t=[[AS,L]], p=[[[i,j],K]];
   const actual=exact(ns,p).rank+exact(ns,t).rank-exact(ns,[...p,...t]).rank;
   assert.equal(actual,predict(ns,p,AS,L),JSON.stringify({ns,i,j,K,L}));
   count++;if(actual)positive++;
 }
}
console.log(JSON.stringify({count,positive}));
