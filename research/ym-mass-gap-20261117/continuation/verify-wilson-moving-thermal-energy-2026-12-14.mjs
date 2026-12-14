// Independent finite controls: no numerical Yang–Mills eigenspectrum is inferred.
const eq=(p,m)=>{if(!p)throw Error(m)};
const close=(a,b,e=2e-12)=>Math.abs(a-b)<=e*Math.max(1,Math.abs(a),Math.abs(b));
const fact=n=>{let f=1n;for(let i=2n;i<=BigInt(n);i++)f*=i;return f};
function expLowerNumerator(x,n){return [...Array(n+1).keys()].reduce((s,k)=>s+BigInt(x)**BigInt(k)*fact(n)/fact(k),0n);}
eq(expLowerNumerator(9,8)>2000n*fact(8),"e^9 lower");
eq(expLowerNumerator(24,5)>36000n*fact(5),"e^24 lower");
eq(expLowerNumerator(21,1)*9n>32n*fact(1),"geometric tail ratio < 1/2");
eq(4n*36n*2n<400n-36n,"four incident roots bound < 1/2");

function inv(labels){
 let d=new Map([[0,1n]]);
 for(const j of labels){
  const next=new Map();
  for(const [k,v] of d)for(let l=Math.abs(k-j);l<=k+j;l+=2)next.set(l,v+(next.get(l)||0n));
  d=next;
 }
 return d.get(0)||0n;
}
let loopAssignments=0,nonzero=0;
for(let a=0;a<=6;a++)for(let b=0;b<=6;b++)for(let c=0;c<=6;c++)for(let d=0;d<=6;d++){
 const q=inv([a,b,0,0,0,0])*inv([b,c,0,0,0,0])*inv([c,d,0,0,0,0])*inv([d,a,0,0,0,0]);
 eq(q===((a===b&&b===c&&c===d)?1n:0n),"isolated Gauss loop multiplicity");
 loopAssignments++;nonzero+=Number(q);
}
let checkedVertices=0,checkedEdges=0;
for(const L of [6,8,10,12,16]){
 const ix=(x,y,z)=>(x%L)+L*(y%L+L*(z%L));
 const set=new Set(),e=new Set();
 for(let z=0;z<L;z++)for(let y=0;y<L;y+=2)for(let x=0;x<L;x+=2){
  const block=[ix(x,y,z),ix(x+1,y,z),ix(x+1,y+1,z),ix(x,y+1,z)];
  for(const p of block){eq(!set.has(p),"plaquette vertex collision");set.add(p);}
  for(let i=0;i<4;i++){const t=[block[i],block[(i+1)%4]].sort((a,b)=>a-b).join(":");eq(!e.has(t),"plaquette edge collision");e.add(t);}
 }
 eq(set.size===L**3&&e.size===L**3,"one disjoint loop per four vertices");
 checkedVertices+=set.size;checkedEdges+=e.size;
}

let hops=0,fockCases=0,kms=0,spectralCases=0;
for(const L of [4,6,8,10,20,50,100])for(const beta of [0.75,2,3.5])for(const t of [0,0.12,0.33]){
 const m=1.11, eps=n=>m-2*t*Math.cos(2*Math.PI*n/L), f=e=>1/(1+Math.exp(beta*e));
 const data=[...Array(L).keys()].map(p=>{const a=eps(p),b=eps((p+1)%L);return {w:b-a, val:(a+b)**2/4/L*f(a)*(1-f(b))};});
 const pos=data.filter(x=>x.w>1e-14),zero=data.filter(x=>Math.abs(x.w)<=1e-14),neg=data.filter(x=>x.w< -1e-14);
 eq(t>0?pos.length===L/2&&neg.length===L/2&&!zero.length:zero.length===L,"strict versus elastic control");
 eq(data.every(x=>Math.abs(x.w)<=4*t*Math.sin(Math.PI/L)+1e-14),"Ward band");
 if(t>0){
  const lower=(m-2*t)**2*f(m+2*t)*(1-f(m-2*t))/2;
  eq(pos.reduce((z,x)=>z+x.val,0)>=lower-1e-14&&lower>0,"positive thermal lower");
  for(let p=0;p<L;p++){
   const rev=(L-1-p)%L;
   eq(close(data[rev].w,-data[p].w)&&close(data[rev].val,data[p].val*Math.exp(-beta*data[p].w)),"reflection plus KMS");
   kms++;
  }
 } 
 if(L<=8){
  const ns=1<<L;const s=[];
  for(let n=0;n<ns;n++){let E=0;for(let p=0;p<L;p++)if(n>>p&1)E+=eps(p);s.push(Math.exp(-beta*E));}
  const z=s.reduce((a,b)=>a+b,0);
  for(let p=0;p<L;p++){
   const next=(p+1)%L;let prob=0;
   for(let n=0;n<ns;n++)if((n>>p&1)&&!(n>>next&1))prob+=s[n]/z;
   const v=prob*(eps(p)+eps(next))**2/4/L;
   eq(close(v,data[p].val),"many-body trace versus factored Fock weight");
   fockCases++;
  }
 }
 hops+=data.length;spectralCases++;
}

let triangleCases=0;
for(const s of [1,2,10,101])for(const lambda of [0.001,0.03,0.1])for(const radius of [0.005,0.03,0.12])for(const beta of [0.25,2,5,8]){
 const rows=Array.from({length:28},(_,i)=>({w:(i-14)/(33+s),q:Math.sin((i+1)*s),v:Math.cos((i+2)*s)}));
 const norm=(x)=>Math.sqrt(x.reduce((r,y)=>r+y*y,0));
 const low=rows.filter(x=>Math.abs(x.w)<=radius),tail=rows.filter(x=>Math.abs(x.w)>radius);
 const nS=norm(tail.map(x=>x.q+lambda*x.v)),nV=norm(rows.map(x=>x.v));
 const nL=norm(rows.map(x=>x.w*x.q));
 eq(nS<=lambda*nV+nL/radius+1e-12,"source weighted complement");
 eq(norm(low.map(x=>x.q+lambda*x.v))+1e-12>=norm(rows.map(x=>x.q))-lambda*nV-nL/radius,"source near zero");
 const mixed=rows.reduce((z,x)=>z+x.q*(x.q+lambda*x.v),0);
 eq(Math.abs(mixed)<=norm(rows.map(x=>x.q))*norm(low.map(x=>x.q+lambda*x.v))+nL/radius*norm(rows.map(x=>x.q+lambda*x.v))+1e-12,"independent heat overlap split");
 const mid=low.reduce((z,x)=>z+Math.exp(-beta*x.w/2)*(x.q+lambda*x.v)**2,0);
 eq(mid+1e-12>=Math.exp(-beta*radius/2)*norm(low.map(x=>x.q+lambda*x.v))**2,"midpoint taper");
 triangleCases++;
}
console.log(JSON.stringify({loopAssignments,nonzero,checkedVertices,checkedEdges,spectralCases,hops,fockCases,kms,triangleCases}));
