import assert from 'node:assert/strict';
let checks=0;const ck=v=>{assert.ok(v);checks++;};
const L=4,p=[0,1,2,3],links=new Map(),faces=[];
const id=(a,d)=>a.join(',')+';'+d;
for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let k=0;k<L;k++)for(let l=0;l<L;l++){
 const a=[i,j,k,l];
 for(const u of p)for(const v of p.filter(v=>v>u)){
   const b=a.slice(),c=a.slice();b[u]=(b[u]+1)%L;c[v]=(c[v]+1)%L;
   const es=[id(a,u),id(b,v),id(c,u),id(a,v)],m=faces.length;
   faces.push(es);
   for(const e of es){if(!links.has(e))links.set(e,[]);links.get(e).push(m);}
 }
}
const owners=new Map();
for(const [i,E] of faces.entries()){const e=E[i%4];if(!owners.has(e))owners.set(e,[]);owners.get(e).push(i);}
const used=new Set();let held=0;
for(const [i,E] of faces.entries()){
 const e=E[i%4], N=new Set(links.get(e).flatMap(a=>faces[a]));
 ck(N.size<=19);ck([...N].reduce((s,d)=>s+(owners.get(d)?.length||0),0)<=114);
 if([...N].some(x=>used.has(x)))continue;
 ck(links.get(e).every(j=>faces[j].filter(x=>used.has(x)).length===0));
 held++;used.add(e);
}
ck(held>=faces.length/120);
for(const [k,r] of [[0,.25],[1,.1],[30,.08],[100,.025],[1000,.01],[5000,.005]]){
 const integ=(M)=>{
   let z=0,N=40000;
   for(let i=0;i<N;i++){const x=M*(i+.5)/N; z+=Math.exp(k*(Math.cos(x)-1))*Math.sin(x)**2;}
   return z*M/N;
 };
 const Z=integ(Math.PI), ball=integ(r);
 ck(ball/Z<=10*((1+k)**.5*r)**3);
}
console.log(checks+" compact cap and actual pivot incidence checks passed");
