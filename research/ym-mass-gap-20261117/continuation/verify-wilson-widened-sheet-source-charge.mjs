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

const P=[[0,0],[1,0],[0,1],[1,1]], idx=(y,z)=>(y&1)+2*(z&1);
const mat=n=>Array.from({length:n},()=>Array(n).fill(0));
const dot=(x,y)=>x.reduce((z,p,i)=>z+p*y[i],0), mul=(A,x)=>A.map(row=>dot(row,x));
function solve(A,b){
 let n=A.length,x=A.map((r,i)=>[...r,b[i]]);
 for(let i=0;i<n;i++){
  assert.ok(Math.abs(x[i][i])>1e-15);numeric++;
  for(let j=i+1;j<n;j++){const t=x[j][i]/x[i][i];for(let k=i+1;k<=n;k++)x[j][k]-=t*x[i][k];}
 }
 const out=Array(n).fill(0);
 for(let i=n-1;i>=0;i--)out[i]=(x[i][n]-dot(x[i].slice(0,n),out))/x[i][i];
 return out;
}
const D=P.map(([y,z])=>branch([0,0,y,z],0)/6);
for(let e=0;e<2;e++)for(let m of [2,3]){
 eq(P.map(([y,z])=>branch([e,0,y,z],m)).reduce((a,b)=>a+b),22);
 for(const [y,z] of P){
  const p=[e,0,y,z];eq(branch(p,m),branch(v(p,m,-1),m));
 }
}
eq(Math.round(6*D.reduce((s,k)=>s+k,0)),22);
function blocks(ky,kz){
 const blocks=[0,1].map(e=>P.map(([y,z],i)=>{
  const p=[e,0,y,z],cy=branch(p,2)/6,cz=branch(p,3)/6,row=Array(4).fill(0);
  row[i]=2*(cy+cz);row[idx(y+1,z)]=-2*cy*Math.cos(ky);row[idx(y,z+1)]=-2*cz*Math.cos(kz);
  return row;
 }));
 const O=blocks[1].map((r,i)=>r.map((v,j)=>v+(i===j?2*D[i]:0)));
 const columns=D.map((di,i)=>solve(O,D.map((_,j)=>j===i?di:0)).map((w,j)=>w*D[j]));
 const B=P.map((_,i)=>P.map((__,j)=>columns[j][i]));
 const delta=blocks[0].map((r,i)=>r.map((v,j)=>v+(i===j?2*D[i]:0)-4*B[i][j]));
 return {blocks,O,B,delta};
}
function mode(k,l){
 const {B,delta}=blocks(k,l),ones=[1,1,1,1];let a=ones;
 for(let i=0;i<18;i++){const v=solve(delta,mul(B,a)),mean=v.reduce((s,w)=>s+w)/4;a=v.map(x=>x/mean);}
 const norm=dot(a,mul(B,a)),nu=dot(a,mul(delta,a))/norm;
 const residual=Math.hypot(...mul(delta,a).map((v,i)=>v-nu*mul(B,a)[i]));
 assert.ok(residual<1e-12);numeric++;
 assert.ok(Math.abs(nu-4*(k*k+l*l))<15*(k*k+l*l)**2);numeric++;
 return {nu,norm,a};
}
const fits=[];
for(const M of [8,16,32,64,128,256,512]){
 const p=Math.PI/M,{nu,norm,a}=mode(p,0),L=M;
 const v2=a[idx(1,1)]**2*Math.sin(p)**2*8/(M*L*norm);
 const W=1.5*(v2/Math.sqrt(nu*(4+nu)))**2;
 const lim=216*Math.PI**2/121;
 assert.ok(Math.abs(W*M**6-lim)<1000/M**2);numeric++;
 const J=M/4,diff=a[idx(J+1,1)]*Math.sin(p*(J+1))-a[idx(J,1)]*Math.sin(p*J);
 const IW=1.5*(diff**2*8/(M*L*norm)/Math.sqrt(nu*(4+nu)))**2;
 assert.ok(Math.abs(IW*M**6-lim/4)<250/M);numeric++;
 fits.push({M,nu_M2:nu*M*M,boundary_WM6:W*M**6,interior_WM6:IW*M**6});
}
for(const M of [8,12,16,24])for(const l of [1,2])for(const m of [0,1]){
 const k=Math.PI*l/M,p=2*Math.PI*m/M;
 // Compare full real-space action to the 4-parity formula on a sine/Fourier mode.
 const a=[1.1,1.3,1.7,2.0], q=(y,z)=>Math.sin(k*y)*Math.cos(p*z)*a[idx(y,z)];
 const {blocks:B}=blocks(k,p);
 for(let e=0;e<2;e++)for(let y=1;y<M;y++)for(let z=0;z<M;z++){
  const x=[e,0,y,z],cy=branch(x,2)/6,cz=branch(x,3)/6;
  const real=cy*(2*q(y,z)-q(y+1,z)-q(y-1,z))+cz*(2*q(y,z)-q(y,z+1)-q(y,z-1));
  const fiber=dot(B[e][idx(y,z)],a)*Math.sin(k*y)*Math.cos(p*z);
  assert.ok(Math.abs(real-fiber)<8e-14);numeric++;
 }
}
console.log(JSON.stringify({exact,numeric,fits,limitBoundary:216*Math.PI**2/121,limitInteriorQuarter:54*Math.PI**2/121}));
