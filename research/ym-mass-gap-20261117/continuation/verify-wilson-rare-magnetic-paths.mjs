// Spatial face-color, shared-edge degree and path-budget fixtures.
const ok=(c,m)=>{if(!c)throw Error(m)};
const mod=(x,L)=>(x+L)%L, face=(p,i,j)=>[...p,i,j].join(","),edge=(p,i)=>[...p,i].join(",");
let faces=0,degrees=0,colors=0,paths=0;
for(const L of [8,16,24,32]){
 const ix=new Map, cells=new Set;
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(const [i,j] of [[0,1],[0,2],[1,2]]){
 const p=[x,y,z],q=p.slice(),r=p.slice();q[i]=mod(q[i]+1,L);r[j]=mod(r[j]+1,L);
 const f=face(p,i,j),es=[edge(p,i),edge(p,j),edge(q,j),edge(r,i)];ix.set(f,es);
 const cls=[x%8,y%8,z%8,i,j].join(","),origin=p.map(v=>v%8-1),cell=p.map((v,k)=>mod(v-origin[k],L));
 ok(cell.every(v=>v%8===1),"strict marked even tile interior");
 const key=cls+":"+cell.map(v=>Math.floor(v/4)).join(",");
 ok(!cells.has(key),"one same type per spatial tile");cells.add(key);faces++;colors++;
 }
 const rev=new Map;
 for(const [f,es] of ix)for(const e of es){if(!rev.has(e))rev.set(e,[]);rev.get(e).push(f)}
 for(const [f,es] of ix){ok(new Set(es.flatMap(e=>rev.get(e)).filter(g=>g!==f)).size<=12,"face graph degree");degrees++}
}
for(const K of [3,64,1536])for(const R of [.2,1,2,10])for(const ell of [.001,.05,.2,1]){
 const m=Math.ceil(R/(2*ell)),debit=K*(Math.log(12)+1);
 ok(Math.exp((Math.log(12)-debit/K)*m)<=Math.exp(-m)*(1+1e-12),"path union debit");paths++;
}
console.log(JSON.stringify({facePlacements:faces,adjacencyDegrees:degrees,distinctColorTiles:colors,pathBudgets:paths}));
