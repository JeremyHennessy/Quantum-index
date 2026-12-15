// Exact support and Fourier-index fixture; Node.js.
const verify=function(){
 const assert=(p,m)=>{if(!p)throw Error(m)};
 let checked=0,unguarded=0,routed=0;
 const signs=Array.from({length:16},(_,s)=>Array.from({length:4},(_,j)=>s>>j&1?1:-1));
 for(const L of [8,12]){
  const eid=(x,d)=>x.map(v=>(v+L)%L).join(',')+':'+d;
  const step=(x,d)=>x.map((v,k)=>v+(k===d));
  const face=(x,d,e)=>[eid(x,d),eid(step(x,d),e),eid(step(x,e),d),eid(x,e)];
  const E=new Set();for(let x=0;x<3;x++)for(const l of face([x,0,0],0,1))E.has(l)?E.delete(l):E.add(l);
  assert(E.size===8,'cubic outline');
  const fs=[];for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)
   for(let d=0;d<3;d++)for(let e=d+1;e<3;e++)fs.push(face([x,y,z],d,e));
  const isCore=p=>p.some(e=>E.has(e)), core=fs.filter(isCore);
  assert(core.length===27,'core size');
  for(const p of core)for(const q of fs){
   if(!p.some(e=>q.includes(e)))continue;
   if(!isCore(q))unguarded++;
   for(const a of signs)for(const b of signs){
    const w=new Map();for(let k=0;k<4;k++){w.set(p[k],(w.get(p[k])||0)+a[k]);w.set(q[k],(w.get(q[k])||0)+b[k]);}
    checked++;
    if(![...w].some(([e,n])=>n&&E.has(e)))continue;
    routed++;
    for(const [,n] of w)assert(Math.abs(n)<=2,'wrong harmonic');
    if(!isCore(q))assert(p.some(e=>E.has(e)&&Math.abs(w.get(e))===1),'outer face cancelled marked edge');
   }
  }
 }
 // Exact two-rotor frequencies: exterior zero does not zero either mixed line, and the converse fails.
 const a=[3,0],b=[2,-1],f=([i,j])=>[i+j,j,i,i+2*j];
 assert(JSON.stringify(f(a))==='[3,0,3,3]' && JSON.stringify(f(b))==='[1,-1,2,0]','rotor frequencies');
 return {pairCharacters:checked,routedCharacters:routed,outsideFacesWithCoreOverlap:unguarded};
};
console.log(JSON.stringify(verify()));
