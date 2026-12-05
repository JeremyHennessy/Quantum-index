// Run: node verify-critical-plane-jet-residue-classes.mjs
const count = {criticalGrades:0,nonstarBoundaryIdentities:0,orderedTriplePairs:0,complementChecks:0};
const residues = new Set();
for(let n=1;n<=32000;n++){
 const K=n>>2, q=K>>1;
 if((n+q)%12) continue;
 const r=(n+q)/6, m=n-5*r, s=Math.floor((n+K)/2);
 const rem=n%32;
 if(![0,11,22].includes(rem) || r%2 || m%2!==Number(rem===11)) throw Error("residue or parity");
 if(!(2*r>q && 4*r>s) || 4*r+2*m!==n-q) throw Error("chart support");
 residues.add(rem); count.criticalGrades++; count.nonstarBoundaryIdentities++;
}
if(residues.size!==3 || count.criticalGrades!==3000) throw Error("missing critical grades");
const pop=n=>n.toString(2).replaceAll("0","").length;
const triples=Array.from({length:64},(_,i)=>i).filter(i=>pop(i)===3);
const orbits=Array(4).fill(0);
for(const a of triples) for(const b of triples){
 const i=pop(a&b); orbits[i]++; count.orderedTriplePairs++;
 if(pop(a&(63^b))!==3-i || pop((63^a)&b)!==3-i) throw Error("incorrect complement action");
 count.complementChecks+=2;
}
if(orbits.join()!=="20,180,180,20") throw Error(orbits);
for(let j=0;j<5;j++) for(const a of triples){
 const x=(u)=>Number(Boolean(u&(1<<j)))-Number(Boolean(u&32));
 if(x(63^a)!==-x(a)) throw Error("standard complement parity");
 count.complementChecks++;
}
console.log(JSON.stringify({...count,orbits,residues:[...residues].sort((a,b)=>a-b)}));
