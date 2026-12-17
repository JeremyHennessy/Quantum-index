// Exact solid harmonic algebra for the SU(2)=S^3 coordinate commutator.
let checks=0;
const ok=q=>{if(!q)throw Error("check "+checks);checks++};
const one=new Map([["0,0,0,0",1n]]);
const blank=()=>new Map();
const key=x=>x.join(",");
const tally=(p,k,v)=>{const a=(p.get(k)??0n)+v;if(a)p.set(k,a);else p.delete(k);return p};
const plus=(...pairs)=>{const z=blank();for(const [p,c] of pairs)for(const [k,v] of p)tally(z,k,v*c);return z};
function shift(p,i,l,der=false){
 const z=blank();
 for(const [k,v] of p){const a=k.split(",").map(Number);if(der&&a[i]===0)continue;const w=der?BigInt(a[i])*v:v;a[i]+=l;tally(z,key(a),w)}
 return z
}
const x=(p,i)=>shift(p,i,1);
const d=(p,i)=>shift(p,i,-1,true);
const r2=p=>plus(...[0,1,2,3].map(i=>[shift(p,i,2),1n]));
const lap=p=>plus(...[0,1,2,3].map(i=>[d(d(p,i),i),1n]));
const eq=(p,q)=>plus([p,1n],[q,-1n]).size===0;
const b=n=>BigInt(2*n+2);
const dn=(p,i)=>d(p,i);
const up=(p,i,n)=>plus([x(p,i),b(n)],[r2(d(p,i)),-1n]);
for(let L=0;L<4;L++)for(let M=L+1;M<4;M++){
 let re=one,im=blank();
 for(let n=0;n<=19;n++){
  for(const p of [re,im]){
   if(!p.size)continue;
   ok(lap(p).size===0);
   for(let i=0;i<4;i++){
    ok(lap(up(p,i,n)).size===0);
    ok(lap(dn(p,i)).size===0);
    for(let j=0;j<4;j++){
     ok(eq(up(up(p,i,n),j,n+1),up(up(p,j,n),i,n+1)));
     ok(eq(dn(dn(p,i),j),dn(dn(p,j),i)));
     if(!n)continue;
     const mixed=plus([dn(up(p,j,n),i),b(n-1)],[up(dn(p,i),j,n-1),-b(n+1)]);
     // Common denominator b(n-1)b(n)b(n+1).
     const explicit=plus([i===j?p:blank(),b(n-1)*b(n)],
       [x(dn(p,i),j),-2n*b(n-1)],[x(dn(p,j),i),-2n*b(n-1)],
       [r2(dn(dn(p,i),j)),4n]);
     ok(eq(mixed,explicit));
     const opp=plus([up(dn(p,j),i,n-1),b(n+1)],[dn(up(p,i,n),j),-b(n-1)]);
     ok(eq(mixed,plus([opp,-1n])));
    }
   }
  }
  [re,im]=[plus([x(re,L),1n],[x(im,M),-1n]),plus([x(im,L),1n],[x(re,M),1n])];
 }
}
console.log(checks+" exact polynomial checks");
