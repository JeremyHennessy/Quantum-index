// Exact central projection algebra and radial Maxwell constants.
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n),add=(a,b)=>a.map((v,i)=>v+b[i]);
const W=[[1n,0n,0n,0n],[1n,0n,0n,0n],[1n,0n,0n,0n],[-1n,0n,0n,0n],
[0n,1n,0n,0n],[0n,-1n,0n,0n],[0n,0n,1n,0n],[0n,0n,-1n,0n]];
const d=[[1n,2n,0n,-1n],[0n,3n,5n,-2n],[2n,-1n,0n,1n],[4n,0n,-1n,2n]];
let e=0n,count=0n;
for(const a of W)for(const b of W)for(const c of W)for(const q of W){
 const v=[a,b,c,q].map((w,i)=>mul(w,d[i])).reduce(add);e+=dot(v,v);count++;
}
const S=d.reduce(add), D=d.reduce((t,x)=>t+dot(x,x),0n);
if(16n*e!==count*(dot(S,S)+15n*D))throw Error("exact projection diagonal");
let checks=1;
for(const t of [.3,.8,1.2,3])for(const s of [.6,1,2.5])for(const n of [3,4]){
 const top=36/(t+s), step=top/50000;let integral=0;
 for(let k=0;k<50000;k++){const x=step*(k+.5);integral+=step*x**n*Math.exp(-(t+s)*x);}
 const exact=(n===3?6:24)/(t+s)**(n+1);
 if(Math.abs(integral/exact-1)>3e-10)throw Error("radial integral");
 checks++;
}
console.log(checks+" projection and radial integral checks passed.");
