// Run: node continuation/verify-wilson-replica-parity-bridge.mjs
const ok=(yes)=>{if(!yes)throw Error("exact assertion failed")};
const par=(x)=>{let p=0;while(x){p^=1;x&=x-1}return p};
const ch=(r,s)=>par(r&s)?-1n:1n;
let seed=18331;
const rnd=(n)=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>9)%n;
let pairs=0,walsh=0,witnesses=0;
for(let i=0;i<128;i++){
  const n=4+rnd(3), m=4+rnd(5), N=1<<n,R=1<<m;
  const terms=Array.from({length:m},()=>{let s=0;while(!s||par(s))s=rnd(N);return [s,rnd(2),2n+BigInt(rnd(8))]});
  const direct=Array(N).fill(0n),graph=Array(N).fill(0n);
  for(let s=0;s<N;s++){
    let w=1n;for(const [r,b,q] of terms)if(par(r&s)===b)w*=q;
    for(let t=0;t<N;t++)direct[t]+=w*ch(t,s);
  }
  for(let a=0;a<R;a++){
    // Row-span with phase, constructed by all subsets of open constraints.
    const map=new Map([[0,0]]);let consistent=true,k=0,w=1n;
    terms.forEach(([r,b,q],j)=>{if(!(a&(1<<j)))return;k++;w*=q-1n;
      for(const [rr,bb] of [...map]){
        const z=rr^r,bz=bb^b;
        if(map.has(z)&&map.get(z)!==bz)consistent=false;
        else map.set(z,bz);
      }
    });
    // Independently enumerate affine solutions and verify exact characters.
    const sol=Array.from({length:N},(_,s)=>s).filter(s=>terms.every(([r,b],j)=>!(a&(1<<j))||par(r&s)===b));
    ok(consistent===Boolean(sol.length));
    if(!consistent)continue;
    ok(sol.length*map.size===N);
    for(let t=0;t<N;t++){
      const v=map.has(t)?BigInt(sol.length)*(map.get(t)?-1n:1n):0n;
      ok(sol.reduce((acc,s)=>acc+ch(t,s),0n)===v);graph[t]+=w*v;walsh++;
    }
  }
  for(let t=0;t<N;t++){ok(graph[t]===direct[t]);pairs++}
}
// Explicit repeated four-link factors connect end vertices but cannot
// span an endpoint-only even character: each private spectator identifies its row.
for(let length=1;length<=18;length++){
 const ends=(1<<0)^(1<<length);const E=BigInt(ends);
 const rows=Array.from({length},(_,j)=>(1n<<BigInt(j))^(1n<<BigInt(j+1))^(1n<<BigInt(length+1+2*j))^(1n<<BigInt(length+2+2*j)));
 for(let f=0;f<(1<<length);f++){let r=0n;for(let j=0;j<length;j++)if(f&(1<<j))r^=rows[j];ok(r!==E);witnesses++}
}
// Commuting quaternion subfamily: scaled exact SU(2) matrices q=(a,b)/5.
const I=[5n,0n], M=[-5n,0n], Q=[3n,4n];
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
const inv=([a,b])=>[a,-b];
const tr=(u,v)=>mul(u,inv(v))[0];
const pick=(s,a,b)=>s===1?a:b;
let wilson=0;
for(const s of [-1,1])for(const t of [-1,1]){
 const x=pick(s,Q,M),y=pick(t,I,M),xx=pick(-s,Q,M),yy=pick(-t,I,M);
 ok(tr(x,y)-tr(xx,yy)===-10n*BigInt(t));
 ok(tr(x,y)+tr(xx,yy)===40n*BigInt(s*t));
 // Gauge-align the second pure-gauge replica: perturb remains in first only.
 ok(tr(pick(s,Q,I),I)+tr(pick(-s,Q,I),I)===40n);
 wilson+=3;
}
// Exact Markov-tree path calculation, arbitrary positive q=e^(2J).
for(let L=1;L<=13;L++){
 const q=Array.from({length:L},()=>2n+BigInt(rnd(20)));let n=0n,z=0n;
 for(let s=0;s<(1<<(L+1));s++){
   let w=1n;for(let j=0;j<L;j++)if(((s>>j)&1)===((s>>(j+1))&1))w*=q[j];
   z+=w;n+=w*ch((1<<L)|1,s);
 }
 ok(n*q.reduce((r,x)=>r*(x+1n),1n)===z*q.reduce((r,x)=>r*(x-1n),1n));
}

// Direct full-torus Wilson calculation, not a substituted Ising evaluator.
const dims=[4,6,2,2],Vol=dims.reduce((a,b)=>a*b,1);
const coord=(i)=>dims.map(d=>{const x=i%d;i=(i-x)/d;return x});
const index=x=>x.reduceRight((r,v,k)=>r*dims[k]+v,0);
const step=(i,j)=>{const x=coord(i);x[j]=(x[j]+1)%dims[j];return index(x)};
const defects=new Set([index([0,0,0,0]),index([0,3,0,0])]);
ok([...defects].every(v=>index(coord(v))===v));
let periodicChecks=0;
for(let t=0;t<48;t++){
 const sig=Array.from({length:Vol},()=>rnd(2)?1:-1);
 for(let x=0;x<Vol;x++){
  const u=(i,j,σ,ali)=>j?I:pick(σ*sig[i],defects.has(i)?Q:I,ali?I:M);
  const face=(i,j,σ,ali)=>{
    const links=[u(x,i,σ,ali),u(step(x,i),j,σ,ali),inv(u(step(x,j),i,σ,ali)),inv(u(x,j,σ,ali))];
    return links.reduce(mul)[0]; // normalized trace denominator 5^4
  };
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    const y=step(x,j);
    const d=i===0?Number(defects.has(x))+Number(defects.has(y)):0;
    ok(d<=1);
    const m=face(i,j,1,false)+face(i,j,-1,false);
    ok(m===(i===0?BigInt(sig[x]*sig[y])*(d?1000n:1250n):1250n));
    ok(face(i,j,1,true)+face(i,j,-1,true)===(d?1000n:1250n));
    periodicChecks+=3;
  }
 }
}

console.log(JSON.stringify({graphs:128,partitionCharacterChecks:pairs,affineCharacterChecks:walsh,connectedButUnspannedChecks:witnesses,exactWilsonLinkChecks:wilson,independentPathChecks:13,fullPeriodicPlaquetteChecks:periodicChecks}));
