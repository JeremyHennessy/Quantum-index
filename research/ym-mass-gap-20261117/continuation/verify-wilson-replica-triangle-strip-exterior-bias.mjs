import assert from 'node:assert/strict';
let exact=0,numeric=0;
const eq=(x,y)=>{assert.equal(x,y);exact++};
const ok=x=>{assert.ok(x);exact++};
const id=(x,d)=>x.join(':')+'/'+d;
const push=(x,k,L)=>x.map((v,j)=>(v+(j===k?1:0))%L[j]);
const face=(x,i,j,L)=>[id(x,i),id(push(x,i,L),j),id(push(x,j,L),i),id(x,j)];
for(let m=1;m<=25;m++){
 const L=[5,m+5,5,5], A=new Set;
 for(let j=1;j<=m+1;j++) A.add(id([1,j,0,0],0));
 for(let j=1;j<=m;j++) A.add(id([1,j,0,0],1));
 const B=Object.keys({}); const privateR=new Set;
 for(const j of [1,m+1])for(const d of [2,3]) {
   const x=[1,j,0,0],f=face(x,0,d,L),z=id(push(x,d,L),0);
   privateR.add(z);B.push(f.slice().sort().join('|'));
 }
 let central=0,paired=0;
 for(let i=0;i<L[0];i++)for(let j=0;j<L[1];j++)for(let z=0;z<L[2];z++)for(let w=0;w<L[3];w++)
 for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){
  const f=face([i,j,z,w],a,b,L), k=f.filter(q=>A.has(q)).length;
  if(k>1){eq(k,3);ok(a===0&&b===1&&i===1&&j>=1&&j<=m&&z===0&&w===0);central++}
  if(k&&f.some(q=>privateR.has(q))){eq(k,1);ok(B.includes(f.slice().sort().join('|')));paired++;}
 }
 eq(central,m);eq(paired,4);
}
for(let W=2n;W<=22n;W++)for(let V=1n;V<W;V++){
 const weight=(u,v,t)=>Math.abs(u-v+t)===3?V:W;
 let same=0n,opp=0n;for(const t of [-1,1]){same+=weight(1,1,t);opp+=weight(1,-1,t);}
 eq(same,2n*W);eq(opp,W+V);ok(3n*(same-opp)<=same+opp);
 let oldS=1n,oldO=0n;
 for(let m=1n;m<=22n;m++){
  [oldS,oldO]=[oldS*same+oldO*opp,oldS*opp+oldO*same];
  eq(oldS-oldO,(same-opp)**m);eq(oldS+oldO,(same+opp)**m);
 }
}
for(const beta of [10,100,10000,1e7])for(const D of [.2,.5,.8])for(const U of [-.7,.3]){
 const s=Math.sqrt(beta), a=.6/s,u=U/s,d=D/s;
 for(const q of [-1,1]){
  const L=2*beta*Math.cos(a)*(Math.cos(u+d*q)+Math.cos(u-d*q)-2);
  const T=4*beta*Math.cos(a)*(Math.cos(u)*Math.cos(d)-1);
  assert.ok(Math.abs(L-T)<1e-8);
 }
 const H=q=>-beta*Math.sin(a)*Math.sin(u+d*q);
 assert.ok(Math.abs((H(1)+H(-1))/2+beta*Math.sin(a)*Math.sin(u)*Math.cos(d))<1e-13);
 if(beta===1e7)assert.ok(Math.abs((H(1)+H(-1))/2+.6*U)<1e-7);
 numeric++;
}
console.log(exact+' exact geometry/transfer checks; '+numeric+' numerical source probes');
