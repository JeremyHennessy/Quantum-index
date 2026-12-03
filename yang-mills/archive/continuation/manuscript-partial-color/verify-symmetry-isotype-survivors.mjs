import assert from 'node:assert/strict';
const V=[0,1,2,3,4,5];
const perms=a=>a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(r=>[x,...r]));
const choose=(a,k)=>k===0?[[]]:a.flatMap((x,i)=>choose(a.slice(i+1),k-1).map(r=>[x,...r]));
const sorted=a=>a.slice().sort((x,y)=>x-y).join(',');
const complement=a=>V.filter(i=>!a.includes(i));
const pairing=a=>a.length===0?[[]]:a.slice(1).flatMap(x=>pairing(a.filter(v=>v!==a[0]&&v!==x)).map(y=>[[a[0],x],...y]));
const allMatches=pairing(V),pairs=choose(V,2),triples=choose(V,3).filter(x=>x.includes(0));
const S6=perms(V),CUBE=perms([0,1,2]).flatMap(p=>Array.from({length:8},(_,m)=>V.map(i=>{
  const a=Math.floor(i/2),s=i%2;return 2*p[a]+(s^((m>>a)&1));
})));
const cycles=(s,p)=>{const seen=new Set(),out=[];for(const a of s)if(!seen.has(a)){
  let d=0,b=a;do{seen.add(b);d++;b=p[b];}while(b!==a);out.push(d);
}return out;};
const store=new Map();
function gen(n,cy){
  const key=n+'|'+sorted(cy);
  if(!store.has(key)){
    let a=new Map([[0,1n]]);
    for(const c of cy){const b=new Map();for(const [i,v] of a)for(let j=-n;j<=n;j+=2){
      const k=i+c*j;b.set(k,(b.get(k)||0n)+v);
    } a=b;}
    store.set(key,a);
  }
  return store.get(key);
}
function spin(n,k,c){
  const a=gen(n,c);return (a.get(k)||0n)-(a.get(k+2)||0n);
}
function traces(n,K,p){
  const q=Math.floor(K/2),cy=cycles(V,p);
  let S2=0n,S3=0n,H=0n;
  for(const e of pairs)if(sorted(e.map(i=>p[i]))===sorted(e)){
    const cf=cycles(e,p),ce=cycles(complement(e),p);
    for(let j=0;j<=2*q;j+=2)S2+=spin(n,j,cf)*spin(n,j,ce);
  }
  for(const e of triples){
    const f=complement(e),img=sorted(e.map(i=>p[i]));
    if(img===sorted(e)){
      const cf=cycles(e,p),ce=cycles(f,p);
      for(let j=(n%2);j<=K;j+=2)S3+=spin(n,j,cf)*spin(n,j,ce);
    }else if(img===sorted(f)){
      const ce=cycles(e,p.map(i=>p[i]));
      for(let j=(n%2);j<=K;j+=2)S3+=BigInt(j%2?-1:1)*spin(n,j,ce);
    }
  }
  for(const e of allMatches){
    const f=e.map(a=>a.map(i=>p[i]));
    if(f.map(sorted).sort().join('|')!==e.map(sorted).sort().join('|'))continue;
    const fixed=e.filter((a,i)=>sorted(a)===sorted(f[i])).length;
    const s=((n-q)%2)?f.reduce((v,[a,b])=>v*(a<b?1:-1),1):1;
    H+=BigInt(s*(fixed-1))*spin(q,0,cy);
  }
  return [spin(n,0,cy),S2,S3,H];
}
const inv=(n,K,G)=>{
  const z=G.reduce((v,p)=>((t)=>v.map((x,i)=>x+t[i]))(traces(n,K,p)),[0n,0n,0n,0n]);
  return z.map(x=>{assert.equal(x%BigInt(G.length),0n);return x/BigInt(G.length);});
};
assert.equal(CUBE.length,48);assert.equal(new Set(CUBE.map(x=>x.join(','))).size,48);
let checks=2;
for(const n of [2,4,8,16,24,32,48,64,96]){
  const K=Math.floor(n/4),q=BigInt(Math.floor(K/2)),z=BigInt(n+1);
  const [D,P,T,H]=traces(n,K,V),R2=(q+1n)**2n*z-q*(q+1n)*(q+2n)/2n;
  let R3=0n;for(let j=n%2;j<=K;j+=2)R3+=BigInt(j+1)**2n;
  assert.equal(D,(z**3n+z)/2n);assert.equal(P,15n*R2);
  assert.equal(T,10n*R3);assert.equal(H,15n*((q+1n)**3n+(q+1n)));
  for(const G of [CUBE,S6]){
    const [a,b,c,d]=inv(n,K,G);
    assert.ok(0n<=a&&0n<=b&&0n<=c&&0n<=d);
    if(G===CUBE)console.log([n,K,a.toString(),(a-b-c+d).toString()].join(' '));
    checks+=5;
  }
  checks+=4;
}
console.log(checks+' exact permutation-character and invariant-dimension checks');
