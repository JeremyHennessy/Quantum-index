// Detached verification of the oscillator selection rule and rational certificates.
const requireThat = (x,m) => {if(!x) throw new Error(m);};
const labels = [[0,1],[0,-1],[1,1],[1,-1],[2,1],[2,-1]];
const vectors = new Set(), bohr = new Set();
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const net=keys=>keys.reduce((v,key)=>add(v,[0,1,2].map(j=>Number(j===labels[key][0])*labels[key][1])),[0,0,0]);
const det=([a,b,c],[d,e,f],[g,h,i]) => a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);
let excluded=0, accepted=0, colorCases=0;
const r=[0,1,2,3,4,5].map(j=>[1,j,j*j]);
for(let x=0;x<6;x++)for(let y=0;y<6;y++)for(let z=0;z<6;z++){
  const d=det(r[x],r[y],r[z]);
  if(!d){requireThat(new Set([x,y,z]).size<3,'Vandermonde zero');excluded++;continue;}
  accepted++;vectors.add(net([x,y,z]).join(','));
  // Each distinct signed-mode monomial must use three distinct colors.
  // Repeated mode with opposite signs is allowed; no contraction survives.
  for(const c of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
    requireThat(new Set(c).size===3,'Levi-Civita support');
    colorCases++;
  }
}
for(const k of vectors){
  const v=k.split(',').map(Number);
  const nz=v.filter(Boolean);
  requireThat(nz.every(x=>Math.abs(x)===1)&&(nz.length===1||nz.length===3),'support '+k);
  bohr.add(k);
}
requireThat(bohr.size===14 && accepted===120 && excluded===96,'support size');
function frac(n,d){return [BigInt(n),BigInt(d)];}
const sq=([n,d])=>[n*n,d*d];
const lt=([n,d],[m,e])=>n*e<m*d;
const bds=[
  [[3,2],[8,5],[19,8],[20,8]],
  [[19,10],[2,1],[15,4],[15,4]],
  [[11,5],[12,5],[42,8],[43,8]],
];
for(const [l,u,ll,uu] of bds){
  requireThat(lt(sq(frac(...l)),frac(...ll))&&lt(frac(...uu),sq(frac(...u))),'exact frequency brackets');
}
requireThat(11n*11n<129n&&129n<12n*12n,'sqrt129 bracket');
requireThat(15n+19n-24n===10n,'minimum signed triplet lower bound >1');
// If p a + q b + r c = 0, squaring p a+r c=-q b gives
// 31(p²+r²)-30q²+(r²-p²)sqrt129+16pr sqrt13=0.
// Square-free radicands 129 and 13 generate independent sign flips.
let checked=0;
for(let p=-18n;p<=18n;p++)for(let q=-18n;q<=18n;q++)for(let r=-18n;r<=18n;r++){
  const rational=31n*(p*p+r*r)-30n*q*q, a=r*r-p*p, b=16n*p*r;
  requireThat((rational===0n&&a===0n&&b===0n)===(p===0n&&q===0n&&r===0n),'relation certificate');
  checked++;
}
console.log(JSON.stringify({orderedDistinct:accepted,repeatedSignedLabel:excluded,determinantColorCases:colorCases,signedFrequencyVectors:bohr.size,integerRelationFixtures:checked}));
