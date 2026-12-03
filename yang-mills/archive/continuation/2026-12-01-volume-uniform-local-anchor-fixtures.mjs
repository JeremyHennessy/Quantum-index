// Spatial face incidence and positive finite local witness checks.
import assert from 'node:assert/strict';
for(const L of [3,4,5,7]){
 const key=(x,d)=>d+':'+x.map(i=>i%L).join(',');
 const move=(x,d)=>x.map((n,i)=>n+Number(i===d));
 const face=(x,i,j)=>[key(x,i),key(move(x,i),j),key(move(x,j),i),key(x,j)];
 const S=new Set(face([0,0,0],0,1));let touched=0;
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)
 if(face([x,y,z],i,j).some(e=>S.has(e)))touched++;
 assert.equal(touched,13);
}
const mean=x=>x.reduce((s,v)=>s+v,0)/x.length;
const F=[-1,-1,1,1];let witnesses=0;
for(let j=1;j<=512;j++){
 const z=F.map((_,i)=>Math.exp(.9*Math.sin((j+1)*(i+1))));
 const B=Math.max(...z)/Math.min(...z),a=mean(F.map((v,i)=>v*z[i]))/mean(z),mu=2*Math.cos(j);
 const u=F.map(v=>v-a),M=mean(u.map((v,i)=>v*(F[i]-mu)*z[i]));
 assert.ok(Math.abs(M-mean(u.map((v,i)=>v*v*z[i])))<1e-12);
 assert.ok(M>=Math.sqrt(mean(z.map(v=>v*v)))/B-1e-12);
 witnesses++;
}
console.log(JSON.stringify({spatialSizes:4,witnesses}));
