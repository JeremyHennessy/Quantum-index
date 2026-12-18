import assert from 'node:assert/strict';
let count=0;const ok=x=>{assert.ok(x);count++;};
let T=[[[0,6],[1,6],[2,6]]];
for(let leaf=3;leaf<6;leaf++)T=T.flatMap(g=>g.map(([u,v],i)=>[...g.filter((_,j)=>i!==j),[u,leaf+4],[v,leaf+4],[leaf,leaf+4]]));
ok(T.length===105);
function cut(g,a,b){
 const seen=new Set([b]),stack=[a],l=[];
 while(stack.length){const x=stack.pop();if(seen.has(x))continue;seen.add(x);if(x<6)l.push(x);
 for(const [u,v] of g){if(u===x)stack.push(v);if(v===x)stack.push(u);}}
 return l.sort((x,y)=>x-y);
}
for(const g of T){
 const cuts=g.map(([u,v])=>cut(g,u,v));
 const paths=g.filter((_,i)=>cuts[i].length%2);
 for(let v=0;v<10;v++){
  const d=paths.filter(e=>e.includes(v)).length;ok(v<6?d===1:(d===0||d===2));
 }
 const pairs=Array.from({length:6},(_,i)=>{const a=cut(paths,i,-1);ok(a.length===2);return a;}).filter((a,i)=>a[0]===i);
 ok(pairs.length===3);
 const trans=[0,1,2,3,4,5,6,7].map(i=>pairs.map((p,j)=>p[(i>>j)&1]).sort((x,y)=>x-y));
 for(const a of trans){ok(!cuts.some(b=>String(b)===String(a)));ok(a.every((x,i)=>i===0||x>a[i-1]));}
}
for(let n=1;n<=256;n++)for(let r=n%2;r<=n;r+=2){
 let cg=0;for(let k=0;k<=2*n;k+=2)if(k+n>=r&&Math.abs(k-n)<=r&&(k+n-r)%2===0)cg++;
 ok(cg===r+1);
}
for(let n=4;n<=300;n++){
 const j=Math.floor(n/4),e=n%2;
 if(j<e)continue;
 const m=BigInt(Math.floor((j-e)/2)),b=BigInt(e+1);
 let p=0n;for(let k=0n;k<=m;k++)p+=(2n*k+b)**2n;
 const c=(4n*m*(m+1n)*(2n*m+1n))/6n+2n*b*m*(m+1n)+(m+1n)*b*b;
 ok(p===c&&p>0n&&p<BigInt(n+1)**3n);
}
console.log(count+' exact checks');
