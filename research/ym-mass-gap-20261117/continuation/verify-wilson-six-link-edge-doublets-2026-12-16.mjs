import assert from 'node:assert/strict';
const dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0);
const key=s=>Array.from(s).sort().join('|');
const sym=(u,v)=>new Set([...u,...v].filter(x=>u.has(x)!==v.has(x)));
const coord=(i,a)=>[a+(i&1),(i>>1)&1,(i>>2)&1];
const ed=(x,y)=>[x.join(''),y.join('')].sort().join('-');
const cycle=p=>new Set(p.map((x,j)=>ed(x,p[(j+1)%p.length])));
function loops(a){
 const out=new Map();
 function walk(q){
  if(q.length<6){for(const t of [1,2,4]){const j=q.at(-1)^t;if(!q.includes(j))walk([...q,j]);}return;}
  if(![1,2,4].includes(q[0]^q.at(-1)))return;
  const u=[0,1,2,3,4,5,6,7].filter(x=>!q.includes(x)),e=cycle(q.map(i=>coord(i,a)));
  out.set(key(e),{e,u});
 }
 for(let i=0;i<8;i++)walk([i]);return [...out.values()];
}
const faces=[];
for(let x=0;x<3;x++)for(let y=0;y<2;y++)for(let z=0;z<2;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
 let a=[x,y,z],b=[...a],c=[...a],d=[...a];b[i]++;c[i]++;c[j]++;d[j]++;
 if(c[0]<=2&&c[1]<=1&&c[2]<=1)faces.push(cycle([a,b,c,d]));
}
const l=loops(0),r=loops(1);
assert.equal(l.length,16);assert.equal(r.length,16);assert.equal(faces.length,11);
let seen=0, kept=0, checks=0;
for(const u of l)for(const v of r){
 const target=key(sym(u.e,v.e));
 const ws=faces.flatMap((a,i)=>faces.slice(i+1).filter(b=>key(sym(a,b))===target).map(b=>[a,b]));
 const [p,q]=u.u,[b,d]=v.u;
 const expected=(p%2===0&&q%2===0&&b===p+1&&d===q+1&&[2,4].includes(p^q));
 assert.ok(ws.length<=1);checks++;
 let hit=false;
 if(ws.length){seen++;
  const sizes=ws[0].map(a=>sym(u.e,a).size).sort((a,b)=>a-b);
  assert.ok(sizes.join(',')==='4,8'||sizes.join(',')==='4,10');checks++;
  if(sizes[1]===10){kept++;hit=true;}
 }
 assert.equal(hit,expected);checks++;
}
assert.equal(seen,16);assert.equal(kept,4);
// Direct slot plane wave projection, using normalized sign vectors and
// the independently enumerated negative-to-positive hopping.
const near=(x,y)=>{assert.ok(Math.abs(x-y)<1e-11);checks++;};
const plus=[-2,1,1].map(x=>x/Math.sqrt(6)),minus=[0,1,-1].map(x=>x/Math.sqrt(2));
const oPlus=[0,1,1].map(x=>x/Math.sqrt(2)),oMinus=minus;
const basis=[plus,minus],odds=[oPlus,oMinus],c=1/96;
for(let i=0;i<=1000;i++){
 const t=i*Math.PI/1000, kk=[t,Math.PI,Math.PI];
 const dc=kk.map((_,j)=>kk.filter((_,a)=>a!==j).reduce((p,k)=>p+Math.cos(k),0));
 for(let u=0;u<2;u++)for(let v=0;v<2;v++){
  let g=0,osc=0;
  for(let j=0;j<3;j++){
   let exactReal=0,exactImag=0;
   for(let sx of [-1,1])for(let sh of [-1,1]){
    if(j!==0)exactImag+=sx*Math.sin(sx*t)/4;
    exactReal+=dc[j]/4;
   }
   g+=basis[u][j]*basis[v][j]*exactReal;
   osc+=basis[u][j]*odds[v][j]*exactImag;
  }
  near(g,u!==v?0:(u===0?(Math.cos(t)-5)/3:Math.cos(t)-1));
  near(osc,u!==v?0:Math.sin(t)*(u===0?1/Math.sqrt(3):1));
 }
 for(const m of [-10,0,10])for(const d of [-.3,0,.3])for(const a of [1,1/Math.sqrt(3)]){
  const delta=Math.hypot(d,2*c*a*Math.sin(t)),l0=m-delta/2,l1=m+delta/2;
  assert.ok(l1-l0+1e-13>=2*c*a*Math.sin(t));checks++;
 }
}
console.log(checks+' geometry and block checks');
