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

let exact=0,numeric=0;
const eq=(x,y)=>{assert.equal(x,y);exact++};
for(const length of [2,7,20,64]){
 const X=Array.from({length},(_,k)=>[k,0,0,0]);
 for(let j=0;j<length;j++){
  eq(sel(X[j],1),false);const I=incidence(X[j],1);
  eq(I.size,6);eq([...I.keys()].filter(k=>k.endsWith(':0')).length,2);
  for(let k=j+1;k<length;k++){
   const B=bonds(X[j],X[k],1);
   if(k===j+1){eq(B.length,1);eq(B[0][0],id(X[j],0));eq(B[0][1],true);eq(B[0][2],-1);}
   else eq(B.length,0);
  }
 }
}
// Check both position-space transfer kernels and the Dirichlet ladder's independent precision.
const r=3-2*Math.sqrt(2), sig=3/(10*Math.sqrt(2)), d=5, k=-5/6;
const precision=Array(257).fill(0); precision[0]=d; for(let l=1;l<precision.length;l++)precision[l]=d-k*k/precision[l-1];
const series=[];
for(let n=1;n<=32;n++){
 const rhs=Array(257).fill(0);rhs[128]=1;
 for(let i=1;i<rhs.length;i++)rhs[i]-=k*rhs[i-1]/precision[i-1];
 const x=rhs.map(t=>t);x[x.length-1]/=precision[x.length-1];
 for(let i=x.length-2;i>=0;i--)x[i]=(x[i]-k*x[i+1])/precision[i];
 assert.ok(Math.abs(sig-x[128])<3e-16);numeric++;
 assert.ok(Math.abs(x[128+n]-sig*r**n)<1e-12*Math.abs(x[128+n]));numeric++;
 const squareCov=6*(5/12)**2*x[128+n]**2;
 assert.ok(Math.abs(squareCov-(3/64)*r**(2*n))<2e-12*squareCov);numeric++;
 if(n<5)series.push([n,squareCov]);
}
function simpson(f,N,M){let s=0,step=M/N;for(let k=0;k<=N;k++)s+=(k===0||k===N?1:k%2?4:2)*f(k*step);return s*step/3;}
function radlog(x){
 const val=simpson(t=>2*t*t*Math.exp(-t*t)*Math.sqrt(Math.max(0,1-t*t/(2*x))),72,8);
 return x-1.5*Math.log(x)+Math.log(val);
}
const normalize=v=>{const t=Math.hypot(...v);return v.map(x=>x/t)};
const dot=(x,y)=>x.reduce((s,p,i)=>s+p*y[i],0);
function eigen(A){
 const mul=x=>A.map(y=>dot(y,x));
 let p=normalize(A.map(_=>1));
 for(let j=0;j<60;j++)p=normalize(mul(p));
 const a=dot(p,mul(p));let q=normalize(A.map((_,i)=>i%2?1:-1));
 for(let j=0;j<60;j++){const z=mul(q), c=dot(z,p);q=normalize(z.map((u,i)=>u-c*p[i]));}
 return [a,dot(q,mul(q))];
}
const compact=[];
for(const B of [12,48,192]){
 const N=45,U=6.5,X=Array.from({length:N},(_,i)=>(i+0.5)*U/N), scale=radlog(6*B);
 const w=t=>Math.exp(radlog(B*Math.sqrt(26+10*Math.max(-1,Math.min(1,t))))-scale);
 const pos=X.map(u=>[Math.sin(u/Math.sqrt(B)),Math.cos(u/Math.sqrt(B))]);
 const p=pos.map(([s,c])=>Math.sqrt(B*U/N)*s*w(c)**2);
 const A=pos.map(([su,cu],i)=>pos.map(([sv,cv],j)=>p[i]*p[j]*simpson(t=>w(cu*cv+su*sv*(t-1)),18,2)/2));
 const [l1,l2]=eigen(A), ratio=l2/l1;
 assert.ok(Math.abs(ratio-r*r)<0.12/B);numeric++;
 compact.push({beta:B,ratio});
}
console.log(JSON.stringify({exact,numeric,compact,series,gaussianRadialRatio:r*r}));
