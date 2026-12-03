import assert from 'node:assert/strict';
let checks=0;
for(let i=1;i<=80;i++)for(let j=0;j<=60;j++)for(let k=1;k<=25;k++){
 const s=i/80,c=j/50,R=k/50;
 const x=c?(s*s+c*c-R*R)/(2*s*c): (s<=R?-1:1);
 const area=2*Math.PI*s*s*(1-Math.max(-1,Math.min(1,x)));
 assert.ok(area<=4*Math.PI*R*R+1e-12);checks++;
}
for(let i=1;i<=1000;i++){
 const ds=[i%11/11,i%7/7,i%5/5,i%13/13];
 assert.ok(ds.reduce((a,b)=>a+b,0)**2<=4*ds.reduce((a,b)=>a+b*b,0)+1e-12);checks++;
}
console.log(checks);
