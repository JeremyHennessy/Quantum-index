import assert from 'node:assert/strict';

const mask=new Set(["0/1","2/6","3/11","4/12","5/7","8/10","9/13","14/15"]);
const e=[0,1,2,3],par=x=>x.reduce((s,v,j)=>s+((v&1)<<j),0);
const sel=(x,i)=>{const a=par(x),b=a^(1<<i);return mask.has([Math.min(a,b),Math.max(a,b)].join("/"));};
const v=(x,i,d=1)=>x.map((z,k)=>z+(i===k?d:0)),id=(x,i)=>x.join(",")+":"+i;
function incidence(x,i){
 const out=new Map();
 for(let j=0;j<4;j++)if(j!==i)for(let k of [0,-1]){
  const y=v(x,j,k),a=Math.min(i,j),b=Math.max(i,j),c=[[y,a,1],[v(y,a),b,1],[v(y,b),a,-1],[y,b,-1]],sid=c.find(([p,l])=>sel(p,l)),row=c.find(([p,l])=>id(p,l)===id(x,i));
  if(!sid||!row)throw Error("bad");
  out.set(id(...sid),{p:[...y,a,b].join(","),s:-row[2]*sid[2]});
 }
 if(out.size!==6)throw Error("six");
 return out;
}
function bonds(x,y,i){
 const a=incidence(x,i),b=incidence(y,i),z=[];
 for(const [k,h] of a)if(b.has(k)){
  const g=b.get(k);z.push([k,h.p===g.p, h.s*g.s, h.s*g.s*(h.p===g.p?5:-1)]);
 }
 return z;
}

let exact=0, numeric=0;
const eq=(x,y)=>{assert.equal(x,y);exact++;};
function branch(x,m){
 const a=1,b=m,N=v(x,a),P=v(x,b),cycle=[[x,a],[x,b],[P,a],[N,b]],s=cycle.filter(([p,i])=>sel(p,i));
 eq(s.length,1);
 const raw=sel(x,1)||sel(P,1);
 eq(raw,s[0][1]===1);
 return raw?6:5;
}
for(let t=0;t<8;t++)for(let y=-2;y<15;y++)for(let z=0;z<4;z++){
 const p=[t,0,y,z];eq(branch(p,0),branch(v(p,0),0));
 for(const m of [2,3])branch(p,m);
}
eq(branch([0,0,0,1],2),6);eq(sel([0,0,0,1],1),true);eq(sel([0,0,1,1],1),false);
const Z=4,dot=(x,y)=>x.reduce((s,p,i)=>s+p*y[i],0), matvec=(A,x)=>A.map(r=>dot(r,x));
const mat=(n)=>Array.from({length:n},()=>Array(n).fill(0));
function cholesky(A){
  const n=A.length,L=mat(n);
  for(let i=0;i<n;i++)for(let j=0;j<=i;j++){
    let z=A[i][j];for(let k=0;k<j;k++)z-=L[i][k]*L[j][k];
    L[i][j]=i===j?Math.sqrt(z):z/L[j][j];assert.ok(Number.isFinite(L[i][j]));numeric++;
  }
  return L;
}
function solve(L,r){let n=L.length,x=r.slice();
 for(let i=0;i<n;i++){for(let j=0;j<i;j++)x[i]-=L[i][j]*x[j];x[i]/=L[i][i];}
 for(let i=n-1;i>=0;i--){for(let j=i+1;j<n;j++)x[i]-=L[j][i]*x[j];x[i]/=L[i][i];}
 return x;
}
function cohort(W){
 const n=W*Z, id=(y,z)=>(y-1)*Z+((z+Z)%Z), L=[mat(n),mat(n)],t=Array(n).fill(0);
 for(let y=1;y<=W;y++)for(let z=0;z<Z;z++){
   const i=id(y,z);t[i]=branch([0,0,y,z],0)/6;
   for(const h of [0,1]){
     const A=L[h],p=[h,0,y,z];
     function edge(j,w){A[i][i]+=w;if(j>=0){A[j][j]+=w;A[i][j]-=w;A[j][i]-=w;}}
     if(y===1)edge(-1,branch([h,0,0,z],2)/6);
     edge(y<W?id(y+1,z):-1,branch(p,2)/6);
     edge(id(y,z+1),branch(p,3)/6);
   }
 }
 const O=L[1].map((a,i)=>a.map((b,j)=>b+(i===j?2*t[i]:0))), C=cholesky(O);
 const columns=Array.from({length:n},(_,i)=>solve(C,t.map((v,j)=>i===j?v:0)).map((z,j)=>t[j]*z));
 const B=mat(n);
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){B[i][j]=columns[j][i];assert.ok(B[i][j]>0);numeric++;}
 const E=L[0].map((a,i)=>a.map((b,j)=>b+(i===j?2*t[i]:0)-4*B[i][j])), D=cholesky(E);
 let x=Array(n).fill(1), y;
 for(let i=0;i<120;i++){y=solve(D,matvec(B,x));const z=Math.hypot(...y);x=y.map(v=>v/z);}
 assert.ok(x.every(v=>v>0));numeric++;
 const lam=dot(x,matvec(E,x))/dot(x,matvec(B,x)), minUntwisted=2-2*Math.cos(Math.PI/(W+1));
 const resid=Math.hypot(...matvec(E,x).map((v,i)=>v-lam*matvec(B,x)[i]));
 assert.ok(resid<5e-12);numeric++;
 assert.ok(lam>minUntwisted/2&&lam<30*minUntwisted);numeric++;
 const r=2/(2+lam+Math.sqrt(lam*(4+lam)));
 return {width:W,lambda:lam,scalarTwoStep:r*r,boundarySourceComponent:x[1],resid};
}
const cohorts=[2,4,8,16,24,40].map(cohort);
assert.ok(cohorts.every((v,i)=>i===0||cohorts[i-1].scalarTwoStep<v.scalarTwoStep));numeric++;
console.log(JSON.stringify({exact,numeric,cohorts}));
