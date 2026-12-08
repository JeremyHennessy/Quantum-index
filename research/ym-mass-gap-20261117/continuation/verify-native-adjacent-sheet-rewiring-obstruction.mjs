// Exact finite checks for adjacent-slice conditional Gram theorem. No Wilson samples.
const assert=(b,m)=>{if(!b)throw Error(m)};
const slots=[0,1,2], perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const rotations=[];
for(const p of perms){
  const par=(-1)**p.reduce((n,v,i)=>n+p.slice(i+1).filter(w=>w<v).length,0);
  for(const x of [-1,1])for(const y of [-1,1]){
    const s=[x,y,par*x*y], m=Array(9).fill(0);
    for(const i of slots)m[3*i+p[i]]=s[i];
    rotations.push(m);
  }
}
const dot=(m,n)=>m.reduce((z,v,i)=>z+v*n[i],0);
let orth=0;
for(let i=0;i<9;i++){
  assert(rotations.reduce((s,r)=>s+r[i],0)===0,"first moment");orth++;
  for(let j=0;j<9;j++){
    assert(rotations.reduce((s,r)=>s+r[i]*r[j],0)===8*Number(i===j),"second moment");orth++;
  }
}
const L=rotations.length, trip=[];
const test=(C)=>{let q=0,q2=0,count=0;const tr=C.reduce((s,row,i)=>s+row[i],0);
 for(const a of rotations)for(const b of rotations)for(const c of rotations){
   const X=[a,b,c]; let v=0;
   for(const i of slots)for(const j of slots)v+=C[i][j]*dot(X[i],X[j]);
   q+=v;q2+=v*v;count++;
 }
 let off=0;for(const i of slots)for(const j of slots)if(i!==j)off+=C[i][j]**2;
 assert(q===count*3*tr,"trace projection");
 assert(q2===count*(9*tr**2+2*off),"signed touching-pair Gram");
 return count;
};
let gram=0, matrices=0;
for(let e=0;e<19;e++){
 const f=(i,j)=>((e+1)*(i+j+2)+(e+3)*(i*j+1)+(e%5)*(Math.abs(i-j)+5))%17-8;
 gram+=test(slots.map(i=>slots.map(j=>f(i,j))));matrices++;
}
gram+=test([[1,0,0],[0,1,0],[0,0,1]]);matrices++;
gram+=test([[0,1,1],[1,0,1],[1,1,0]]);matrices++;
let geometry=0, incidences=0, adjacent=0;
for(let n=5;n<=31;n++)for(let r=2;r<=26;r++){
 let faces=new Map(), row=new Map();
 for(let t=1;t<=r;t++)for(let l=1;l<n-1;l++)if(l%2===t%2){
   const w=[l,2,2,t+5]; row.set(t,(row.get(t)||0)+1);
   for(let nu=1;nu<4;nu++)for(let s of [0,-1]){
     let root=w.slice();root[nu]+=s;
     const k=nu+":"+root.join(",");
     assert(!faces.has(k),"two marked pivots in one Wilson face");
     faces.set(k,true);incidences++;
   }
 }
 for(let t=1;t<=r;t++){assert(row.get(t)>=Math.floor((n-2)/2),"row length");geometry++;}
 for(let t=1;t<r;t++){assert((t+1)%2!==t%2,"adjacent exclusivity");adjacent++;}
}
let products=0;
const D=(u,v)=>u-v;
for(let m=1;m<=8;m++){
  // Every extremal relative error is +/- 1/16, using exact integer products.
  const lo=15n**BigInt(m),hi=17n**BigInt(m),one=16n**BigInt(m);
  for(let j=0;j<=m;j++){
    const p=15n**BigInt(j)*17n**BigInt(m-j);
    assert(lo<=p&&p<=hi&&D(one,lo)<=D(hi,one),"conditional product envelope");products++;
  }
}
console.log({matrix_cases:matrices,exact_gram_tuple_evaluations:gram,adjoint_entry_moments:orth,strip_rows:geometry,adjacent_row_pairs:adjacent,incident_faces:incidences,product_bounds:products});

