import assert from 'node:assert/strict';
let graphs=0,repeats=0,forests=0;
for(const [nx,ny] of [[2,2],[2,3],[3,3],[3,4]]){
 const id=(x,y)=>x+nx*y,base=[],colors=Array.from({length:4},()=>new Set());
 for(let x=0;x<nx;x++)for(let y=0;y<ny;y++){
  if(x+1<nx)base.push([id(x,y),id(x+1,y),x%2]);
  if(y+1<ny)base.push([id(x,y),id(x,y+1),2+y%2]);
 }
 for(const [u,v,c] of base){assert(!colors[c].has(u)&&!colors[c].has(v));colors[c].add(u);colors[c].add(v);}
 for(let i=0;i<18;i++){
  const mark=base.map(([u,v],j)=>[u,v,(j*13+i*7)%17/20,(j*9+i*3)%11/20]);
  const norm=mark.reduce((s,[,,x,y])=>s+(x+y)**2,0);
  for(const z of [.02,.17,.39]){
   let value=0;
   for(let sign=0;sign<(1<<(nx*ny));sign++){
    let eta=0,repeated=0;
    for(const [u,v,x,y] of mark){
     const s=(((sign>>u)^(sign>>v))&1)?-1:1;
     eta+=(x+y)*s; repeated+=x*s+y*s;
    }
    assert(Math.abs(eta-repeated)<1e-12);repeats++;
    value+=Math.exp(z*eta)/(1<<(nx*ny));
   }
   assert(value>=1-1e-12&&value<=Math.exp(2*z*z*norm)+1e-11);graphs++;
  }
 }
}
for(let n=2;n<14;n++){
 const a=Array.from({length:n-1},(_,k)=>(k%6+1)/10),z=.4;
 let B=0;
 for(let w=0;w<1<<n;w++){
  const T=a.reduce((s,x,i)=>s+x*((((w>>i)^(w>>(i+1)))&1)?-1:1),0);
  B+=Math.exp(z*T)/(1<<n);
 }
 const C=a.reduce((s,x)=>s*Math.cosh(z*x),1);
 assert(Math.abs(B-C)<1e-11);forests++;
}
console.log({boundedDegreeGraphs:graphs,repeatedMaskChecks:repeats,forestExactChecks:forests});
