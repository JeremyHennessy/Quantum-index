// Exact integer fixture; no floating rank tests and no Wilson simulation.
const ck=(q)=>{if(!q)throw Error("fixture mismatch")};
const e=(j)=>Array.from({length:4},(_,i)=>i===j?1:0);
const plus=(x,y)=>x.map((v,i)=>v+y[i]);
const key=(x,j)=>x.join(",")+";"+j;
const points=[];
for(let a=-1;a<=2;a++)for(let b=-1;b<=2;b++)
for(let c=-1;c<=2;c++)for(let d=-1;d<=2;d++)points.push([a,b,c,d]);
const faces=[];
for(const x of points)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)
  faces.push({x,i,j,edges:[[x,i,1],[plus(x,e(i)),j,1],[plus(x,e(j)),i,-1],[x,j,-1]]});
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n);
const det=(A)=>{
  if(!A.length)return 1n;
  return A[0].reduce((s,v,j)=>s+v*((j%2)?-1n:1n)*det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))),0n)
};
const detBareiss=(M)=>{
  const a=M.map(r=>r.slice());let g=1n,sign=1n;
  for(let k=0;k<a.length-1;k++){
    if(!a[k][k]){
      const i=a.findIndex((r,i)=>i>k&&r[k]);
      if(i<0)return 0n;[a[i],a[k]]=[a[k],a[i]];sign=-sign;
    }
    const p=a[k][k];
    for(let i=k+1;i<a.length;i++)for(let j=k+1;j<a.length;j++){
      const n=a[i][j]*p-a[i][k]*a[k][j];ck(n%g===0n);a[i][j]=n/g;
    }
    for(let i=k+1;i<a.length;i++)a[i][k]=0n;g=p;
  }
  return sign*a.at(-1).at(-1);
};
const zero=[0,0,0,0];
const mk=(...edges)=>edges.map(([x,i])=>[x,i]);
const shape0=mk([zero,0]);
const shape1=mk([zero,0],[e(1),0]); // opposite parallel edges of one actual face
const shape2=mk([zero,0],[e(0),1],[e(1),0]); // three edges of one face
const shape3=mk([zero,0],[e(0),1],[e(1),0],[zero,1]); // entire face
const shape4=mk([zero,0],[zero,1],[zero,2],[zero,3]);
const siteOrbit=mk(...[0,1,2,3].flatMap(i=>[[zero,i],[e(i).map(v=>-v),i]]));
const assemble=(shape)=>{
  const ix=new Map(shape.map(([x,j],i)=>[key(x,j),i]));
  let fs=[];let D=[];
  for(const f of faces){
    const r=shape.map(()=>0n);
    for(const [x,j,w] of f.edges){const i=ix.get(key(x,j));if(i!==undefined)r[i]=BigInt(w)}
    if(r.some(Boolean)){ fs.push(f); D.push(r) }
  }
  const H=shape.map((_,i)=>shape.map((_,j)=>D.reduce((s,r)=>s+r[i]*r[j],0n)));
  return {ix,fs,D,H};
};
const pc=assemble(siteOrbit);
const g=siteOrbit.map(([x])=>x.every(v=>v===0)?-1n:1n);
ck(pc.D.every(r=>dot(r,g)===0n));ck(detBareiss(pc.H)===0n);
let solutions=0, gaugeShifts=0, coherentFaces=0, coherentRetentions=0, budgets=0;
for(const [j,shape] of [shape0,shape1,shape2,shape3,shape4].entries()){
  const {ix,fs,D,H}=assemble(shape);
  const dh=det(H);ck(dh===detBareiss(H));ck(dh>0n);
  ck(H.every((r,i)=>r[i]===6n));
  if(j)ck(H.some((r,i)=>r.some((x,k)=>k!==i&&x!==0n)));
  const transpose=(y)=>shape.map((_,i)=>y.reduce((s,t,k)=>s+D[k][i]*t,0n));
  const csolve=(b)=>shape.map((_,i)=>det(H.map((r,k)=>r.map((x,l)=>i===l?b[k]:x))));
  const rest=(fn)=>fs.map(f=>f.edges.reduce((s,[x,d,w])=>s+(ix.has(key(x,d))?0n:BigInt(w)*fn(x,d)),0n));
  const proj=(u)=>{
    const b=transpose(u).map(x=>-x), z=csolve(b), v=u.map((x,i)=>x*dh+dot(D[i],z));
    ck(H.every((r,i)=>dot(r,z)===dh*b[i])); solutions++;
    ck(transpose(v).every(x=>x===0n)); solutions++;
    const y=D.map(r=>dot(r,z));
    ck(dh*dh*dot(u,u)===dot(v,v)+dot(y,y));budgets++;
    return v;
  };
  for(let t=0;t<160;t++)for(let c=0;c<3;c++){
    const f=(x,d)=>BigInt(((t+17)*(5+d*9)+x.reduce((s,v,i)=>s+(v+23)*(11+i*29+c)*(i+d+3),0)**2)%197-98);
    const phi=(x)=>BigInt(((52+t)*x.reduce((s,v,i)=>s+(10+i*19)*v*v+(dmy(i,c)+4)*v,17))%263-131);
    const dmy=(i,c)=>i*7+c*13;
    const u=rest(f);
    const v=proj(u);
    const v2=proj(rest((x,d)=>f(x,d)+phi(plus(x,e(d)))-phi(x)));
    ck(v.every((x,k)=>x===v2[k]));gaugeShifts++;
    const B=(i,j)=>i===j?0n:i<j?BigInt((t+(i+1)*13+(j+1)*19+c*43)%41-20):-B(j,i);
    const A=(x,d)=>x.reduce((s,v,i)=>s+BigInt(v)*B(i,d),0n);
    const r=fs.map(ff=>ff.edges.reduce((s,[x,d,w])=>s+BigInt(w)*A(x,d),0n));
    for(const [k,ff] of fs.entries()){ck(r[k]===2n*B(ff.i,ff.j));coherentFaces++}
    ck(transpose(r).every(x=>x===0n));
    ck(proj(rest(A)).every((x,k)=>x===dh*r[k]));coherentRetentions++;
  }
}
console.log(JSON.stringify({geometries:5,exactNullOrbit:1,solutions,gaugeShifts,coherentFaces,coherentRetentions,budgets}));
