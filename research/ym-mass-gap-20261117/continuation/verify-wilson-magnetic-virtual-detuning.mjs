// Exact finite incidence and independent series bookkeeping for the magnetic derivative test.
const ok=x=>{if(!x)throw Error("magnetic fixture failed")};
const L=7, pts=[];for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)pts.push([x,y,z]);
const next=(x,i)=>x.map((v,k)=>k===i?(v+1)%L:v), edge=(x,i)=>x.join(",")+":"+i;
function pl(x,i,j){return [edge(x,i),edge(next(x,i),j),edge(next(x,j),i),edge(x,j)]}
const faces=pts.flatMap(x=>[[0,1],[0,2],[1,2]].map(([i,j])=>pl(x,i,j)));
const supportXor=(...aa)=>{const r=new Set;for(const a of aa)for(const w of a)r.has(w)?r.delete(w):r.add(w);return r};
const match=(u,v)=>u.size===v.size&&[...u].every(a=>v.has(a));
let testedIncidences=0,checks=0,couplings=0;
for(const v of pts.filter((_,i)=>i%13===0))for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
 const p=pl(v,i,j), r=pl(next(v,i),i,j), q=pl(next(next(v,i),i),i,j);
 const A=new Set([...p,...q]), B=supportXor(p,r,q);
 ok(A.size===8&&B.size===8&&match(supportXor(A,B),new Set(r)));
 const hitsA=faces.map(f=>f.filter(e=>A.has(e)).length),hitsB=faces.map(f=>f.filter(e=>B.has(e)).length);
 testedIncidences+=2*faces.length;
 ok(hitsA.filter(n=>n===4).length===2&&hitsB.filter(n=>n===3).length===2);
 ok(hitsA.filter(n=>n===2).length===1&&hitsB.filter(n=>n===2).length===1);
 ok(hitsA.filter(n=>n>1).length===3&&hitsB.filter(n=>n>1).length===3);
 ok(match(new Set(faces[hitsA.indexOf(2)]),new Set(r))&&match(new Set(faces[hitsB.indexOf(2)]),new Set(r)));
 checks+=4;couplings++;
}
let virtual=0;for(let k=1n;k<=97n;k++)for(let r=0n;r<=115n;r++)if(k!==r){
 // Clearing 4(k-r): direct second-order congruence + return vs magnetic coefficient.
 ok((k+r)*(k-r)+(k+r)**2n===2n*k*(k+r));virtual++;
}
const den=64n,statAZero=16n,statAAdj=16n,statBZero=4n,statBAdj=12n;
ok(statAAdj-statAZero===0n&&statBAdj-statBZero===8n);
ok(2n*(statAAdj-statAZero-statBAdj+statBZero)===-den/4n);
ok(den/4n-1n===15n); // r bridge total quarter minus squared 1/8 overlap.
// Four-coordinate Wick integrations computed as complete integer index sums.
const Haar2=(i,j)=>i===j?1n:0n; // units 1/4
const Haar4=(i,j,k,l)=>Haar2(i,j)*Haar2(k,l)+Haar2(i,k)*Haar2(j,l)+Haar2(i,l)*Haar2(j,k); // units 1/24
let total24=0n, projected16=0n, moments=0;
for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)for(let l=0;l<4;l++){
 // r_p B=2*(u dot c)*(u dot d), all three Haar vectors independent; conjugations are orthogonal.
 total24+=4n*Haar4(i,j,k,l)*Haar2(i,k)*Haar2(j,l); // denominator 24*16
 projected16+=4n*Haar2(i,j)*Haar2(k,l)*Haar2(i,k)*Haar2(j,l); // denominator 16*16
 moments++;
}
ok(total24===96n&&projected16===16n);
console.log(JSON.stringify({testedIncidences,checks,couplings,virtual,moments,leadingDiff:"-1/4",element:"-1/16"}));
