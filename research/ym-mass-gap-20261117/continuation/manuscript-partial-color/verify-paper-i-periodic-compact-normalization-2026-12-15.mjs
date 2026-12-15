import assert from 'node:assert/strict';
// Test the selected strip-and-tree faces on a genuinely noncommuting wrap-word alphabet.
function* pts(L){for(let n=0;n<L.reduce((a,b)=>a*b,1);n++){let m=n;yield L.map(l=>{const t=m%l;m=Math.floor(m/l);return t;});}}
function shift(x,i,L){const y=x.slice();y[i]=(y[i]+1)%L[i];return y;}
function treeEdges(L){if(!L.length)return [];const n=L.length-1;
 return [...[...pts(L)].filter(x=>x[n]<L[n]-1).map(x=>[x,n]),
 ...treeEdges(L.slice(0,n)).map(([x,j])=>[[...x,0],j])];}
function selected(L){if(L.length<2)return [];const n=L.length-1,B=L.slice(0,n);
 return [...[...pts(L)].filter(x=>x[n]<L[n]-1).flatMap(x=>B.map((_,j)=>[x,j,n])),
 ...treeEdges(B).map(([x,j])=>[[...x,L[n]-1],j,n]),
 ...selected(B).map(([x,i,j])=>[[...x,0],i,j])];}
function red(a){const b=[];for(const j of a){if(!j)continue;if(b.at(-1)===-j)b.pop();else b.push(j);}return b;}
let identity=0, all=0, cochain=0;
for(const L of [[3,3,3,3],[3,4,5,6],[4,3,4,3],[8,8,8,8]]){
 const w=(x,j)=>x[j]===L[j]-1?j+1:0;
 const word=(x,i,j)=>red([w(x,i),w(shift(x,i,L),j),-w(shift(x,j,L),i),-w(x,j)]);
 const vs=[...pts(L)], fs=selected(L);
 assert.equal(fs.length,3*(vs.length-1));
 assert.equal(treeEdges(L).length,vs.length-1);
 for(const [x,j] of treeEdges(L))assert.equal(w(x,j),0);
 for(const [x,i,j] of fs){assert.equal(word(x,i,j).length,0);identity++;}
 for(const x of vs)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const a=word(x,i,j), want=x[i]===L[i]-1&&x[j]===L[j]-1?[i+1,j+1,-i-1,-j-1]:[];
  assert.equal(a.join(),want.join());all++;
 }
}
// Independent integer adjoint elimination on all 16 period-two parities.
const L=[2,2,2,2];
const a=(x,i)=>{const s=(-1)**(x[0]+x[1]+x[3]),u=(-1)**x[2];return i===0?s*(8+6*u):i===2?0:-s*(4+3*u);};
const d=(x,i,j)=>a(shift(x,i,L),j)-a(x,j)-a(shift(x,j,L),i)+a(x,i);
const b=(x,i,j)=>i===0&&(j===1||j===3)&&x[2]===0?d(x,i,j):0;
for(const x of pts(L))for(let j=0;j<4;j++){
 let v=0;
 for(let i=0;i<4;i++)if(i!==j){
  const form=y=>i<j?8*b(y,i,j)-7*d(y,i,j):-(8*b(y,j,i)-7*d(y,j,i));
  v+=form(shift(x,i,L))-form(x);
 }
 assert.equal(v,0);cochain++;
}
console.log(JSON.stringify({identity,all,cochain}));
