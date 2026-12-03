/* Exact integer stencil witness for two negative adjacent center plaquettes.
   Each level uses rational coefficients with denominator 16^n; BigInt supplies numerators. */
const assert=(ok,m)=>{if(!ok)throw Error(m);};
const off=[1,64,4096,262144], orient=67108864;
const p=32*off.reduce((a,b)=>a+b,0), q=p+off[2]; // 12 faces separated along the 3rd direction.
const add=(m,k,a)=>{const h=(m.get(k)||0n)+a;if(h)m.set(k,h);else m.delete(k);};
const adj=new Map();
for(const x of [p,q]){
 add(adj,x,1n); add(adj,x+off[1],-1n);
 add(adj,x+orient,-1n); add(adj,x+off[0]+orient,1n);
}
let w=new Map(), den=1n, found;
for(let level=1;level<=12;level++){
 const nxt=new Map();
 for(const [k,a] of w){add(nxt,k,8n*a);for(const e of off){add(nxt,k-e,a);add(nxt,k+e,a);}}
 for(const [k,a] of adj)add(nxt,k,a*den);
 w=nxt;den*=16n;
 const f=new Map(); // use a distinct encoded slot for each oriented face.
 for(const [k,a] of w){
   const i=Math.floor(k/orient),x=k%orient;
   for(let j=0;j<4;j++)if(j!==i){
     const lo=Math.min(i,j),hi=Math.max(i,j),slot=1+lo*4+hi,sg=i===lo?1n:-1n;
     add(f,x+slot*orient,sg*a);add(f,x-off[j]+slot*orient,-sg*a);
   }
 }
 let norm=0n;for(const a of f.values())norm+=a*a;
 const u=f.get(p+2*orient), v=f.get(q+2*orient);
 assert(u===v,"translation-reflection symmetry of target pair");
 const signed=norm-2n*(u*u+v*v);
 if(!found&&signed<0n){const table={};for(const [k,a] of f){const slot=Math.floor(k/orient);table[slot]=(table[slot]||0n)+a*a;}found={level,den:String(den),signed:String(signed),raw:String(norm),entries:w.size,p:String(u),q:String(v),table:Object.fromEntries(Object.entries(table).map(([k,z])=>[k,String(z)]))};}
 if(found)break;
}
assert(found&&found.level===2&&found.signed==="-1920"&&found.raw==="34944"&&found.p==="96"&&found.q==="96","explicit compact action witness");
console.log(JSON.stringify(found));
