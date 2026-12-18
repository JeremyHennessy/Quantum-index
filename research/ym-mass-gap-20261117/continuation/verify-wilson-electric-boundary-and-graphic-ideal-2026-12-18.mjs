import {strict as assert} from 'node:assert';
let tests=0;const ck=x=>{assert.ok(x);tests++};
for(let L=3;L<=9;L++){
 const pl=[], idx=(x,y,z,k)=>3*((x*L+y)*L+z)+k;
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const t=[x,y,z],a=t.slice(),b=t.slice();a[i]=(a[i]+1)%L;b[j]=(b[j]+1)%L;pl.push([idx(...t,i),idx(...t,j),idx(...a,j),idx(...b,i)]);
 }
 const e=Array.from({length:3*L**3},()=>[]);
 pl.forEach((v,i)=>{ck(new Set(v).size===4);for(const x of v)e[x].push(i);});
 for(const v of e)ck(v.length===4);
 pl.forEach((v,i)=>{const adj=new Set(v.flatMap(x=>e[x]));ck(adj.has(i)&&adj.size<=13);});
}
const norm2=m=>[...m.values()].reduce((a,v)=>a+v*v,0n);
const dot=(x,y)=>[...x].reduce((a,[k,v])=>a+v*(y.get(k)||0n),0n);
const pl=[[0,1,2,3],[2,3,4,5],[4,5,6,7],[0,1,6,7],[8,9,10,11]],n=12;
for(let seed=1;seed<=16;seed++){
 const occ=Array(n).fill(0n),rows=pl.map(()=>new Map()),sum=new Map();let a=seed;
 for(let mask=0;mask<1<<n;mask++){
  a=(Math.imul(a,1664525)+1013904223)>>>0;const c=BigInt(a%11-5);
  for(let j=0;j<n;j++)if(mask&(1<<j))occ[j]+=c*c;
  const bits=Array.from({length:n},(_,i)=>+!!(mask&(1<<i)));
  pl.forEach((e,k)=>{if(!e.some(i=>bits[i]))return;const out=bits.slice();for(const i of e)if(out[i]===1)out[i]=2;
   const key=out.join(''),m=rows[k];m.set(key,(m.get(key)||0n)+c);
  });
 }
 let diag=0n;
 rows.forEach((r,i)=>{diag+=norm2(r);ck(norm2(r)<=pl[i].reduce((a,e)=>a+occ[e],0n));
 for(let j=0;j<i;j++)if(!pl[i].some(e=>pl[j].includes(e)))ck(dot(r,rows[j])===0n);
 for(const [k,v] of r)sum.set(k,(sum.get(k)||0n)+v);});
 ck(norm2(sum)<=13n*diag);
}
const edges=[[0,1],[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4]];
for(let s=0;s<2048;s++){
 const weight=edges.map((_,j)=>1+((s*(j+17)^(s>>3))%11));const rho=(p,q)=>edges.reduce((a,[u,v],k)=>a+weight[k]*Number((+(u===p)-+(u===q))!==(+(v===p)-+(v===q))),0);
 for(let k=0;k<4;k++)ck((rho(0,1)+k+1)-(rho(0,5)+k+1)===weight[5]+weight[6]+weight[7]);
}
console.log(tests+' exact checks passed');
