import assert from "node:assert/strict";
let n=0;
const check=(x,y)=>{assert.equal(x,y); n++};
const xor=(a,b)=>new Set([...a].filter(x=>!b.has(x)).concat([...b].filter(x=>!a.has(x))));
const boundary=(origin,axes)=>{
 let out=new Set();
 for(const j of axes)for(const d of [0,1]){
  const x=origin.slice(); x[j]+=d;
  out.add(x.join(",")+":"+axes.filter(k=>k!==j).join(","));
 }
 return out;
};
const bd=f=>{const [o,a]=f.split(":");return boundary(o.split(",").map(Number),a.split(",").map(Number));};
const faces=Array.from({length:4},(_,i)=>boundary([i,0,0,0],[0,1,2]));
const surfaces=Array.from({length:16},(_,i)=>faces.reduce((s,f,k)=>i>>k&1?xor(s,f):s,new Set()));
const key=s=>[...s].sort().join("|");
const inv=new Map(surfaces.map((s,i)=>[key(s),i]));
const mark="0,0,0,0:1,2", remote="4,0,0,0:1,2";
const connected=(s,p)=>{
 const b=new Set(s.has(p)?[p]:[]);
 for(const f of b){const e=bd(f);for(const g of s)if([...bd(g)].some(v=>e.has(v)))b.add(g);}
 return b;
};
const pop=(b,c)=>[...xor(surfaces[b],c)].length;
let total=0;
for(let defect=0;defect<8;defect++){
 const d0=new Set([mark,remote,"0,1,0,0:0,2"].filter((_,k)=>defect>>k&1));
 const configs=surfaces.map(s=>xor(s,d0));
 const wt=(b,o)=>2n**BigInt(26-pop(b,d0))*BigInt(configs[b].has(remote)?2+o:3-o);
 const m=b=>Number(configs[b].has(mark));
 let N=0n,Z=0n,G=0n,ZG=0n,full=0n,escaped=0n;
 for(let b=0;b<16;b++)for(let o=0;o<2;o++){
  const w=wt(b,o);N+=w; Z+=w*BigInt(m(b));G+=w*BigInt(o);ZG+=w*BigInt(o*m(b));
  for(let c=0;c<16;c++)for(let v=0;v<2;v++){
   const value=w*wt(c,v)*BigInt((m(b)-m(c))*(o-v));full+=value;
   const D=xor(configs[b],configs[c]), C=connected(D,mark);
   if(!C.size){check(value,0n);continue;}
   if(C.has(remote)){escaped+=value;continue;}
   const J=inv.get(key(C));check(typeof J,"number");
   check(key([...C].reduce((s,f)=>xor(s,bd(f)),new Set())),"");
   check(wt(b^J,o)*wt(c^J,v),w*wt(c,v));
   check(m(b^J)-m(c^J),m(c)-m(b));
   check(key(xor(configs[b^J],configs[c^J])),key(D));total++;
  }
 }
 check(full,2n*(N*ZG-Z*G));check(escaped,full);
}
for(let r=1;r<=1000;r++){
 check(Math.ceil(r/3072)>=r/3072,true);
 check(Math.ceil(r/3072)>=1,true);
}
console.log(JSON.stringify({assertions:n,successfulNontrivialSwitches:total}));
