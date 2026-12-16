import assert from 'node:assert/strict';
const dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0);
const key=s=>Array.from(s).sort().join('|');
const sym=(u,v)=>new Set([...u,...v].filter(x=>u.has(x)!==v.has(x)));
const coord=(i,a)=>[a+(i&1),(i>>1)&1,(i>>2)&1];
const ed=(x,y)=>[x.join(''),y.join('')].sort().join('-');
const cycle=p=>new Set(p.map((x,j)=>ed(x,p[(j+1)%p.length])));
function loops(a){
 const out=new Map();
 function walk(q){
  if(q.length<6){for(const t of [1,2,4]){const j=q.at(-1)^t;if(!q.includes(j))walk([...q,j]);}return;}
  if(![1,2,4].includes(q[0]^q.at(-1)))return;
  const u=[0,1,2,3,4,5,6,7].filter(x=>!q.includes(x)),e=cycle(q.map(i=>coord(i,a)));
  out.set(key(e),{e,u});
 }
 for(let i=0;i<8;i++)walk([i]);return [...out.values()];
}
const faces=[];
for(let x=0;x<3;x++)for(let y=0;y<2;y++)for(let z=0;z<2;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 let a=[x,y,z],b=[...a],c=[...a],d=[...a];b[i]++;c[i]++;c[j]++;d[j]++;
 if(c[0]<=2&&c[1]<=1&&c[2]<=1)faces.push(cycle([a,b,c,d]));
}

const I=[2,0,0,0],axes=Array.from({length:4},(_,i)=>I.map((_,j)=>j===i?2:0));
const units=[...axes,...axes.map(a=>a.map(x=>-x)),...Array.from({length:16},(_,i)=>I.map((_,j)=>i&(1<<j)?1:-1))];
function mul([a,b,c,d],[p,q,r,s]){return [(a*p-b*q-c*r-d*s)/2,(a*q+b*p+c*s-d*r)/2,(a*r-b*s+c*p+d*q)/2,(a*s+b*r-c*q+d*p)/2];}
function path(es){
 const adj={};
 for(const e of es){const [a,b]=e.split('-');(adj[a]??=[]).push(b);(adj[b]??=[]).push(a);}
 const s=Object.keys(adj)[0],q=[s];let a=s,b=adj[a][0];
 while(s!==b){q.push(b);[a,b]=[b,adj[b].find(p=>p!==a)];}
 return q.map((a,i)=>[ed(a.split(''),q[(i+1)%q.length].split('')),a<q[(i+1)%q.length]]);
}
function integral(es,split=new Set()){
 const paths=es.map((s,j)=>path(s).map(([e,up])=>[split.has(e)?e+'#'+(j<2?0:1):e,up]));
 const count={}, by={};
 for(const p of paths)for(const [e] of p)count[e]=(count[e]??0)+1;
 const root={};function rr(x){return root[x]===undefined?x:rr(root[x]);}
 for(const e in count)if(!e.includes('#')){const [a,b]=e.split('-');if(rr(a)!==rr(b)){root[rr(a)]=rr(b);by[e]=I;}}
 const live=Object.keys(count).filter(e=>!(e in by));let den=1,num=0;
 for(const e of live){assert.ok(count[e]===2||count[e]===4);den*=count[e]===2?4:24;}
 function walk(i){if(i<live.length){const e=live[i];for(const x of count[e]===2?axes:units){by[e]=x;walk(i+1);}return;}
 let v=1;
 for(const p of paths){let t=I;for(const [e,up] of p){const x=by[e];t=mul(t,up?x:[x[0],-x[1],-x[2],-x[3]]);}v*=t[0];}
 assert.ok(Number.isSafeInteger(v));num+=v;
 }
 walk(0);assert.ok(Number.isSafeInteger(num)&&Number.isSafeInteger(den));const u=num/(4*den); assert.ok(Number.isInteger(u*1024)&&num*1024===u*1024*(4*den));return u;
}

const fs=faces.filter(f=>[...f].every(e=>e.split('-').every(p=>p[0]!=='2')));
const range=(n)=>Array.from({length:n},(_,i)=>i);
function coeff(u,v,p,q){
 const common=[...u].filter(e=>p.has(e)&&v.has(e)&&q.has(e)),base=9-1.5*sym(u,p).size, sz=1<<common.length;
 const a=range(sz).map(m=>integral([u,p,v,q],new Set(common.filter((e,i)=>m&(1<<i)))));
 // a[m] is the amplitude with all specified bits trivial; Möbius inversion.
 const factors={};
 for(let m=0;m<sz;m++)for(let n=m;n<sz;n++)if((n&m)===m){
  const bits=[...n.toString(2)].filter(x=>x==="1").length, extra=[...(n^m).toString(2)].filter(x=>x==="1").length;
  const adj=common.length-[...m.toString(2)].filter(x=>x==="1").length,E=base-4*adj;
  if(E)factors[E]=(factors[E]??0)+(-1)**extra*a[n];
 }
 return factors;
}
const bins=(a,b,f=1)=>{for(const [k,v] of Object.entries(b))a[k]=(a[k]??0)+f*v;return a;};
const reduce=a=>Object.entries(a).reduce((s,[k,v])=>s+v/Number(k),0);
function off(u,v){
 const tar=key(sym(u,v));
 let b={};
 for(let i=0;i<fs.length;i++)for(let j=i+1;j<fs.length;j++)if(key(sym(fs[i],fs[j]))===tar){
  bins(b,coeff(u,v,fs[i],fs[j])); bins(b,coeff(u,v,fs[j],fs[i]));
 }
 return b;
}
// translate into nonnegative coordinates with one-cell padding.
function en(a,b){return [a.join(''),b.join('')].sort().join('-');}
const shift=s=>new Set([...s].map(e=>en(...e.split('-').map(v=>v.split('').map(x=>Number(x)+2)))));
const rect=cycle([[0,0,0],[1,0,0],[2,0,0],[2,1,0],[1,1,0],[0,1,0]]);
const lg=loops(0);
const cs=lg.find(v=>(v.u[0]^v.u[1])===1);
const candidateFaces=[];
for(let x=1;x<=5;x++)for(let y=1;y<=5;y++)for(let z=1;z<=5;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 let a=[x,y,z],b=[...a],c=[...a],d=[...a];b[i]++;c[i]++;c[j]++;d[j]++;
 candidateFaces.push(cycle([a,b,c,d]));
}
function diag(raw){
 const u=shift(raw);let ans={};let count=0;const families={};
 for(const f of candidateFaces){
  const n=[...f].filter(e=>u.has(e)).length;
  if(!n)continue;
  count++;
  const c=coeff(u,u,f,f); const key=JSON.stringify(c);
  families[n+":"+key]=(families[n+":"+key]??0)+1;
  bins(ans,c);bins(ans,{"-6":.25},-1);
 }
 return {count,ans,families,val:reduce(ans)};
}
const A=diag(rect),B=diag(cs.e), offdiag={};
const group=lg.filter(v=>(v.u[0]^v.u[1])===1);
for(let i=0;i<group.length;i++)for(let j=i+1;j<group.length;j++){
 const a=group[i],b=group[j],s=((a.u[0]^b.u[0])&2)?-1:1;
 bins(offdiag,off(a.e,b.e),s/2);
}

assert.deepEqual(A.families,{'1:{"-7":0.1875,"-3":0.0625}':18,'3:{"3":0.0625,"-9":0.1875,"-5":0,"-1":0}':2});
assert.deepEqual(B.families,{'1:{"-7":0.1875,"-3":0.0625}':14,'3:{"3":0.0625,"-9":0.1875,"-5":0,"-1":0}':2,'2:{"-8":0.1875,"-4":0}':2});
assert.deepEqual(offdiag,{'3':0,'-3':0});
for(const a of [A.ans,B.ans]){
 // Compute all sums with common denominator 16*2520 in integer arithmetic.
 for(const [k,v] of Object.entries(a)){assert.ok(Number.isInteger(v*16));assert.equal(2520%Math.abs(Number(k)),0);}
}
const toInt=a=>Object.entries(a).reduce((s,[k,v])=>s+2520/Number(k)*(v*16),0);
assert.equal(toInt(A.ans),-960);
assert.equal(toInt(B.ans),1470);
assert.equal(toInt(B.ans)-toInt(A.ans),2430);
let tested=0;
const byGroup=new Map();
for(const u of lg)for(const v of lg){
 if((u.u[0]^u.u[1])!==(v.u[0]^v.u[1]))continue;
 if(key(u.e)===key(v.e))continue;
 const result=off(u.e,v.e);
 for(const val of Object.values(result))assert.ok(Number.isInteger(16*val));
 tested++;
}
console.log(JSON.stringify({sameAxisOrderedPairs:tested,rectIncident:A.families,chairIncident:B.families,cartanSlotCorrection:offdiag,deltaNumerator:2430,deltaDenominator:40320}));
{
const fs=faces.filter(f=>[...f].every(e=>e.split('-').every(p=>p[0]!=='2')));
let checks=0, totals={};
const L0=loops(0);
for(let axis=0;axis<3;axis++){
 const [j,h]=[0,1,2].filter(a=>a!==axis);
 let matrix=0;
 for(const u of L0.filter(a=>(a.u[0]^a.u[1])===(1<<j)))for(const v of L0.filter(a=>(a.u[0]^a.u[1])===(1<<h))){
 const tar=key(sym(u.e,v.e));const w=fs.flatMap((a,i)=>fs.slice(i+1).filter(b=>key(sym(a,b))===tar).map(b=>[a,b]));
 assert.equal(w.length,1);
 const same=Boolean((u.u[0]&(1<<axis))===(v.u[0]&(1<<axis)));
 let coeff=0;
 for(let i=0;i<2;i++){
  const p=w[0][i],q=w[0][1-i],base=9-1.5*sym(u.e,p).size;
  const e=[...u.e].filter(x=>p.has(x)&&v.e.has(x)&&q.has(x));
  assert.equal(e.length,Number(same));
  const all=integral([u.e,p,v.e,q]);
  const lo=e.length?integral([u.e,p,v.e,q],new Set(e)):all;
  const hi=all-lo;
  if(base)coeff+=lo/base;
  if(e.length)coeff+=hi/(base-4);
  const tag=[same,base,all,lo,hi].join(',');
  totals[tag]=(totals[tag]??0)+1;
  checks+=2;
 }
 matrix+=(same?1:-1)*coeff/4;
 totals['axis'+axis]=matrix;
 }
}

for(let i=0;i<3;i++)assert.ok(Math.abs(totals['axis'+i]-1/12)<1e-15);
assert.deepEqual(totals,{"false,-3,0.0625,0.0625,0":24,"false,0,0.0625,0.0625,0":24,axis0:totals.axis0,"true,3,0.0625,0.0625,0":24,"true,0,0.0625,0.0625,0":24,axis1:totals.axis1,axis2:totals.axis2});
console.log(JSON.stringify({checks,totals}));

}

