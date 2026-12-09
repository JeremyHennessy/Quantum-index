// node continuation/verify-tree-gauge-wilson-thermal-bridge.mjs
const ok=(x)=>{if(!x)throw new Error("exact assertion failed")};
let torusPlaquettes=0,thermalBounds=0,dualCuts=0,dualCycles=0,thresholds=0;
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c],conj=([a,b])=>[a,-b];
let seed=3921;const randomBit=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>18)&1;
for(const L of [4,5,7])for(const m0 of [2,4,9,48]){
 const m=BigInt(m0), w=m*m+1n, q=[m*m-1n,2n*m], I=[w,0n], w4=w**4n;
 const N=L**4,xs=i=>Array.from({length:4},(_,j)=>Math.floor(i/L**j)%L);
 const at=(r)=>r.reduce((acc,x,i)=>acc+x*L**i,0);
 const step=(i,j)=>{const x=xs(i);x[j]=(x[j]+1)%L;return at(x)};
 const active=i=>{const [x1, , ,x4]=xs(i);return x1===0&&x4===0};
 for(let run=0;run<3;run++){
  const spins=Array.from({length:N},()=>randomBit()?1:-1);
  const link=(i,j,s)=>j===0&&active(i)&&s*spins[i]===1?q:I;
  for(let i=0;i<N;i++)for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){
   const p=s=>[link(i,a,s),link(step(i,a),b,s),conj(link(step(i,b),a,s)),conj(link(i,b,s))].reduce(mul)[0];
   const y=step(i,b),both=a===0&&active(i)&&active(y),one=a===0&&(active(i)!==active(y));
   const plus=p(1),minus=p(-1),drop=w4-q[0]*w**3n;
   ok(plus+minus===(2n*w4)-(both&&spins[i]!==spins[y]?2n*drop:one?drop:0n));
   if(a===0&&active(i)&&!active(y)&&b===3){ok(plus-minus===-drop*BigInt(spins[i]));}
   if(a===0&&xs(i)[3]===2){ok(link(i,a,1)===I&&link(i,a,-1)===I);}
   ok(w4-plus<=drop&&w4-minus<=drop);torusPlaquettes++;
  }
 }
 ok(4n*m*m*(w-q[0])<=8n*w);thermalBounds++;
 ok(4n*m*m*(w-q[0])>=4n*w);thresholds++;
}
// Every subset of a 4×4 primal torus: extract actual dual cut cycles and
// verify the parity across a fixed separating primal path.
const L=4,N=L*L,idx=(x,y)=>((x+L)%L)+L*((y+L)%L);
const E=[];for(let y=0;y<L;y++)for(let x=0;x<L;x++){
 E.push([idx(x,y),idx(x+1,y),idx(x,y-1),idx(x,y),y===0&&x<2]);
 E.push([idx(x,y),idx(x,y+1),idx(x-1,y),idx(x,y),false]);
}
for(let mask=1;mask<(1<<N)-1;mask++){
 const f=v=>(mask>>v)&1;
 const remain=new Set(E.flatMap(([a,b],i)=>f(a)!==f(b)?[i]:[]));
 const degree=Array(N).fill(0);
 for(const i of remain){degree[E[i][2]]++;degree[E[i][3]]++}ok(degree.every(n=>n%2===0));
 let inter=0;
 while(remain.size){
   let cur=E[remain.values().next().value][2];const seen=new Map(),route=[],used=new Set();
   while(!seen.has(cur)){
     seen.set(cur,route.length);
     const k=[...remain].find(i=>!used.has(i)&&(E[i][2]===cur||E[i][3]===cur));
     ok(k!==undefined);route.push(k);used.add(k);cur=E[k][2]===cur?E[k][3]:E[k][2];
   }
   const cycle=route.slice(seen.get(cur));ok(cycle.length>=4);
   for(const i of cycle){ok(remain.delete(i));inter^=Number(E[i][4]);}
   dualCycles++;
 }
 ok(inter===(f(0)^f(2)));dualCuts++;
}
// Independent conservative finite tail size at q=1/100.
// S1 <= (8/3) sum_(k>=4) (k+1)(3/100)^k; use the exact geometric identity.
const r=3n,sden=100n,geo4=sden-r;
const num1=8n*r**4n*(5n*(sden-r)+r),den1=3n*sden**3n*geo4**2n;
const num2=4n*4n**2n*r**4n,den2=3n*sden**3n*geo4;
ok(100n*(num1*den2+num2*den1)<den1*den2);
for(let l=4n;l<=500n;l++)ok((l+1n)**2n*r<l*l*sden);
console.log(JSON.stringify({exactFourDimensionalPlaquetteChecks:torusPlaquettes,thermalControls:thermalBounds,positiveCouplingControls:thresholds,dualCuts,dualCycles,geometricBoundsChecked:498}));
