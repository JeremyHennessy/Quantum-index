// Self-contained arithmetic and concrete noncommutative word checks. Run with node.
function verify(){
 const assert=(b,s)=>{if(!b)throw Error(s)};
 const dot=(a,b)=>a.reduce((t,x,i)=>t+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 const add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,t)=>a.map(x=>t*x),one=[1,0,0,0],iv=q=>[q[0],...q.slice(1).map(x=>-x)];
 const mul=(a,b)=>{const v=a.slice(1),w=b.slice(1);return [a[0]*b[0]-dot(v,w),...add(add(scale(v,b[0]),scale(w,a[0])),cross(v,w))]};
 const comm=(a,b)=>mul(mul(mul(a,b),iv(a)),iv(b)),h=a=>1-a[0],conj=(a,b)=>mul(mul(a,b),iv(a)),prod=x=>x.reduce(mul,one);
 let rng=8197;const random=()=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)/4294967296);
 const q8=[[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
 const qNear=()=>{const v=Array.from({length:3},()=>.12*(random()-.5));return [Math.sqrt(1-dot(v,v)),...v]};
 let planes=0,faces=0,paste=0,commutators=0,tubes=0,ratio=0;
 for(const H of [3,4,5])for(const W of [3,5,7])for(const group of ['q8','near'])for(let trial=0;trial<28;trial++){
  const R=()=>group==='q8'?q8[(random()*8)|0]:qNear();
  const U=Array.from({length:H*W},R),V=Array.from({length:H*W},R);
  const e=(x,y)=>U[(x%W)+W*(y%H)],f=(x,y)=>V[(x%W)+W*(y%H)];
  const G=prod(Array.from({length:W},(_,x)=>e(x,0))),J=prod(Array.from({length:H},(_,y)=>f(0,y)));
  let product=one,cost=0;
  for(let y=0;y<H;y++){
   let row=one, prefix=one;
   for(let x=0;x<W;x++){
    const P=mul(mul(mul(e(x,y),f(x+1,y)),iv(e(x,y+1))),iv(f(x,y)));
    row=mul(conj(prefix,P),row); prefix=mul(prefix,e(x,y));cost+=h(P);faces++;
   }
   product=mul(product,conj(prod(Array.from({length:y},(_,j)=>f(0,j))),row));
  }
  const wind=comm(G,J),delta=wind.map((x,i)=>x-product[i]);
  assert(group==='q8'?delta.every(x=>x===0):Math.hypot(...delta)<1e-12,'literal periodic Stokes word');
  assert(h(wind)<=H*W*cost+1e-11,'original face bound');planes++;
 }
 for(const lengths of [[3,3,3,3],[3,4,5,6],[4,5,5,8]]){
  let V=lengths.reduce((a,b)=>a*b,1);
  for(let trial=0;trial<18;trial++){
   const g=Array.from({length:4},()=>q8[(random()*8)|0]);let actual=0,expected=0;
   const id=(i,x)=>x[i]===lengths[i]-1?g[i]:one;
   for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    expected+=V/(lengths[i]*lengths[j])*h(comm(g[i],g[j]));
    for(let m=0;m<V;m++){let k=m,z=[];for(let d=0;d<4;d++){z[d]=k%lengths[d];k=(k-z[d])/lengths[d];}
     const zp=(a)=>z.map((x,d)=>d===a?(x+1)%lengths[d]:x);
     actual+=h(mul(mul(mul(id(i,z),id(j,zp(i))),iv(id(i,zp(j)))),iv(id(j,z))));
    }
   }
   assert(actual===expected,'actual pasted reference face count');paste++;
  }
 }
 for(let m=0;m<1024;m++){const a=qNear(),b=qNear(),x=cross(a.slice(1),b.slice(1));
  assert(Math.abs(h(comm(a,b))-2*dot(x,x))<5e-15,'quaternion commutator chord');commutators++;}
 const phi=x=>Math.log(2+x)/(1+x)**3;
 for(const lam of [32,1e3,1e5,1e8,1e12,1e15]){
  const start=lam**(-1/4);for(let i=0;i<512;i++){
   const r=start+(Math.max(start,.46)-start)*random();
   const v=[[r,0,0]];
   for(let j=1;j<=3;j++){
    const t=r*(.25+.25*random()), e=.1/(Math.sqrt(lam)*r), angle=2*Math.PI*random(), d=e*Math.sqrt(random());
    v.push([t,d*Math.cos(angle),d*Math.sin(angle)]);
   }
   const q=v.flatMap((x,i)=>v.slice(i+1).map(y=>dot(cross(x,y),cross(x,y)))).reduce((a,b)=>a+b,0);
   assert(lam*2*q<2&&v.slice(1).every(x=>dot(x,x)<r*r),'lower tube has bounded total commutator price');tubes++;
  }
  for(const L of [3,9,27,65,117])for(const A of [1,5,L,L*L]) {
   const lo=lam/(4*A),hi=2*lam*L**4;
   assert(phi(lo)/phi(hi)<=(8*A*L**4)**3*(1+1e-12),'matching pressure charge');ratio++;
  }
 }
 return {planes,faces,paste,commutators,tubes,ratio};
}
console.log(JSON.stringify(verify()));
