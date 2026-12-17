import assert from "node:assert/strict";
const base=[
 [1,2,3,4],[2,-1,4,-3],[3,-4,-1,2],[4,3,-2,-1]
];
const mul=(a,b)=>Math.sign(a)*Math.sign(b)*base[Math.abs(a)-1][Math.abs(b)-1];
const inv=a=>Math.abs(a)===1?a:-a;
const adj=(a,b)=>mul(mul(a,b),inv(a));
const u=(x,d,L)=>d===0?((-1)**x[1])*(x[0]===L-1?2:1):d===1&&x[1]===L-1?3:1;
let exact=0,num=0;
const eq=(a,b)=>{assert.equal(a,b);exact++};
const close=(a,b)=>{assert.ok(Math.abs(a-b)<=4e-11*Math.max(1,Math.abs(a),Math.abs(b)),[a,b]);num++};
function next(x,d,L,sign=1){let p=x.slice();p[d]=(p[d]+sign+L)%L;return p}
function array3(L){const p=[];for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)p.push([x,y,z]);return p}
for(let L=4;L<=14;L+=2){
 let W=0;for(const x of array3(L)){
   for(let d=0;d<3;d++){
     const link=u(x,d,L);
     eq(adj(2,link)*(d===1&&x[1]===L-1?-1:1),link);
     eq(adj(3,link)*(d===0&&x[0]===L-1?-1:1),link);
     for(let e=d+1;e<3;e++){
       const q=mul(mul(mul(link,u(next(x,d,L),e,L)),inv(u(next(x,e,L),d,L))),inv(u(x,e,L)));
       eq(q,d===0&&e===1&&!(x[0]===L-1&&x[1]===L-1)?-1:1);
       W+=1-q;
     }
   }
 }
 eq(W,2*(L**3-L));
}
eq(mul(mul(mul(2,3),inv(2)),inv(3)),-1);
for(const L of [4,6,8,12,24,48,72]){
 const all=array3(L);
 let trace=0;
 for(const color of [2,3,4]){
   const twist=[Number(adj(2,color)!==color),Number(adj(3,color)!==color),0];
   assert.ok(twist[0]+twist[1]>=1);exact++;
   for(const k of all){
     const ks=k.map((n,d)=>2*Math.PI*(n+twist[d]/2)/L);
     const lam=ks.reduce((s,h)=>s+4*Math.sin(h/2)**2,0);
     trace+=1/lam;
     if(k[0]<2&&k[1]<2&&k[2]<2){
       const sign=(x,d)=>adj(u(x,d,L),color)/color;
       for(const x of [[0,0,0],[L-1,0,0],[0,L-1,L-1],[L-1,L-1,L-1],[1,2,1]]){
         const wave=y=>Math.cos(y.reduce((z,v,i)=>z+v*ks[i],0));
         const direct=6*wave(x)-[0,1,2].reduce((s,d)=>{const p=next(x,d,L,-1);return s+sign(x,d)*wave(next(x,d,L))+sign(p,d)*wave(p)},0);
         close(direct,lam*wave(x));
       }
     }
   }
 }
 assert.ok(trace/(L**3)<1);
 console.log(L,trace/(L**3));
}
console.log(JSON.stringify({exact,num,checks:exact+num}));
