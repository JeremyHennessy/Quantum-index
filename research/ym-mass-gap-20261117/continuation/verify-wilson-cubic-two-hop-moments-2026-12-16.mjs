const k=(x,y,z,a)=>[x,y,z,a].join(',');
const parse=s=>s.split(',').map(Number), key=m=>[...m].filter(([e,t])=>t).sort((a,b)=>a[0]<b[0]?-1:1).map(([e,t])=>e+':'+t).join(';');
const f=(xyz,i,j)=>{const v=[...xyz],w=[...xyz];v[i]++;w[j]++;return [k(...xyz,i),k(...v,j),k(...w,i),k(...xyz,j)].sort();};
const deg=(m,v)=>{let a=[];for(let i=0;i<3;i++){const w=[...v];w[i]--;a.push(m.get(k(...v,i))||0,m.get(k(...w,i))||0);}const s=a.reduce((p,q)=>p+q);return !(s%2)&&Math.max(...a)*2<=s;};
const adjacent=e=>{const a=parse(e),i=a.pop();return [0,1,2].filter(j=>j!==i).flatMap(j=>{const b=[...a];b[j]--;return[f(a,i,j),f(b,i,j)];});};
const seed=f([0,0,0],0,1), m0=new Map(seed.map(e=>[e,4]));
const seen1=new Map(),seen2=new Map();let checks=0;
const eq=(x,m)=>{if(!x)throw Error(m);checks++;};
function list(m){
 const face=new Map(), out=[];
 for(const e of m.keys())for(const p of adjacent(e))face.set(p.join('|'),p);
 for(const p of face.values()){
  const labels=p.map(e=>m.get(e)||0);
  for(let mask=1;mask<15;mask++){
   const ds=labels.map((_,i)=>mask&(1<<i)?-1:1);
   if(ds.some((s,i)=>labels[i]+s<0)||2+ds.reduce((v,s,i)=>v+s*(labels[i]+1),0)!==0)continue;
   const q=new Map(m),verts=new Map();
   p.forEach((e,i)=>{if(labels[i]+ds[i])q.set(e,labels[i]+ds[i]);else q.delete(e);const v=parse(e),a=v.pop(),w=[...v];w[a]++;verts.set(v.join(','),v);verts.set(w.join(','),w);});
   if([...verts.values()].some(v=>!deg(q,v)))continue;
   eq([...q.values()].reduce((s,t)=>s+t*(t+2),0)===96,'energy');
   out.push({q,p});
  }
 }
 return out;
}
for(const {q,p} of list(m0)){
 eq(q.size===7&&p.filter(e=>m0.has(e)).length===1,'one detour');
 const k=key(q);eq(!seen1.has(k),'unique first hop');seen1.set(k,{q,p});
}
for(const {q,p} of seen1.values())for(const {q:s,p:r} of list(q)){
 const id=key(s),orig=key(m0);
 if(id!==orig){
  eq(s.size===10&&r.every(e=>!p.includes(e)),'disjoint second detour');
  eq(r.some(e=>seed.includes(e)),'second hop tied to root');
 }else eq(p.join()===r.join(),'return is same face');
 const old=seen2.get(id)??[];old.push([p,r]);seen2.set(id,old);
}
eq(seen1.size===12&&seen2.size===47,'exact neighborhood counts');
for(const [id,ways] of seen2)if(id===key(m0))eq(ways.length===12,'return multiplicity');
else {eq(ways.length===2,'two forward orderings');eq(ways[0][0].join()===ways[1][1].join()&&ways[0][1].join()===ways[1][0].join(),'orders reversed');}
eq(4*12*12+16*46===1312,'exact fourth moment numerator');
eq(576*82===9*4*1312,'positive weight bound');
console.log({checks,first:seen1.size,twoStepOutput:seen2.size,rootReturns:seen2.get(key(m0)).length});
