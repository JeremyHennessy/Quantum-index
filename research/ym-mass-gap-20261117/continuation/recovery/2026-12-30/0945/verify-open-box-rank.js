// exact finite field test of based curl + interior divergence on open 8^3 cube.
// Sparse modular row elimination; rational stereographic unit quaternions reduce mod1009.
const p=1009,n=8;function mod(x){x%=p;return x<0?x+p:x}const inv=[0,1];for(let i=2;i<p;i++)inv[i]=mod(-Math.floor(p/i)*inv[p%i]);function ck(x){if(!x)throw Error("check")}
let seed=123456789;function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%p}
const qm=(a,b)=>[mod(a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3]),mod(a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2]),mod(a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1]),mod(a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0])];
const qi=q=>[q[0],mod(-q[1]),mod(-q[2]),mod(-q[3])];function adj(q){let cols=[];for(let j=0;j<3;j++){let v=[0,0,0,0];v[j+1]=1;cols.push(qm(qm(q,v),qi(q)).slice(1))}return Array.from({length:3},(_,i)=>cols.map(c=>c[i]))}
const key=(x,i)=>[...x,i].join(","),sh=(x,i,s=1)=>x.map((a,j)=>a+(i===j?s:0)),I=[[1,0,0],[0,1,0],[0,0,1]];
let links=[],linkMap=new Map();
for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++)for(let i=0;i<3;i++){let X=[x,y,z];if(X[i]===n-1)continue;let a,b,c,d;do{a=rand();b=rand();c=rand();d=mod(1+a*a+b*b+c*c)}while(!d);let q=[mod((2-d)*inv[d]),mod(2*a*inv[d]),mod(2*b*inv[d]),mod(2*c*inv[d])];ck(qm(q,qi(q))[0]===1);let obj={id:links.length,X,i,q};linkMap.set(key(X,i),obj);links.push(obj)}
let rank=0,rows=0,nnz=0;const piv=new Map();
function plus(row,k,x){let v=mod((row.get(k)||0)+x);if(v)row.set(k,v);else row.delete(k)}
function reduce(row,insert){while(row.size){let j=1e9;for(const k of row.keys())if(k<j)j=k;let r=piv.get(j);if(!r){if(!insert)return false;let c=inv[row.get(j)];for(const [k,v]of row)row.set(k,mod(c*v));piv.set(j,row);rank++;nnz+=row.size;return true}let c=row.get(j);for(const [k,v]of r)plus(row,k,-c*v)}return !insert}
function addBlock(rows,l,A,sgn){for(let i=0;i<3;i++)for(let j=0;j<3;j++)plus(rows[i],3*l.id+j,sgn*A[i][j])}
for(let z=0;z<n;z++)for(let y=0;y<n;y++)for(let x=0;x<n;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let X=[x,y,z];if(X[i]===n-1||X[j]===n-1)continue;let a=linkMap.get(key(X,i)),b=linkMap.get(key(sh(X,i),j)),c=linkMap.get(key(sh(X,j),i)),d=linkMap.get(key(X,j));let R=qm(qm(a.q,b.q),qi(c.q)),P=qm(R,qi(d.q));let rs=[new Map(),new Map(),new Map()];addBlock(rs,a,I,1);addBlock(rs,b,adj(a.q),1);addBlock(rs,c,adj(R),-1);addBlock(rs,d,adj(P),-1);for(let row of rs){reduce(row,true);rows++}}
for(let z=1;z<n-1;z++)for(let y=1;y<n-1;y++)for(let x=1;x<n-1;x++){let X=[x,y,z],rs=[new Map(),new Map(),new Map()];for(let i=0;i<3;i++){let a=linkMap.get(key(X,i)),b=linkMap.get(key(sh(X,i,-1),i));addBlock(rs,a,I,1);addBlock(rs,b,adj(qi(b.q)),-1)}for(let row of rs){reduce(row,true);rows++}}
let central=0,estimable=0;for(const l of links)if(l.X.every(x=>x>=2&&x<=5)&&sh(l.X,l.i).every(x=>x>=2&&x<=5)){for(let a=0;a<3;a++){central++;if(reduce(new Map([[3*l.id+a,1]]),false))estimable++}}
const result={p,n,seedInitial:123456789,rows,cols:links.length*3,rank,nnz,central,estimable};if(typeof text==="function")text(result);else console.log(JSON.stringify(result,null,2));