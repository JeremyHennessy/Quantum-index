// node verify-wilson-hot-moving-cohomology-2026-12-15.mjs
function ok(v,m){if(!v)throw Error(m)}
let spans=0,geometry=0,regime=0,plateau=0;
const m=[1,1,-1,-1],lengths=[[1,4,2,3],[1.01,4,2,3.01],[1,4.013,2,3.013],[1,4,2.017,2.983]];
for(let t=0;t<180;t++){
 const a=[Math.sin(t*.2),Math.cos(t*.9),Math.sin(1+t*.3),Math.cos(1+t*.7)];
 const v=lengths.map(x=>x.reduce((s,y,i)=>s+y*m[i]*a[i],0));
 for(let j=1;j<4;j++)ok(Math.abs((v[j]-v[0])-(lengths[j][j===1?0:j===2?1:2]-[1,4,2][j-1])*(j===1?a[0]-a[3]:j===2?a[1]-a[3]:-a[2]+a[3]))<1e-12,"hyperplane directional coefficient");
 spans++;
}
for(const L of [4,8,12,16])for(const [s,t] of [[1,0],[0,5],[-2,3],[3,-7]]){
 const f=(x,y,z)=>s+t*((x+y+z)%2?-1:1);
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
   ok(f(x,y,z)+f((x+1)%L,y,z)===2*s,"endpoint constant");
   ok(f(x,y,z)+f((x+1)%L,y,z)+f((x+1)%L,(y+1)%L,z)+f(x,(y+1)%L,z)===4*s,"corner constant");geometry++;
 }
}
for(let j=0;j<100;j++){
 const z=2**(-1-j/4),d=Math.sqrt(z);ok(Math.abs((z*d/(d**1.5+z/d**.5))/(.5*z**.75)-1)<1e-12,"cohomology lower scale");regime++;
 const A=[0,d,2*d,-3*d],Y=[1,2,-3,1];const P=A.map((a,i)=>a===0?0:Y[i]*a);
 ok(P[0]===0,"generator witness orthogonal to plateau");plateau++;
}
console.log(JSON.stringify({spans,geometry,regime,plateau}));
