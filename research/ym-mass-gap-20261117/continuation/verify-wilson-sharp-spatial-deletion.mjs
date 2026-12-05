import assert from 'node:assert/strict';
const O=[[0,1],[0,2],[1,2],[0,3],[1,3],[2,3]], dims=[[4,4,4,4],[4,6,4,6],[6,4,6,8]];
const seq=(n)=>Array.from({length:n},(_,i)=>i);
const grid=L=>L.reduce((g,l)=>g.flatMap(x=>seq(l).map(i=>[...x,i])),[[]]);
const mod=(i,l)=>(i+l)%l; let exact=0;
for(const L of dims){
 const G=grid(L);
 // Tile shares are stored in quarters. Map a corner of a reflected
 // elementary tile back to the seed tile by reversing odd coordinates.
 for(let mask=0;mask<64;++mask){
  for(const [oi,p] of O.entries()){
   const z=[0,1,2,3].filter(j=>!p.includes(j));
   for(const x of G){
    const incident=new Set();let w=0;
    for(let s=0;s<4;++s){
     const b=x.slice();z.forEach((j,k)=>b[j]=mod(x[j]-((s>>k)&1),L[j]));
     incident.add(b.join(','));
     const u=z.map(j=>(x[j]-b[j]+L[j])%L[j] ^ (b[j]&1));
     const local=u[0]+2*u[1];
     if(!p.includes(3)&&((mask+13*oi)>>(local+1)&1))++w;
    }
    assert(incident.size===4 && (w===0 || w===4));
    if(p.includes(3))assert(w===0);
    ++exact;
   }
  }
 }
}
console.log(exact+' exact reflected boundary-weight checks');
