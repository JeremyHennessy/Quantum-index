import assert from 'node:assert/strict';
let checks=0,sawQuantum=false,sawRelay=false;
const ok=x=>{assert.ok(x);checks++};
const ps=[[0,2,2n,0],[1,3,3n,1],[2,4,4n,1],[3,5,2n,0],[4,6,5n,0],[5,7,7n,1],[0,4,1n,0],[3,7,1n,0],[9,11,11n,1]];
const overlap=(i,j)=>ps[i][0]<=ps[j][1]&&ps[j][0]<=ps[i][1];
const touches=(i,k)=>ps[i][0]<=k&&k<ps[i][1];
const enc=A=>A.reduce((n,j)=>n|(1<<j),0), C=new Map();
for(let mask=0;mask<(1<<ps.length);mask++){
 const p=ps.map((_,j)=>j).filter(j=>(mask>>j)&1);
 if(!p.some((i,a)=>p.slice(a+1).some(j=>overlap(i,j))))C.set(mask,{mask,p,w:p.reduce((s,i)=>s*ps[i][2],1n)});
}
const plus=[1n,1n,1n,1n], empty=[2n,0n,0n,0n], mixed=[1n,0n,0n,1n];
const find=(o,n)=>o.p.find(i=>touches(i,n));
const local=(o,n)=>{const i=find(o,n);return i===undefined?empty:ps[i][3]?plus:mixed;};
const prod=(u,v)=>Array.from({length:16},(_,k)=>{const a=k>>2,b=k%4;return u[(a>>1)*2+(b>>1)]*v[(a%2)*2+(b%2)]});
function state(o,x,y){
 const p=find(o,x),q=find(o,y);
 if(p!==undefined&&p===q&&!ps[p][3]){
  const g=Array(16).fill(0n);g[0]=g[15]=2n;if(ps[p][1]-ps[p][0]===2)g[3]=g[12]=2n;return g;
 }
 return prod(local(o,x),local(o,y));
}
function swap(L,R,x,y){
 const color=L.p.map(i=>[0,i]).concat(R.p.map(i=>[1,i]));
 const mark=new Set(),stack=[];
 for(const [n,[_,i]] of color.entries())if(touches(i,y))stack.push(n);
 while(stack.length){const n=stack.pop();if(mark.has(n))continue;mark.add(n);
   for(const [j,[_,i]] of color.entries())if(overlap(i,color[n][1]))stack.push(j);}
 const S=[[],[]];let connected=false;
 for(const [n,[c,i]] of color.entries()){const yes=mark.has(n);S[c^Number(yes)].push(i);connected||=yes&&touches(i,x);}
 const [U,V]=S.map(enc).map(m=>C.get(m));ok(!!U&&!!V);ok(U.w*V.w===L.w*R.w);
 return {U,V,connected};
}
for(let x=0;x<=10;x++)for(let y=x+1;y<=10;y++){
 const sum=Array(16).fill(0n),direct=Array(16).fill(0n),debit=Array(16).fill(0n);
 for(const L of C.values())for(const R of C.values()){
  const {U,V,connected}=swap(L,R,x,y),back=swap(U,V,x,y);
  ok(L.mask===back.U.mask&&R.mask===back.V.mask);ok(connected===back.connected);
  const a=state(L,x,y),b=prod(local(L,x),local(R,y)),c=state(U,x,y),d=prod(local(U,x),local(V,y)),W=L.w*R.w;
  if(connected&&!L.p.some(i=>touches(i,x)&&touches(i,y))&&!R.p.some(i=>touches(i,x)&&touches(i,y)))sawRelay=true;
  if(a[3]!==b[3]&&L.mask===1&&x===0&&y===1)sawQuantum=true;
  for(let k=0;k<16;k++){
    if(!connected){ok(a[k]===d[k]&&b[k]===c[k]);sum[k]+=W*(a[k]-b[k]);}
    else debit[k]+=W*(a[k]-b[k]);
    direct[k]+=W*(a[k]-b[k]);
  }
 }
 for(let k=0;k<16;k++){ok(sum[k]===0n);ok(direct[k]===debit[k]);}
}
ok(sawRelay&&sawQuantum);
console.log(JSON.stringify({checks,configurations:C.size,sawRelay,sawQuantum}));
