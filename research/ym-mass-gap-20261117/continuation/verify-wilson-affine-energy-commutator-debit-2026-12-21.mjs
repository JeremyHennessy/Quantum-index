import assert from 'node:assert/strict';
let checks=0;
const ck=x=>{assert.ok(x);checks++};
const result=[];
for(let L=4;L<=18;L+=2){
 const W=new Map(),selected=[];
 const links=(x,y,z,r,s)=>{
   const v=[x,y,z],vr=[x,y,z],vs=[x,y,z];vr[r]=(vr[r]+1)%L;vs[s]=(vs[s]+1)%L;
   const k=(u,t)=>u.join(',')+':'+t;return [k(v,r),k(vr,s),k(vs,r),k(v,s)];
 };
 for(let x=0;x<L;x+=2)for(let y=0;y<L;y+=2)for(let z=0;z<L;z++){
   const l=links(x,y,z,0,1),p=''+selected.length;selected.push(l);
   for(const i of l){ck(!W.has(i));W.set(i,p)}
 }
 ck(selected.length*4===L**3);
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
  for(const [r,s] of [[0,1],[0,2],[1,2]]){
   const p=links(x,y,z,r,s);ck(new Set(p).size===4);
   if(r===0&&s===1&&x%2===0&&y%2===0)continue;
   const touched=p.map(l=>W.get(l)).filter(x=>x!==undefined);ck(new Set(touched).size===touched.length)
  }
 }
 result.push([L,selected.length]);
}
function mulChi(map){const out=new Map();function f(i,x){out.set(i,(out.get(i)??0)+x)}
 for(const [i,x] of map){f(i+1,x);if(i)f(i-1,x)}return out}
let p=new Map([[0,1]]);
for(const m of [0,1,0,2,0,5,0,14]){p=mulChi(p);ck((p.get(0)??0)===m)}
for(let u=1;u<=81;u++)for(let v=1;v<=81;v++){
 const D=u/7,k=v/13,J=k*k/(2*(Math.hypot(D,k)+D)),x=2*J/k;
 ck(J>0&&J<k/2);ck(Math.abs((D*x*x-k*x)/(1+x*x)+J)<1e-12);
}
console.log({checks,result});
