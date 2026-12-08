// Quaternion transport fixture, exact integer numerators with normalized tolerance.
const ck=(p,m)=>{if(!p)throw Error(m)};
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d], norm=x=>Math.hypot(...x), units=[[0,1,0,0],[0,0,1,0]], d2=(x,y)=>x.reduce((r,z,i)=>r+(z-y[i])**2,0), adj=(q,x)=>mul(mul(q,x),inv(q));
let state=20261208,pc=0,vertices=0;const rnd=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return ((state>>>16)%17)-8;};
const unit=()=>{let q=Array.from({length:4},rnd),n=norm(q);return n?q.map(x=>x/n):[1,0,0,0];};
for(let j=0;j<12000;j++){
 const links=Array.from({length:4},unit),frames=Array.from({length:4},unit),W=links.reduce(mul,[1,0,0,0]);
 let loop=0,edges=0;
 for(const x of units){
   const u=adj(frames[0],x);loop+=d2(u,adj(W,u));
   for(let k=0;k<4;k++)edges+=d2(adj(frames[k],x),adj(links[k],adj(frames[(k+1)%4],x)));
 }
 ck(loop+1e-12>=4*(1-W[0]**2),"two-axis holonomy floor");
 ck(loop<=4*edges+1e-12,"transport telescoping");pc++;
}
for(const N of [16,24,32,40,48]){
 const k=new Set(),range=Array.from({length:Math.floor((N-4)/4)+1},(_,i)=>4*i);
 for(const x of range)for(const y of range)for(const z of range)for(const w of range){
   const s=[x,y,z,w];k.add(s.join(":"));
 }
 for(const s of k){
   const u=s.split(":").map(Number);
   for(let i=0;i<4;i++)for(const sign of [-1,1]){
     const v=u.slice();v[i]=(v[i]+sign+N)%N;ck(!k.has(v.join(":")),"selected dir-3 links share a plaquette");
   }vertices++;
 }
}
ck(2**.25*.75<1,"tail");console.log({plaquetteTransportCases:pc,selectedEdgeSites:vertices});
