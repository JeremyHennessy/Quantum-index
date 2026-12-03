import assert from 'node:assert/strict';
const pair=(ns,e)=>[Math.abs(ns[e[0]]-ns[e[1]]),ns[e[0]]+ns[e[1]]];
const count=(lo,hi,p)=>{lo+=((p-lo)%2+2)%2;return Math.max(0,Math.floor((hi-lo)/2)+1);};
const edge=(i,j)=>[i,j].sort((a,b)=>a-b);
function matches(v){
 if(!v.length)return [[]];
 return v.slice(1).flatMap(j=>matches(v.filter(k=>k!==v[0]&&k!==j)).map(m=>[edge(v[0],j),...m]));
}
const all=Array.from({length:6},(_,i)=>i);
const ms=matches(all);
function mr(ns,m,K,mask){
 const ps=m.map(e=>pair(ns,e));
 for(let i=0;i<3;i++)if(mask>>i&1)ps[i][1]=Math.min(K,ps[i][1]);
 let v=0;
 for(let i=ps[0][0];i<=ps[0][1];i+=2)for(let j=ps[1][0];j<=ps[1][1];j+=2)
 v+=count(Math.max(ps[2][0],Math.abs(i-j)),Math.min(ps[2][1],i+j),ps[2][0]%2);
 return v;
}
function triple(ns,t,k){
 let [i,j,l]=t;const [u,v]=pair(ns,[i,j]);
 if((ns[i]+ns[j]+ns[l]+k)%2)return 0;
 return count(Math.max(u,Math.abs(k-ns[l])),Math.min(v,k+ns[l]),u%2);
}
function tr(ns,t,K){
 let g=all.filter(x=>!t.includes(x)),v=0;
 for(let k=0;k<=K;k++)v+=triple(ns,t,k)*triple(ns,g,k);
 return v;
}
function audit(ns,K){
 if(ns.reduce((a,b)=>a+b,0)%2)throw Error("even only");
 const D=mr(ns,ms[0],K,0);const R2=(e)=>{const m=[e,...matches(all.filter(i=>!e.includes(i)))[0]];return mr(ns,m,K,1);};
 let pairs=0,triples=0, J3=ms.reduce((s,m)=>s+mr(ns,m,K,7),0);
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)pairs+=R2([i,j]);
 for(let i=1;i<6;i++)for(let j=i+1;j<6;j++)triples+=tr(ns,[0,i,j],K);
 const bs=all.map(i=>edge(i,(i+1)%6));
 const cyclePairs=bs.reduce((s,e)=>s+R2(e),0);
 let cycleJ2=0,cycleJ3=0;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(bs[i].every(k=>!bs[j].includes(k))){
   cycleJ2+=mr(ns,[bs[i],bs[j],all.filter(k=>!bs[i].includes(k)&&!bs[j].includes(k))],K,3);
 }
 cycleJ3=mr(ns,[bs[0],bs[2],bs[4]],K,7)+mr(ns,[bs[1],bs[3],bs[5]],K,7);
 const cycleR3=tr(ns,[0,1,2],K)+tr(ns,[1,2,3],K)+tr(ns,[2,3,4],K);
 const oldMatch=all.slice(0,5).map(r=>[[5,r],[(r+1)%5,(r+4)%5],[(r+2)%5,(r+3)%5]]);
 const oldRanks=oldMatch.reduce((s,m)=>s+mr(ns,m,K,1)+mr(ns,m,K,2)+mr(ns,m,K,4)-mr(ns,m,K,3)-mr(ns,m,K,5)-mr(ns,m,K,6)+mr(ns,m,K,7),0);
 return {D, oldLower:D-oldRanks-triples, lower:D-pairs+2*J3-triples, upper:D-cyclePairs+cycleJ2-cycleJ3-cycleR3};
}
const ds=[-3,-2,-1,1,2,3], targets=[
 [7503,3357,3459,5881],[58191,27391,28915,46645],[455055,226497,240261,370201],
 [3591951,1853317,1963165,2947057]
];
for(const [idx,n] of [24,48,96,192].entries()){
 const res=audit(ds.map(d=>n+d),n/4);
 assert.equal(JSON.stringify(Object.values(res)),JSON.stringify(targets[idx]));
 const ref=audit(ds.map(()=>n),n/4);
 const q=Math.floor(n/8),R2=(q+1)**2*(n+1)-q*(q+1)*(q+2)/2;
 const R3=Array.from({length:q+1},(_,j)=>(2*j+1)**2).reduce((x,y)=>x+y,0);
 const J2=(q+1)**2+q*(q+1)*(2*q+1)/3,J3=(q+1)**3-q*(q+1)*(q+2)/2;
 const D=((n+1)**3+n+1)/2;
 assert.equal(ref.D,D);assert.equal(ref.lower,D-15*R2+30*J3-10*R3);
 assert.equal(ref.upper,D-6*R2+9*J2-2*J3-3*R3);
 console.log(n,res);
}

const independent=audit([8,8,9,9,10,10],2);
assert.equal(independent.D,486);assert.equal(independent.lower,122);assert.equal(independent.upper,321);
