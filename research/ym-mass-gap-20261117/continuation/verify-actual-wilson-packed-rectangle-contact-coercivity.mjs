
// Enumerate spatial rectangle/plaquette boundaries on periodic grids, plus
// exact rational transverse overlap and conditional product projection checks.
let checks=0;const ok=(x)=>{checks++;if(!x)throw Error("failure "+checks)};
function fixture(nx,ny,nz,nt){
 const L=[nx,ny,nz,nt];
 const shift=(x,i,j)=>x.map((v,k)=>k===i?(v+j+L[k])%L[k]:v);
 const edge=(x,i)=>x.join(",")+":"+i;
 const rect=(x,i,j,m,n)=>{
 const e=[];
 for(let k=0;k<m;k++){e.push(edge(shift(x,i,k),i));e.push(edge(shift(shift(x,i,k),j,n),i));}
 for(let k=0;k<n;k++){e.push(edge(shift(x,j,k),j));e.push(edge(shift(shift(x,j,k),i,m),j));}
 return e;
 };
 const cand=[],pla=[],containing=new Map();
 function mark(e,k){for(const a of e){if(!containing.has(a))containing.set(a,new Set());containing.get(a).add(k);}}
 const addp=(e)=>{const z=e.filter(v=>v.endsWith(":1"));pla.push(e);for(const a of z)for(const b of z)if(a!==b){if(!faces.has(a))faces.set(a,new Set());faces.get(a).add(b);}};
 const faces=new Map(),rr=new Map();
 function addrect(e,k){for(const a of e){if(!rr.has(a))rr.set(a,new Set());rr.get(a).add(k);}}
 for(let t=0;t<nt;t++)for(let z=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){
  const a=[x,y,z,t];
  if(t===0){const key=cand.length,v=[edge(a,1),edge(shift(a,0,2),1)];cand.push([v,a.join(",")+":0:1:2:1"]);mark(v,key);}
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
    addp(rect(a,i,j,1,1));
    if(t===0&&j<3){addrect(rect(a,i,j,2,1),a.join(",")+":"+i+":"+j+":2:1");addrect(rect(a,i,j,1,2),a.join(",")+":"+i+":"+j+":1:2");}
  }
 }
 const gone=new Set(),used=new Set();
 for(let k=0;k<cand.length;k++){if(gone.has(k))continue;const [v,w]=cand[k];
 const cover=[...rr.get(v[0])].filter(r=>rr.get(v[1]).has(r));ok(cover.length===1&&cover[0]===w);
 ok(!faces.get(v[0]).has(v[1]));
 const stop=new Set();
 for(const x of v){ok(!used.has(x));used.add(x);for(const y of [x,...faces.get(x)])for(const i of containing.get(y)||[])stop.add(i);}
 ok(stop.size<=28);for(const i of stop)gone.add(i);
 }
 ok(gone.size===cand.length);ok(used.size*28>=2*nx*ny*nz);
 for(const q of pla)ok(q.filter(x=>used.has(x)).length<=1);
 return used.size/2;
}
const counts=[[5,5,5,5],[5,6,7,5],[6,5,8,6],[7,8,5,5]].map(x=>[x,fixture(...x)]);
const dot=(x,y)=>x.reduce((z,v,i)=>z+v*y[i],0n);
const mat=(a)=>a.map((x,i)=>a.map((y,j)=>(i===j?dot(a,a):0n)-x*y));
const jq=x=>[x[0],-x[1],-x[2],-x[3]];
for(let k=1n;k<=64n;k++)for(let l=1n;l<=64n;l++){
 const a=[k%7n,k%3n,-1n,k%5n],b=jq([l%5n,-l%7n,l%2n,1n]),A=mat(a),B=mat(b),d=dot(a,a)*dot(b,b);
 let tr=0n;for(let i=0;i<4;i++)for(let j=0;j<4;j++)tr+=A[i][j]*B[j][i];
 ok(tr===2n*d+dot(a,b)**2n);ok(tr>=2n*d);
}
// Centered conditional product projections on a biased rational two-state
// product law, integer weights. Test orthogonality and annihilation of every
// multilinear exterior term missing at least one requisite selected link.
const pts=Array.from({length:16},(_,s)=>Array.from({length:4},(_,j)=>(s>>j)&1));
const num=[1,2,3,4],den=[3,5,7,9],w=pts.map(x=>x.reduce((z,b,i)=>z*(b?num[i]:den[i]-num[i]),1));
const g=(x,indices)=>indices.reduce((z,i)=>z*(den[i]*x[i]-num[i]),1);
const dotp=(f,h)=>pts.reduce((z,x,i)=>z+w[i]*f(x)*h(x),0);
for(const ij of [[0,1],[2,3]])for(let mask=0;mask<16;mask++){
 const support=Array.from({length:4},(_,i)=>i).filter(i=>(mask>>i)&1);
 if(ij.some(i=>!support.includes(i)))ok(dotp(x=>g(x,ij),x=>support.reduce((z,i)=>z*x[i],1))===0);
}
ok(dotp(x=>g(x,[0,1]),x=>g(x,[2,3]))===0);
ok(dotp(x=>g(x,[0,1]),x=>g(x,[0,1]))>0);
console.log({counts,checks});
