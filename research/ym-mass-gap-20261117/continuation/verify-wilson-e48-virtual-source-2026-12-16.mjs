import assert from "node:assert/strict";
let checks=0;
const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
const v=(x,y,z)=>[x,y,z];
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const edge=(a,b)=>[a.join(),b.join()].sort().join("|");
const key=p=>p.slice().sort().join(";");
const axes=[v(1,0,0),v(0,1,0),v(0,0,1)];
const face=(s,i,j)=>{
  const a=add(s,axes[i]),b=add(s,axes[j]),c=add(a,axes[j]);
  return [edge(s,a),edge(s,b),edge(a,c),edge(b,c)];
};
const p=face(v(0,0,0),0,1), r=face(v(1,0,0),0,1);
const shared=p.find(e=>r.includes(e));
const U=new Map(r.map(e=>[e,4])), V=new Map(U);
for(const e of p)V.set(e,e===shared?3:1);
const doubledK=t=>t*(t+2);
function resonances(f,S){
  const ts=f.map(e=>S.get(e)??0), out=[];
  for(let n=0;n<16;n++){
    const ss=ts.map((t,k)=>t+((n>>k)&1?1:-1));
    if(Math.min(...ss)<0)continue;
    if(f===p && new Set(f.filter(e=>e!==shared).map(e=>ss[f.indexOf(e)])).size!==1)continue;
    if(ss.reduce((x,s,k)=>x+doubledK(s)-doubledK(ts[k]),0)===0)out.push(ss);
  }
  return out;
}
const qExpected=[face(v(1,0,0),1,2),face(v(1,0,-1),1,2)].map(key).sort();
for(let M=2;M<11;M++){
  const fp=[], seen=new Set();
  for(let x=-M;x<=M;x++)for(let y=-M;y<=M;y++)for(let z=-M;z<=M;z++)
    for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
      const f=face(v(x,y,z),i,j),k=key(f);
      if(!f.some(e=>p.includes(e))||seen.has(k))continue;
      seen.add(k);fp.push(k===key(p)?p:f);
    }
  eq(fp.length,13);
  eq(fp.filter(f=>f!==p&&resonances(f,U).length).map(key).sort(),qExpected);
  eq(fp.filter(f=>f!==p&&resonances(f,V).length).length,0);
  eq(resonances(p,U).length,1);eq(resonances(p,V).length,1);
  for(const q of fp.filter(f=>qExpected.includes(key(f)))){
    eq(q.filter(e=>p.includes(e)),[shared]);
    eq([2,4].map(t=>(doubledK(t)-doubledK(4)+6*doubledK(1))/2),[1,9]);
  }
}
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
function frac(n,d){const g=gcd(n,d);return [n/g,d/g]}
const plus=([a,b],[c,d])=>frac(a*d+b*c,b*d);
const times=([a,b],[c,d])=>frac(a*c,b*d);
const bound=plus([3n,8n],times([5n,8n],[1n,9n]));
eq(bound,[4n,9n]);
const open=[106489n,1178100n], exterior=[3097n,3150n],diag=plus(open,exterior);
eq(diag,[60227n,56100n]);
const lower=plus(diag,times(bound,[-2n,1n]));
eq(lower,[31081n,168300n]);
eq(lower[0]>0n,true);
console.log(checks+" exact incidence, energy and arithmetic checks passed");
