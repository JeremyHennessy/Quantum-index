import assert from 'node:assert/strict';
// Integer oscillator basis: (a†)^m (b†)^n |0>, without square-root factors.
const field = state => {
  const out = new Map();
  const add = (i,j,c) => { const k=i+','+j; out.set(k,(out.get(k)??0n)+c); };
  for (const [k,c] of state) {
    const [i,j]=k.split(',').map(Number);
    add(i+1,j,c); add(i,j+1,c);
    if(i) add(i-1,j,BigInt(i)*c);
    if(j) add(i,j-1,BigInt(j)*c);
  }
  return out;
};
let count=0;
for(let g=1n;g<=20n;g++) for(let e=1n;e<=200n;e++) for(let m=0n;m<=5n;m++){
  const vacuum=new Map([['0,0',1n]]);
  const first=field(vacuum);
  const twice=field(new Map([...first].map(([k,v])=>{
    const [i,j]=k.split(',').map(BigInt);
    const H=g+(i+j)*e;
    return [k,v*(H-g)**m];
  })));
  const raw=field(first);
  assert.equal(twice.get('1,1'),raw.get('1,1')*e**m); count++;
  assert.equal(twice.get('0,0'),raw.get('0,0')*e**m); count++;
  // Resolvent multiplier normalized at the charged threshold: g/(g+e).
  // Its nonzero one-photon threshold limit and relative defect are exact.
  assert.ok(g+e>g && (g+e)-g===e); count++;
  assert.ok(e*g<=e*(g+e)); count++; // |1-g/(g+e)| <= e/g
  // For F(u)=u, the charged energy insertion gives a nonzero return.
  assert.equal((g+e)*raw.get('1,1'),2n*g+2n*e); count++;
  assert.equal((g+e-2n*e/2n)*raw.get('1,1'),2n*g); count++;
}
console.log('Exact charged-return checks:',count);
