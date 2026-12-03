import assert from "node:assert/strict";
let count=0, seed=2819222;
const ck=x=>{assert.ok(x);count++};
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const dot=(u,v)=>u.reduce((r,x,i)=>r+x*v[i],0);
const axis=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
const cube=[-1,1].flatMap(a=>[-1,1].flatMap(b=>[-1,1].map(c=>[a,b,c].map(x=>x/Math.sqrt(3)))));
const mom=(set,idx)=>set.reduce((s,v)=>s+idx.reduce((p,k)=>p*v[k],1),0)/set.length;
for(let j=0;j<=3;j++)for(let k=0;k<3**j;k++){
 const idx=Array.from({length:j},(_,i)=>Math.floor(k/3**i)%3);
 ck(Math.abs(mom(axis,idx)-mom(cube,idx))<1e-13);
}
ck(Math.abs(mom(axis,[0,0,0,0])-mom(cube,[0,0,0,0]))>.1);
function uniform(){
 let x;
 do{x=[...Array(4)].map(()=>2*rnd()-1);}while(dot(x,x)>1 || dot(x,x)<1e-14);
 const n=Math.sqrt(dot(x,x));return x.map(t=>t/n);
}
function ratio(v,k,r,d){
 const c=v[0]*(Math.cos(r)-1), s=Math.sin(r);
 return d.reduce((a,n)=>a+Math.exp(k*(c+s*dot(v.slice(1),n))),0)/d.length;
}
for(const k of [1,3,9,25]){
 for(const r of [.015,.03,.06,.12]){
  let su=0,a2=0,y=0,q0=0,qs=0;
  for(let i=0;i<14000;i++){
   const v=uniform(), w=Math.exp(k*(v[0]-1));
   const a=ratio(v,k,r,axis), b=ratio(v,k,r,cube);
   ck(a>=Math.exp(-k*r*r/2)-1e-14 && b>=Math.exp(-k*r*r/2)-1e-14);
   su+=w; a2+=w*(a-b)**2/a; y+=w*(1-a)**2/a;
   q0+=w*v[0];qs+=w*a*v[0];
  }
  ck(a2/su <= 1000*(1+k)**4*r**8*Math.exp(10*k*r*r));
  ck(y>a2);
 }
}
for(let i=0;i<256;i++){
 const q=uniform(), u=uniform(), z=q.map((x,j)=>3*u[j]-2*x);
 const d=q.map((x,j)=>x-u[j]);
 ck(Math.abs(dot(z,z)-(1+6*dot(d,d)))<1e-11);
}
console.log(count+" finite moment and likelihood checks passed");
