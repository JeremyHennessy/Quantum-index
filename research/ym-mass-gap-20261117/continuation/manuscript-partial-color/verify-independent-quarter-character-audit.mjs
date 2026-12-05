import assert from 'node:assert/strict';
const parts=(n,k=n)=>n===0?[[]]:Array.from({length:Math.min(n,k)},(_,i)=>i+1).flatMap(i=>parts(n-i,i).map(a=>[i,...a]));
const classes=parts(6), S=[0,1,2,3,4,5], fact=n=>n<2?1:n*fact(n-1);
const key=a=>a.join(',');
const id=classes.findIndex(a=>a.length===6);
const sizes=classes.map(a=>fact(6)/a.reduce((p,j)=>p*j,1)/[...new Set(a)].reduce((p,j)=>p*fact(a.filter(k=>k===j).length),1));
function mn(shape, c){
 if(!c.length)return +!shape.length;
 const boxes=shape.flatMap((m,i)=>Array.from({length:m},(_,j)=>i*8+j));
 let answer=0;
 for(const inner of parts(boxes.length-c[0])){
  if(inner.some((a,i)=>a>(shape[i]||0)))continue;
  const rem=new Set(boxes.filter(z=>z%8>=(inner[z>>3]||0)));
  if([...rem].some(z=>rem.has(z+1)&&rem.has(z+8)&&rem.has(z+9)))continue;
  const queue=[[...rem][0]],seen=new Set(queue);
  for(let i=0;i<queue.length;i++)for(const w of [-8,-1,1,8]){
   const z=queue[i]+w;if(rem.has(z)&&!seen.has(z)){queue.push(z);seen.add(z);}
  }
  if(seen.size===rem.size)answer+=(-1)**(new Set(queue.map(z=>z>>3)).size-1)*mn(inner,c.slice(1));
 }
 return answer;
}
const table=classes.map(l=>classes.map(c=>mn(l,c)));
for(let i=0;i<11;i++)for(let j=0;j<11;j++)assert(table[i].reduce((s,x,k)=>s+x*table[j][k]*sizes[k],0)===(i===j?720:0));
function cycles(g, xs){
 const v=new Set(xs), cs=[];
 while(v.size){
  const a=v.values().next().value; let j=a, n=0;
  do{assert(v.delete(j));n++;j=g[j];}while(j!==a);
  cs.push(n);
 }
 return cs.sort((a,b)=>a-b);
}
const choose=(a,d)=>d===0?[[]]:a.flatMap((x,i)=>choose(a.slice(i+1),d-1).map(xs=>[x,...xs]));
const pairs=choose(S,2), triples=choose(S,3).filter(x=>x[0]===0), matches=choose(pairs,3).filter(x=>new Set(x.flat()).size===6);
const descriptors=classes.map(c=>{
 const g=[];let a=0;for(const d of c){for(let k=0;k<d;k++)g.push(a+(k+1)%d);a+=d;}
 const g2=g.map(i=>g[i]), p=[], t=[], e=[], M=[];
 for(const X of [...pairs,...triples]){
  const Y=S.filter(x=>!X.includes(x)), u=X.map(x=>g[x]);
  if(u.every(x=>X.includes(x)))(X.length===2?p:t).push([cycles(g,X),cycles(g,Y)]);
  else if(X.length===3&&u.every(x=>Y.includes(x)))e.push(cycles(g2,X));
 }
 for(const m of matches){
  const image=m.map(x=>x.map(i=>g[i])), perm=image.map(x=>m.findIndex(y=>x.every(z=>y.includes(z))));
  if(perm.includes(-1))continue;
  M.push([perm,image.map(x=>x[0]>x[1]),(-1)**perm.reduce((s,x,i)=>s+perm.slice(i+1).filter(y=>y<x).length,0)]);
 }
 return {p,t,e,M};
});
function decompose(v){
 return table.map(row=>{const s=row.reduce((s,x,i)=>s+x*v[i]*sizes[i],0);assert(Number.isSafeInteger(s)&&s%720===0);return s/720;});
}
function chars(n, match) {
 const K=Math.floor(n/4), q=K>>1, parity=n%2, cached=new Map();
 function hm(c,k){
  const u=(c.reduce((a,b)=>a+b,0)*n-k)/2;
  if(u%1||u<0)return 0;
  let a=cached.get(key(c));
  if(!a){
   // Direct bounded finite-geometric convolution using sliding windows.
   a=Float64Array.of(1);
   for(const step of c){
    const b=new Float64Array(a.length+n*step);
    for(let r=0;r<step;r++){
     let x=0;
     for(let j=r;j<b.length;j+=step){x+=(a[j]??0)-(a[j-(n+1)*step]??0);b[j]=x;}
    }
    a=b;
   }
   cached.set(key(c),a);
  }
  return (a[u]??0)-(a[u-1]??0);
 }
 const evalCuts=(desc,start)=>{
  let out=0;
  for(const [x,y] of desc)for(let k=start;k<=K;k+=2)out+=hm(x,k)*hm(y,k);
  return out;
 };
 return descriptors.map(({p,t,e,M},j)=>{
  const H=j===id?((n+1)**3+n+1)/2:hm(classes[j],0);
  let C=evalCuts(p,0)+evalCuts(t,parity);
  for(const a of e)for(let k=parity;k<=K;k+=2)C+=(-1)**k*hm(a,k);
  let Cmatch=0;
  if(match)for(const [perm,rev,sg] of M)for(let a=0;a<=2*q;a++)for(let b=0;b<=2*q;b++)for(let c=0;c<=2*q;c++) {
   const j=[a,b,c], flags=j.map(x=>x<=q);
   if(flags.filter(Boolean).length<2||2*Math.max(...j)>a+b+c||j.some((x,i)=>x!==j[perm[i]]))continue;
   const f=flags.filter((x,i)=>x&&perm[i]===i).length;
   const flip=j.filter((x,i)=>rev[i]).reduce((s,x)=>s+n-x,0);
   Cmatch+=(f-1)*sg**(a+b+c)*(-1)**flip;
  }
  return H-C+Cmatch;
 });
}
const first=25, period=480, exceptions=[], bare=[], finiteFloor=[];
for(let n=4;n<=100;n++){
 const ob=decompose(chars(n,true)), bv=decompose(chars(n,false));
 if(ob.some(x=>x<0))exceptions.push([n,...classes.flatMap((l,i)=>ob[i]<0?[[l,ob[i]]]:[])]);
 if(bv.some(x=>x<=0))bare.push([n,Math.min(...bv)]);
 if(n>=25&&n<=40){assert(Math.min(...ob)>=1); finiteFloor.push(Math.min(...ob));}
}
assert(JSON.stringify(exceptions.map(x=>x[0]))===JSON.stringify([5,6,8,10,12,24]));
console.log({exceptions,bareThrough100:bare,finiteFloor});
const minima=[Infinity,Infinity,Infinity,Infinity,Infinity], nonpos=[];
// m=4 suffices given the proof of cubic degree; fifth sample checks it independently.
for(let n=first;n<first+period;n++){
 const all=Array.from({length:5},(_,i)=>decompose(chars(n+period*i,false)));
 for(let j=0;j<11;j++){
  let x=all.map(a=>a[j]);
  for(let r=0;r<5;r++){
   minima[r]=Math.min(minima[r],x[0]);
   if(r<4&&x[0]<=0)nonpos.push([n,classes[j],r,x[0]]);
   if(r===4)assert(x[0]===0);
   x=x.slice(1).map((y,i)=>y-x[i]);
  }
 }
}
assert(JSON.stringify(minima)===JSON.stringify([-1,41656,239495,234300,0]));
assert(JSON.stringify(nonpos)===JSON.stringify([[26,[1,1,1,1,1,1],0,-1],[28,[1,1,1,1,1,1],0,-1],[40,[1,1,1,1,1,1],0,0]]));
console.log({minima,nonpos,progressions:period});
