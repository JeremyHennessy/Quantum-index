// Node >=18, exact quaternion/geometry checks, no external inputs.
import assert from "node:assert/strict";
const q=(a,d=1n)=>({a:a.map(BigInt),d});
const I=q([1,0,0,0]),Z=q([0,1,0,0]),H=q([0,0,1,0]);
const scale=(x,t)=>q(x.a.map(z=>z*BigInt(t)),x.d);
const adj=x=>q(x.a.map((n,i)=>i===0?n:-n),x.d);
const sum=(x,y)=>q(x.a.map((n,i)=>n*y.d+y.a[i]*x.d),x.d*y.d);
const mul=(x,y)=>{
 const [a,b,c,d]=x.a,[e,f,g,h]=y.a;
 return q([a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e],x.d*y.d);
};
const prod=vs=>vs.reduce(mul,I),abs=x=>x<0n?-x:x,eq=(x,y)=>x.a.every((v,i)=>v*y.d===y.a[i]*x.d);
function cayley(x,y,z,w) {const a=x*x,b=y*y+z*z+w*w;return q([a-b,2n*x*y,2n*x*z,2n*x*w],a+b)}
function trace(q1){return q([q1.a[0],0,0,0],q1.d)}
function coefficient(us,vs,mask){
 const factors=us.map((u,j)=>sum(u,scale(vs[j],mask&(1<<j)?-1:1)));
 const x=trace(prod(factors));return q(x.a,16n*x.d);
}
const pop=x=>x.toString(2).replaceAll('0','').length;
const centers=Array.from({length:16},(_,m)=>m).filter(m=>pop(m)%2===0);
const gauges=(vs,m)=>vs.map((v,j)=>m&(1<<j)?scale(v,-1):v);
let seed=91831;const n=()=>BigInt((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%19)-9n;
const unit=()=>cayley(1n+abs(n()),n(),n(),n());
let pairCases=0,centersChecked=0,coefficientChecks=0,cutChecks=0,loopsChecked=0,graphChecks=0;
for(let k=0;k<300;k++){
 const P=k===0?I:unit(),Q=k===0?scale(I,-1):unit();
 const us=[I,I,I,P],X=adj(mul(Z,P));
 assert(eq(prod([X,Z,P]),I));
 const build=Y=>[X,Y,Z,mul(adj(prod([X,Y,Z])),Q)];
 let vs=build(I),ys=build(H);
 const C=v=>sum(trace(prod([v[0],I,v[2],P])),trace(prod([I,v[1],I,v[3]])));
 const c=C(vs),d=C(ys);assert(eq(sum(c,d),q([2,0,0,0])));
 if(c.a[0]<c.d)vs=ys;assert(C(vs).a[0]>=C(vs).d);
 const f=centers.map(m=>coefficient(us,gauges(vs,m),0));
 assert(f.some(v=>16n*abs(v.a[0])>=v.d));
 let Fourier=q([0,0,0,0]);for(let j=0;j<8;j++){const m=centers[j];Fourier=sum(Fourier,scale(f[j],pop(m&5)%2?-1:1));centersChecked++;}
 const selected=C(vs);
 assert(eq(Fourier,q(selected.a,2n*selected.d)));
 for(const S of centers.filter(m=>pop(m)===2)){
   assert(centers.some(m=>{const v=coefficient(us,gauges(vs,m),S);return 16n*abs(v.a[0])>=v.d;}));
   coefficientChecks++;
 }
 pairCases++;
}
function geometry(L,M,c){
 const id=(x,y)=>((x+L)%L)+L*((y+M)%M), faces=[],dv=Array(L*M).fill(0);
 const color=(x,y)=>(x+y)%2;
 const shifts=[[0,0],[1,0],[1,1],[0,1]];
 for(let x=0;x<L;x++)for(let y=0;y<M;y++){
  const v=shifts.map(([a,b])=>({id:id(x+a,y+b),col:color(x+a,y+b),a,b}));
  const pr=v.filter(x=>x.col===c),du=v.filter(x=>x.col!==c);
  for(const p of pr)dv[p.id]++;
  faces.push({p:pr.map(p=>p.id), q:du.map(p=>p.id), f:v.map(p=>p.id), shifts:du.map(p=>[p.a,p.b])});
 }
 const vv=Array.from({length:L*M},(_,v)=>v).filter(v=>color(v%L,Math.floor(v/L))===c);
 assert.equal(new Set(faces.map(f=>f.p.slice().sort().join())).size,L*M);
 for(const i of vv)assert.equal(dv[i],4);
 for(const f of faces){const n=faces.filter(g=>g.f.some(v=>f.f.includes(v)));assert.equal(n.length,9);graphChecks++;}
 return {faces,vv};
}
// Verify dual parity and loop/wrap checks directly for all nontrivial assignments in 4×4,
// and for deterministic cuts in a larger even 2-torus.
for(const [L,M] of [[4,4],[4,6],[6,8],[10,12]])for(let c=0;c<2;c++){
 const {faces,vv}=geometry(L,M,c),u=vv[0],v=vv.at(-1);
 const from=new Map([[u,[]]]),todo=[u];
 for(const a of todo)for(let k=0;k<faces.length;k++)if(faces[k].p.includes(a)){
  const b=faces[k].p.find(b=>b!==a);
  if(!from.has(b)){from.set(b,[...from.get(a),k]);todo.push(b);}
 }
 assert.equal(todo.length,vv.length);
 const path=from.get(v);
 for(let qn=0;qn<(L===4&&M<=6?1<<(vv.length-2):180);qn++){
  const set=new Set([u]);
  for(let j=1;j<vv.length-1;j++)if(L===4&&M<=6 ? qn&(1<<(j-1)):(n()&1n)!==0n)set.add(vv[j]);
  const bc=faces.map(f=>set.has(f.p[0])!==set.has(f.p[1]));
  const ar=Array.from({length:L*M},()=>[]);
  for(let k=0;k<faces.length;k++)if(bc[k])for(const a of faces[k].q)ar[a].push(k);
  assert(ar.every(l=>l.length%2===0)); assert.equal(path.filter(k=>bc[k]).length%2,1);
  const used=new Set();let oddContractible=false,long=false;
  for(let k=0;k<faces.length;k++)if(bc[k]&&!used.has(k)){
   const start=faces[k].q[0];let at=start,sx=0,sy=0,len=0,hits=0;
   do {
    const e=ar[at].find(e=>!used.has(e));assert(e!==undefined);used.add(e);
    const f=faces[e],i=f.q.indexOf(at),j=1-i;
    sx+=f.shifts[j][0]-f.shifts[i][0];sy+=f.shifts[j][1]-f.shifts[i][1];
    at=f.q[j];len++;hits+=path.includes(e)?1:0;
   }while(at!==start);
   assert.equal(sx%L,0);assert.equal(sy%M,0);
   if(sx||sy){assert(len>=Math.min(L,M));long=true;}else if(hits%2)oddContractible=true;
   loopsChecked++;
  }
  assert(oddContractible||long);cutChecks++;
 }
}
console.log(JSON.stringify({pairCases,centersChecked,coefficientChecks,graphChecks,cutChecks,loopsChecked}));
