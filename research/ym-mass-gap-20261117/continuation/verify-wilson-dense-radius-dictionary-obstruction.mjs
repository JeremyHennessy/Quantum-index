import assert from 'node:assert/strict';

let exact=0, numerical=0;
const eq=(a,b)=>{assert.equal(a,b);exact++;};
const ok=a=>{assert.ok(a);numerical++;};
const L=16, parityPairs=new Set(['0:1','2:6','3:11','4:12','5:7','8:10','9:13','14:15']);
const par=x=>x.reduce((v,y,k)=>v+(y%2)*(1<<k),0);
const mask=(x,i)=>{const s=par(x),t=s^(1<<i);return parityPairs.has(Math.min(s,t)+':'+Math.max(s,t));};
const move=(x,j,v)=>x.map((p,k)=>k===j?(p+v+L)%L:p);
const face=(x,i,j)=>x.join(',')+':'+Math.min(i,j)+':'+Math.max(i,j);
function faces(x,i){
 const v=[];for(let j=0;j<4;j++)if(j!==i){v.push(face(x,i,j),face(move(x,j,-1),i,j));}
 return v;
}
const active=[], retained=[], sourceFaces=new Set(), varyingFaces=new Set();
for(let k=0;k<16;k++){
 const x=Array.from({length:4},(_,i)=>2+8*((k>>i)&1)), y=move(x,1,1);
 active.push(x);retained.push(y);
 eq(mask(x,0),true);eq(mask(y,0),false);
 const fs=faces(x,0), gs=faces(y,0);
 eq(gs.filter(z=>fs.includes(z)).length,1);
 for(const f of fs){eq(sourceFaces.has(f),false);sourceFaces.add(f);}
 for(const f of gs){eq(varyingFaces.has(f),false);varyingFaces.add(f);}
}
for(let i=0;i<active.length;i++)for(let j=0;j<retained.length;j++)
 eq(faces(active[i],0).filter(f=>faces(retained[j],0).includes(f)).length,i===j?1:0);

// Exact nearest-grid covering for radius classes fitted after observing the data.
// Coordinates are in units delta/12; endpoints are included.
for(const beta of [1n,3n,13n,100n])for(const J of [1n,2n,4n,12n]){
 const peak=6n*beta*J*127n*12n, delta=12n;
 for(let i=0n;i<230n;i++){
  const x=i*peak/229n;
  const g=x/delta*delta;
  eq(x-g<delta,true);
  for(let k=-12n;k<=12n;k++){
   const y=x+k;
   if(y<0n||y>peak)continue;
   eq((y-g>=0n?y-g:g-y)<=2n*delta,true);
  }
 }
}

function simpson(fun,n=6144) {
 const h=Math.PI/n;let a=fun(0)+fun(Math.PI);
 for(let j=1;j<n;j++)a+=(j%2?4:2)*fun(j*h);
 return a*h/3;
}
const e=(k,t)=>Math.exp(k*(t-1));
function scaledZ(k){return 2/Math.PI*simpson(t=>Math.sin(t)**2*e(k,Math.cos(t)));}
function stableAngular(s){return s===0?1:-Math.expm1(-2*s)/(2*s);}
for(const k of [0,.25,1,3,12,40,120,420,1200,4500]){
 const z=scaledZ(k);
 for(const theta of [0,.008,.05,.2,.57,1.192,Math.PI/2,2.57,Math.PI]){
  const a=Math.cos(theta),b=Math.sin(theta);
  const density=(t,u)=>2/Math.PI*u*Math.exp(k*(a*t+b*u-1))*stableAngular(k*b*u)/z;
  const s=simpson(phi=>density(Math.cos(phi),Math.sin(phi))*Math.sin(phi));
  ok(Math.abs(s-1)<3e-10);
  let max=0;
  for(let i=0;i<=3000;i++){
   const p=i*Math.PI/3000;max=Math.max(max,density(Math.cos(p),Math.sin(p)));
  }
  ok(max<=3*(1+k));
 }
}
for(const beta of [1,2,5,12,25,75,120,400]){
 for(const [x,y] of [[0,6*beta],[beta,6*beta],[5.75*beta,6*beta],[6*beta-1,6*beta],[6*beta-1/3,6*beta]]){
  const d=.5*(Math.log(scaledZ(x))+Math.log(scaledZ(y)))-Math.log(scaledZ((x+y)/2));
  ok(d>0);
  ok(d*beta*beta/(x-y)**2>0.001);
 }
}
console.log(JSON.stringify({exact,numerical}));
