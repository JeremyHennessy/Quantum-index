// Exact independent fixture for the closed sheet geometry and parity decoder.
let checks=0;const ok=x=>{if(!x)throw Error("sheet or decode check");checks++};
// Dual yz planes, indexed by x and t. Sparse enumeration on 2x2 planes.
const L=2,C=3,A=L*L,all=(1<<(C*A))-1,edges=new Map();
for(let c=0;c<C;c++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
 const bit=1<<(c*A+y*L+z);
 for(const e of [[c,"y",y,z],[c,"y",y,(z+1)%L],[c,"z",y,z],[c,"z",(y+1)%L,z]]){
 const k=e.join(":");edges.set(k,(edges.get(k)||0)^bit);
 }
}
const pop=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const fl=q=>{let mask=0;for(let c=0;c<C;c++)if(q>>c&1)mask|=((1<<A)-1)<<(c*A);return mask;};
const allowed=[];let closed=0;
for(let mask=0;mask<=all;mask++){
 if([...edges.values()].some(e=>pop(mask&e)%2))continue;closed++;
 const q=Array.from({length:C},(_,c)=>mask>>(c*A)&1).reduce((r,b,c)=>r|(b<<c),0);
 ok(mask===fl(q));
 if(!(pop(q)%2))allowed.push(q);
}
ok(closed===2**C);ok(allowed.length===2**(C-1));
const parityDecoder=value=>{
 let q=0, least=Infinity, swap=0;
 for(let c=0;c<C;c++){const neg=pop(value&(((1<<A)-1)<<(c*A)));if(2*neg>A)q|=1<<c;
 const penalty=Math.abs(A-2*neg);if(penalty<least){least=penalty;swap=c;}}
 return value^fl(pop(q)%2?q^(1<<swap):q);
};
let good=0;
for(let mask=0;mask<=all;mask++){
 const decoded=parityDecoder(mask);
 ok(allowed.some(q=>(mask^decoded)===fl(q)));
 ok(allowed.every(q=>pop(decoded)<=pop(mask^fl(q))));
 if(Array.from({length:C},(_,c)=>2*pop(mask&(((1<<A)-1)<<(c*A)))<A).every(Boolean)){
  good++;ok(decoded===mask);ok(allowed.filter(q=>pop(mask^fl(q))===pop(mask)).length===1);
  for(const q of allowed)ok(parityDecoder(mask^fl(q))===mask);
 }
}
for(let ly=1;ly<=10;ly++)for(let lz=1;lz<=10;lz++){
 const a=ly*lz,bins=Array(16).fill(0);
 for(let y=0;y<ly;y++)for(let z=0;z<lz;z++)bins[(y%4)*4+z%4]++;
 ok(Math.max(...bins)>=Math.ceil(a/16));
 // Every half-plane-sized witness subset has at least this many of one residue.
 ok(Math.ceil(Math.ceil(a/2)/16)===Math.ceil(a/32));
}
console.log({checks,closed,admissibleClasses:allowed.length,strictMajorityCases:good});
