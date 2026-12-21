import assert from 'node:assert/strict';
let checks=0;
const yes=(a,b)=>{checks++;assert.ok(a,JSON.stringify(b));};
for(let L=3;L<=12;L++){
 const id=(x,y,z)=>((x+L)%L)+L*((y+L)%L)+L*L*((z+L)%L);
 const ed=(x,y,z,i)=>3*id(x,y,z)+i, face=[ed(0,0,0,0),ed(1,0,0,1),ed(0,1,0,0),ed(0,0,0,1)];
 const bad=[...Array(16).keys()].filter(x=>x!==15);
 for(const mask of bad)for(let flips=0;flips<16;flips++){
  const miss=[0,1,2,3].find(j=>(mask&(1<<j))===0);
  yes((flips&mask)===((flips^(1<<miss))&mask),'partial Haar conditional pairing');
  const char=(k)=>[0,1,2,3].reduce((s,j)=>s*((k&(1<<j))?-1:1),1);
  yes(char(flips)+char(flips^(1<<miss))===0,'odd omitted-link cross');
 }
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const d=[0,0,0];d[i]=1;const e=[0,0,0];e[j]=1;
  const F=[ed(x,y,z,i),ed(x+d[0],y+d[1],z+d[2],j),ed(x+e[0],y+e[1],z+e[2],i),ed(x,y,z,j)];
  if(face.every(o=>F.includes(o)))yes(i===0&&j===1&&x===0&&y===0&&z===0,'second face with same support');
 }
}
for(let i=1;i<=240;i++){
 const k=i/29,A=(i%17)**2/3,m=(Math.hypot(k,A)+A)/2,t=k/(2*m), best=k*k/(4*m);
 yes(Math.abs((k*t-A*t*t)/(1+t*t)-best)<=1e-12,[k,A,t,best]);
 for(const p of [0,.01,.1,.5,1,2,10,100])yes((k*p-A*p*p)/(1+p*p)<=best+1e-12,[k,A,p,best]);
}
console.log(checks+' exact combinatorial or numerical checks passed');
