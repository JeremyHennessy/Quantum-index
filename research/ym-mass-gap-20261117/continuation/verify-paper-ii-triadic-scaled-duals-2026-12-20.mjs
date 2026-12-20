// Verify sparse mod-81 duals directly on the literal four-label invariant basis.
// The distinguished monomial binomial exponents are encoded in base ten.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const file=process.argv[2]||new URL('../manuscript-partial-color/PAPER-II-TRIADIC-SCALED-DUALS-2026-12-20.json',import.meta.url);
const records=JSON.parse(fs.readFileSync(file,'utf8'));
const labels=[0,1,2,3,4,5];
const pairings=(v)=>v.length?v.slice(1).flatMap(j=>pairings(v.slice(1).filter(i=>i!==j)).map(p=>[[v[0],j],...p])):[[]];
const match=pairings(labels);
const sign=p=>{const a=p.flat();let c=1n;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(a[i]>a[j])c=-c;return c};
const residue=(n,q)=>(n%q+q)%q;
let checks=0;
for(const {m,cert} of records){
 const q=m/9;assert(Number.isInteger(q));
 const mod=BigInt(cert.modulus);
 const C=Array.from({length:m+1},(_,d)=>{const u=[1n];for(let i=1;i<=d;i++)u.push(u[i-1]*BigInt(d-i+1)/BigInt(i));return u.map((x,i)=>(d-i)%2?-x:x);});
 const c=(d,x)=>x<0||x>d?0n:C[d][x];
 const decode=n=>{const t=new Array(6);for(let i=5;i>=0;i--){t[i]=n%10;n=Math.floor(n/10);}return t;};
 const ex=Array.from({length:10},(_,i)=>i%2?m-(i>>1)*q:(i>>1)*q);
 const lift=cert.witness.map(([id,a])=>[decode(id).map(d=>ex[d]),BigInt(a)]);
 assert.equal(lift.length,cert.support);
 assert.equal(new Set(cert.witness.map(([id])=>id)).size,cert.support);
 for(const [w,a] of lift){assert(w.every(e=>Number.isInteger(e)&&e>=0&&e<=m));assert.equal(w.reduce((u,v)=>u+v,0),3*m);assert(a>0n&&a<mod);checks+=3;}
 let target=0n;
 for(const [e,a] of lift){
   let pf=0n;
   for(const p of match){
     let v=sign(p);
     for(const [i,j] of p){if(e[i]+e[j]!==m){v=0n;break;}v*=c(m,e[i]);}
     pf+=v;
   }
   assert.equal(pf%27n,0n);
   target+=a*(pf/9n);checks++;
 }
 assert.equal(residue(target,mod),BigInt(cert.value));assert.notEqual(residue(target,mod),0n);checks+=2;
 for(const i of labels)for(const j of labels.slice(i+1)){
  const other=labels.filter(k=>k!==i&&k!==j);
  const weight=new Map();
  for(const [e,a] of lift)if(e[i]+e[j]===m){
   const v=other.map(t=>e[t]).join(',');
   weight.set(v,residue((weight.get(v)||0n)+a*c(m,e[i]),mod));
  }
  const terms=Array.from(weight).filter(([_,a])=>a!==0n).map(([v,a])=>[v.split(',').map(Number),a]);
  for(let j=0;j<=m;j++){
    const u=m-j;let v=0n;
    for(const [[e0,e1,e2,e3],a] of terms){
      let x=0n;
      for(let s=0;s<=j;s++){
        const p=e0-s, t=e1-u+p, r=e2-j+s;
        if(e3===u-r+j-t)x+=c(u,p)*c(u,r)*c(j,s)*c(j,t);
      }
      v+=a*x;
    }
    assert.equal(residue(v,mod),0n,`literal cut residue at m=${m}, j=${j}, cut ${other}`);checks++;
  }
 }
 console.log(JSON.stringify({m,mod:cert.modulus,dualSupport:cert.support,tripleValue:cert.value,literalColumns:15*(m+1)}));
}
console.log(JSON.stringify({checks}));
