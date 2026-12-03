import assert from 'node:assert/strict';
const d=0, dirs=[0,1,2,3], planes=dirs.flatMap(a=>dirs.filter(b=>b>a).map(b=>[a,b]));
let checks=0;
const ck=(val)=>{assert.ok(val);checks++;};
const char=([a,b])=>(a===d?0:1<<(a-1))^(b===d?0:1<<(b-1));
const pc=planes.map(char);
ck(pc.every(x=>x));ck(new Set(pc).size===6);
for (const [i,p] of planes.entries()) for (const [j,q] of planes.entries()) {
  ck(((char(p)^char(q))===0)===(i===j));
  for (const [k,r] of planes.entries()) {
    const deg=dirs.map(a=>[p,q,r].filter(z=>z.includes(a)).length).sort();
    ck(((pc[i]^pc[j]^pc[k])===0)===(deg.join(",")==="0,2,2,2"));
  }
}
for(const [a,b] of planes)for(const c of dirs)
  ck((char([a,b])===(c===d?0:1<<(c-1)))===(a===d&&b===c));
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(y=>[x,...y])):[[]];
const route=(x,y,order)=>{
  const u=x.slice(),v=[u.slice()];
  for(const a of order)while(u[a]!==y[a]){u[a]+=Math.sign(y[a]-u[a]);v.push(u.slice());}
  return v;
};
const pts=[[0,0,0,0],[3,-3,1,-1],[-2,4,0,-2],[1,-1,4,3],[3,4,-4,0]];
for(let mask=0;mask<8;mask++){
  const flip=x=>x.map((v,i)=>i>0&&(mask&(1<<(i-1)))?-v:v);
  for(const p of pts)for(const q of pts)for(const order of perms(dirs))
    ck(JSON.stringify(route(p,q,order).map(flip))===JSON.stringify(route(flip(p),flip(q),order)));
}
console.log(checks+" affine reflection and route checks passed");
