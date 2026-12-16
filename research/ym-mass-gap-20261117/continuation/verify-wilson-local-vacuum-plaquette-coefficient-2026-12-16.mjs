import assert from 'node:assert/strict';
let cases=0, cubes=0, plaquettes=0, cycles=0;
for(const L of [8,10,12]){
 const mod=x=>(x+L)%L, enc=([x,y,z])=>(x*L+y)*L+z;
 const dec=i=>[Math.floor(i/(L*L)),Math.floor(i/L)%L,i%L];
 const shift=(v,d,j=1)=>{const u=[...v];u[d]=mod(u[d]+j);return u};
 const edge=(a,b)=>a<b?String(a)+':'+b:String(b)+':'+a;
 const expected=new Set(), independent=new Set();
 for(let v=0;v<L**3;v++) for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const x=dec(v), xv=enc(shift(x,i)), xw=enc(shift(x,j)), xy=enc(shift(shift(x,i),j));
   expected.add([edge(v,xv),edge(xv,xy),edge(xy,xw),edge(xw,v)].sort().join('|'));
 }
 for(let v=0;v<L**3;v++){
   function next(cur,path,links){
    if(path.length===4){
      if(dec(cur).reduce((d,k,j)=>d+Math.min(mod(k-dec(v)[j]),mod(dec(v)[j]-k)),0)===1)
      independent.add([...links,edge(cur,v)].sort().join('|'));
      return;
    }
    for(let d=0;d<3;d++)for(const sign of [-1,1]){
      const u=enc(shift(dec(cur),d,sign));
      if(!path.includes(u))next(u,[...path,u],[...links,edge(cur,u)]);
    }
   }
   next(v,[v],[]);
 }
 assert.equal(expected.size,3*L**3);assert.deepEqual(independent,expected);cycles+=independent.size;cases++;
 for(let r=1;r<=L-1;r++){
  const support=new Set();
  for(let x=0;x<r;x++)for(let y=0;y<r;y++)for(let z=0;z<r;z++)for(let d=0;d<3;d++)
    support.add(edge(enc([x,y,z]),enc(shift([x,y,z],d))));
  let wt=0;for(const p of independent)if(p.split('|').some(e=>support.has(e)))wt++;
  assert.equal(wt,3*r*r*r+6*r*r);cubes++;plaquettes+=wt;
 }
}
console.log(JSON.stringify({tori:cases,bareCycles:cycles,cubes,plaquetteAdjacencies:plaquettes}));
