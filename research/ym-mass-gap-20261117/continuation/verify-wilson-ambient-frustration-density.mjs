import assert from 'node:assert/strict';
const I=[1,0,0,0],mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d], len=x=>Math.hypot(...x), scale=(x,s)=>x.map(a=>a*s), add=(x,y)=>x.map((a,i)=>a+y[i]), prod=(x)=>x.reduce(mul,I);
let seed=92457211;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const unit=(n)=>{const x=Array.from({length:n},()=>2*rand()-1);return scale(x,1/len(x));};
const rot=(t)=>[Math.cos(t),...scale(unit(3),Math.sin(t))];
const evens=[3,5,6,9,10,12,15], N=1/32;
const row=(u,v,s)=>2*prod(u.map((x,i)=>scale(add(x,scale(v[i],s&(1<<i)?-1:1)),0.5)))[0];
let capCases=0,centerChecks=0,tvChecks=0;
for(let k=0;k<160;k++){
 const u=Array.from({length:4},()=>unit(4)),v=Array.from({length:4},()=>unit(4));
 const rhs=(prod(u)[0]+prod(v)[0])/8;
 for(const s of evens){
  let avg=0;
  for(let g=0;g<16;g++){
   const v2=v.map((x,i)=>scale(x,((g>>i)^(g>>((i+1)%4)))&1?-1:1));
   avg+=row(u,v2,s)/16;
  }
  assert(Math.abs(avg-rhs)<3e-15);
  centerChecks++;
 }
 const hU=rot(rand()*N), hV=rot(rand()*N), g1=unit(4);
 const plane=[0,1,2,3].map(i=>[0,i%2?-1:1,0,0]);
 const vv=plane.slice(0,3).map(x=>mul(x,rot(rand()*N)));
 vv.push(mul(inv(prod(vv)),mul(mul(g1,hV),inv(g1))));
 const uu=[I,I,I,hU];
 const coeff=evens.map(r=>row(uu,vv,r));
 assert(coeff.every(x=>Math.abs(x)>=1/4));
 assert(Math.sign(coeff[0]*coeff[1]*coeff[2])===-1);
 capCases++;
}
const rankSet=(v)=>{let sp=new Set([0]);for(const x of v)for(const y of [...sp])sp.add(x^y);return sp.size;};
for(let j=0;j<80;j++){
 const rows=[3,5,6],v=rows.map((_,k)=>BigInt(1+(17*j+11*k)%31));
 let allMass=0n,total=0n;
 for(let m=0;m<8;m++){
  let weight=1n;const used=[];
  for(let i=0;i<3;i++)if(m&(1<<i)){used.push(rows[i]);weight*=v[i];}
  weight*=8n/BigInt(rankSet(used));total+=weight;if(m===7)allMass=weight;
 }
 assert(allMass*v.reduce((p,x)=>p*(x+2n),1n)>=total*v.reduce((p,x)=>p*x,1n));
 tvChecks++;
}
console.log({capCases,centerChecks,tvChecks});
