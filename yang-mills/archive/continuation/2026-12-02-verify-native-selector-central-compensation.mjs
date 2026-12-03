import assert from "node:assert/strict";
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];}
const orders=perms([0,1,2,3]);
const sub=(a,b)=>a.map((x,j)=>x-b[j]), add=(a,b)=>a.map((x,j)=>x+b[j]);
const inBox=(c,x,H)=>Math.abs(x-c)<=H;
function route(c,start,u,H){
  let sum=0;
  for(const path of orders) {
    const k=path.indexOf(0);let ans=1;
    for(const j of path.slice(0,k))ans*=inBox(c[j],u[j],H)?1/(2*H+1):0;
    for(const j of path.slice(k+1))if(start[j]!==u[j])ans=0;
    const lo=c[0]-H,hi=c[0]+H;
    if(start[0]<=u[0])ans*=Math.max(0,hi-Math.max(u[0]+1,lo)+1)/(2*H+1);
    else ans*=-Math.max(0,Math.min(u[0],hi)-lo+1)/(2*H+1);
    sum+=ans;
  }
  return sum/24;
}
let checks=0,min=1;
for(const L of [3,5,9,25]) for(const J of [4,5,8,11]){
 const H=(J+3)*L;
 const corners=[[0,0,0,0],[L,0,0,0],[L,L,0,0],[0,L,0,0]];
 for(let trial=0;trial<20;trial++){
  const z=Array.from({length:4},(_,b)=>[trial%6-b,L-b,5*b-trial,-(trial%5)]);
  for(let i=0;i<L;i++){
   const u=add(z[0],[i,0,0,0]);
   let a=1;
   for(let b=0;b<4;b++){
    const x=corners[b], y=corners[(b+1)%4];
    a-=route(x,add(x,z[b]),u,H);
    a+=route(y,add(y,z[b]),u,H);
   }
   min=Math.min(a,min);
   assert.ok(a>=.5-8/(2*H+1));
   checks++;
  }
 }
}
for(const t of [.025,.075,.15,.3,.6,1.1]){
 for(const f of [.08,.13,.27]){
  const ep=f*Math.sin(t);
  for(const r of [t-.5*ep,t,t+.5*ep]){
   const k=(2-2*Math.cos(r-t));
   const exact=Math.max(0,Math.min(1,(ep**2-k)/(4*Math.sin(t)*Math.sin(r))));
   assert.ok(exact<=ep**2/(2*Math.sin(t)**2));
   checks++;
  }
 }
}
console.log(checks+" private-route and central-cap arithmetic checks; min coefficient "+min.toFixed(5));
