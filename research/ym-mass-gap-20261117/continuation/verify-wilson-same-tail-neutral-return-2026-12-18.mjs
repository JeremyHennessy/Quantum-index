import assert from 'node:assert/strict';
// Formal integer variables at each incident plaquette-link port:
// L_e w_p = -a[3(1-w_p)+2 c_ep]. No floating point or estimator.
let count=0;
for(let a=1n;a<=9n;a++)for(let k=1n;k<=11n;k++)for(let seed=0n;seed<101n;seed++){
 const t=[0n,1n,2n,3n,4n,5n].map((_,i)=>(seed*BigInt(7+i)+BigInt(i*i))%31n-15n);
 const p=[[0,1,2,3],[1,2,4,5],[0,3,4,5]];
 let face4=0n,C=0n,L4=0n,R4=0n,local=0n,Q=0n,edgeSq=0n;
 for(let j=0;j<p.length;j++){
  const w=(seed+BigInt(j*7))%17n-8n;
  const tp=p[j].reduce((s,e)=>s+t[e],0n);face4+=tp*w;
  for(const e of p[j]){
   const q=((seed+BigInt((e+3)*(j+3)))%23n)-11n, le=-a*(3n*(1n-w)+2n*q);
   C+=t[e]*q; L4+=tp*le; R4+=(4n*t[e]-tp)*le; local+=t[e]*le;
   Q+=(4n*t[e]-tp)**2n;
  }
  for(const e of p[j])for(const f of p[j])edgeSq+=(t[e]-t[f])**2n;
 }
 const const4=3n*p.flatMap(face=>face.map(e=>4n*t[e])).reduce((x,y)=>x+y,0n);
 assert.equal(4n*local,L4+R4);count++;
 assert.equal(8n*a*C,3n*a*4n*face4 - const4*a - L4 - R4);count++;
 assert.equal(Q,2n*edgeSq);count++;
 assert.equal(2n*k*8n*a*C,2n*k*(12n*a*face4 -const4*a-L4-R4));count++;
}
console.log('Exact incident-face checks:',count);
