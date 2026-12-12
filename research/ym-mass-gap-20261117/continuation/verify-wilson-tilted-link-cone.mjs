// node verify-wilson-tilted-link-cone.mjs
import assert from 'node:assert/strict';
const a=(i,n=1)=>[0,1,2].map(j=>i===j?n:0), add=(u,v)=>u.map((x,k)=>x+v[k]), sub=(u,v)=>add(u,v.map(x=>-x));
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);
const mid=([x,i])=>add(x,a(i,.5));
const close=(x,y)=>assert(Math.abs(x-y)<1e-10*(1+Math.abs(y)),x+' != '+y);
const adj=[0,1,2].map(i=>{
 const out=[];
 for(let j=0;j<3;j++)if(j!==i)for(const side of [0,-1]){
  const b=a(j,side), face=[[b,i],[add(b,a(i)),j],[add(b,a(j)),i],[b,j]];
  assert(face.some(([v,k])=>k===i&&v.every(x=>x===0)));
  for(const l of face)out.push([l[1],sub(mid(l),a(i,.5))]);
 }
 assert.equal(out.length,16); return out;
});
let dirs=0,moments=0,matrix=0,thresholds=0;
for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++)for(let k=-10;k<=10;k++){
 const l=Math.hypot(i,j,k); if(!l)continue; dirs++;
 const n=[i,j,k].map(x=>x/l);
 for(let r=0;r<3;r++){
  const x=n[r]**2, y=n.reduce((z,b,s)=>z+(s===r?0:b**4),0);
  const s2=adj[r].reduce((s,[_,v])=>s+dot(n,v)**2,0);
  const s4=adj[r].reduce((s,[_,v])=>s+dot(n,v)**4,0);
  close(s2,3-x); close(s4,x*x/2+1.5*x*(1-x)+2.25*y);
  assert(s4<=2.25+1e-12&&s2<=3+1e-12); moments++;
  for(const q of [.125,.5,1,2,3,4]){
   const h=n.map(t=>Math.cosh(q*t/2));
   let sum=0;
   for(let c=0;c<3;c++){
    const z=adj[r].filter(([s])=>s===c).reduce((v,[_,d])=>v+Math.exp(q*dot(n,d)),0);
    close(z,r===c ? 4*h.reduce((s,b,j)=>s+(j===r?0:b*b),0) : 4*h[r]*h[c]);
    sum+=z; matrix++;
   }
   assert(sum<=16+1.5*q*q+2.25*(Math.cosh(q)-1-q*q/2)+1e-10);
  }
 }
}
for(let i=1;i<=4096;i++){
 const q=i/128, h=Math.cosh(q/2);
 const rho=8+2*h*h+2*h*Math.sqrt(h*h+8);
 assert(rho>=10+2*Math.cosh(q)-1e-10*(1+rho));
 assert(Math.sqrt(3*rho)/q>Math.sqrt(3)); thresholds++;
}
const wrap=(r,L)=>((r%L)+L)%L;
let folds=0;
for(const L of [3,4,5]) {
 let p=new Map([['0,0,0,0',1]]), t=new Map(p);
 function step(m,L) { const z=new Map();
  for(const [key,w] of m){const [i,...v]=key.split(',').map(Number);
   for(const [j,d] of adj[i]){
    const q=v.map((x,k)=>x+2*d[k]).map(x=>L?wrap(x,2*L):x).join(',');
    const key=j+','+q; z.set(key,(z.get(key)??0)+w);
   }
  } return z;
 }
 for(let n=1;n<=7;n++){
  p=step(p,0); t=step(t,L); const f=new Map();
  for(const [key,v] of p){const [j,...d]=key.split(',').map(Number);
   const k=j+','+d.map(x=>wrap(x,2*L)).join(','); f.set(k,(f.get(k)??0)+v);
  }
  assert.equal(t.size,f.size);for(const [k,x] of t){assert.equal(x,f.get(k));folds++;}
 }
}
let fejer=0;
for(let i=-1024;i<=1024;i++){
 const x=i/1024, f=x===0?1:(Math.sin(x)/x)**2;
 assert(f>=Math.sin(1)**2-1e-14); fejer++;
}
const row=16+13.5+2.25*(Math.cosh(3)-5.5);
const speed=Math.sqrt(3*row)/3;
assert(speed<3.642 && speed>3.641 && speed<Math.E*Math.sqrt(12));
console.log(JSON.stringify({dirs,moments,matrix,thresholds,folds,fejer,row,speed}));
