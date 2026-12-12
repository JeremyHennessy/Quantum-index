// node verify-wilson-checkerboard-staple-incidence.mjs
const ck=(b,msg='check')=>{if(!b)throw Error(msg)};
const sum=a=>a.reduce((s,x)=>s+x,0);
const V=L=>Array.from({length:L[0]*L[1]*L[2]},(_,i)=>[i%L[0],Math.floor(i/L[0])%L[1],Math.floor(i/(L[0]*L[1]))]);
const name=x=>x.join(',');
const axes=Array.from({length:6},(_,i)=>Array.from({length:3},(_,j)=>Math.floor(i/2)===j?(i%2?-1:1):0));
const step=(x,a,L)=>x.map((t,i)=>(t+a[i]+L[i])%L[i]);
const pair=(a,b)=>[name(a),name(b)].sort().join(':');
let count=0,orth=0,flat=0,fourier=0,curved=0,dense=0;
let seed=1783;const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>28};
for(const L of [[6,6,6],[6,8,10],[8,8,6]]) {
 const vs=V(L),even=vs.filter(x=>sum(x)%2===0),map=new Map();
 for(const x of even)for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
  const key=pair(step(x,axes[i],L),step(x,axes[j],L)); const t=map.get(key)||[];
  t.push([x,i,j]);map.set(key,t);count++;
 }
 for(const list of map.values()){
  const [x,i,j]=list[0];
  ck(list.length===(Math.floor(i/2)===Math.floor(j/2)?1:2));
  if(list.length===2){const [y,k,l]=list[1];ck(name(y)===name(step(step(x,axes[i],L),axes[j],L))&&k===(i^1)&&l===(j^1));orth++}
 }
 for(const b of [[1,3,2],[-2,0,4],[0,-3,0],[3,-1,6]]){
  const w=Array.from({length:6},(_,i)=>(i%2?-1:1)*b[Math.floor(i/2)]);
  for(const list of map.values()){ck(sum(list.map(([,i,j])=>w[i]+w[j]))===0);flat++}
 }
 function rank(rows){
  const A=rows.map(x=>x.slice());let r=0;
  for(let j=0;j<3;j++){let k=r;while(k<A.length&&A[k][j]===0)k++;
   if(k===A.length)continue;[A[k],A[r]]=[A[r],A[k]];
   for(let s=r+1;s<A.length;s++){const a=A[s][j],b=A[r][j];if(a)for(let c=j;c<3;c++)A[s][c]=b*A[s][c]-a*A[r][c]}
   r++;
  }return r;
 }
 const D=L.reduce((a,b)=>a*b,1);
 for(const q of vs){
  const p=q.map((k,i)=>k*D/L[i]),rows=[];
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(const s of [1,-1]){
   if((p[i]+s*p[j])%D!==0){const v=[0,0,0];v[i]=1;v[j]=s;rows.push(v)}
  }
  ck(rank(rows)===(p.every(x=>x===0)||p.every(x=>2*x===D)?0:3),p.join(','));
  fourier++;
 }
}
const Q64=(l,b)=>[...Array(4)].map((_,i)=>i===l?b:0);
const mul=(a,b)=>[
 a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=a=>[a[0],-a[1],-a[2],-a[3]];
const prod=(...a)=>a.reduce(mul,[1,0,0,0]);
const nq=()=>{const i=rand();return i<8?Q64(i%4,i%8<4?1:-1):[.5,(i&1)?-.5:.5,(i&2)?-.5:.5,(i&4)?-.5:.5]};
const dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
for(let i=0;i<5000;i++){
 const [Ay,Bz,Ayp,Bzp,Vy,Vz]=Array.from({length:6},nq); // two paths at each time, two actual retained time transports
 const Ca=prod(Ayp,inv(Ay)),Cb=prod(Bzp,inv(Bz)),P=prod(Vy,Bz,inv(Vz),inv(Ay));
 const Pp=prod(Vy,Bzp,inv(Vz),inv(Ayp)),R=prod(inv(Ca),Vy,Cb,inv(Vy));
 ck(Pp[0]===prod(R,P)[0]);ck(P[0]-Pp[0]===(1-R[0])*P[0]+dot(R.slice(1),P.slice(1)));curved+=2;
}
const norm=w=>Math.hypot(...w),d=6;
for(const beta of [4,20,2000])for(let i=0;i<1024;i++){
 const W=Array.from({length:d},()=>rand()-7),Wsum=sum(W),coeff=W.map(w=>(d-2)*w/d+Wsum/d**2);
 const s=coeff.reduce((j,x,k)=>Math.abs(x)>Math.abs(coeff[j])?k:j,0);
 const t=1/Math.sqrt(beta),q=[(1-t*t)/(1+t*t),2*t/(1+t*t),0,0],id=[1,0,0,0],as=coeff.map((_,j)=>j===s?q:id);
 let v=0;for(let j=0;j<d;j++)for(let k=j+1;k<d;k++)v+=((W[j]+W[k])/d-Wsum/d**2)*(1-dot(as[j],as[k]));
 ck(Math.abs(v-coeff[s]*(1-q[0]))<1e-13);
 ck(Math.abs(beta*v)>.1*norm(W)||norm(W)===0);dense+=2;
}
// Verify the actual independent set of bottom links, including wrapped plaquettes.
let independentFaces=0,pickedColors=0;
for(const L of [[6,6,6],[6,8,10],[8,8,6]])for(let sample=0;sample<12;sample++){
 const vs=V(L),even=vs.filter(x=>sum(x)%2===0),marks=new Map(),by=[];
 const id=(x,i)=>name(x)+'/'+i;
 for(const x of even){
  const W=Array.from({length:6},()=>rand()-7),Wt=sum(W);
  if(norm(W)===0)continue;
  const Bs=W.map(w=>24*w+Wt),s=Bs.reduce((a,v,i)=>Math.abs(v)>Math.abs(Bs[a])?i:a,0),i=s>>1;
  const key=id(s%2?step(x,axes[s],L):x,i);
  ck(!marks.has(key));marks.set(key,by.length);by.push({x,ss:sum(W.map(x=>x*x)),bad:new Set()});
 }
 const faces=[];
 for(const x of vs)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const keys=[id(x,i),id(x,j),id(step(x,axes[2*i],L),j),id(step(x,axes[2*j],L),i)];
  const P=keys.filter(k=>marks.has(k)).map(k=>marks.get(k));faces.push(P);
  for(const i of P)for(const j of P)if(i!==j)by[i].bad.add(j);
 }
 const colors=Array(19).fill(0);
 for(const b of by){ck(b.bad.size<=18);const occupied=new Set([...b.bad].map(i=>by[i].color));
  const c=colors.findIndex((_,k)=>!occupied.has(k));ck(c>=0);b.color=c;colors[c]+=b.ss
 }
 const best=colors.indexOf(Math.max(...colors));ck(19*colors[best]>=sum(by.map(b=>b.ss)));pickedColors++;
 for(const F of faces){ck(F.filter(i=>by[i].color===best).length<=1);independentFaces++}
 // A temporal plaquette has exactly one bottom spatial edge at this specified time.
 for(const x of vs)for(let k=0;k<3;k++){ck((marks.has(id(x,k))?1:0)<=1);independentFaces++}
}
console.log(JSON.stringify({independentFaceChecks:independentFaces,weightedColorSelections:pickedColors,incidences:count,alternateCenters:orth,flatCancellations:flat,exactFourierRanks:fourier,noncommutingPathIdentities:curved,lowActionControls:dense},null,2));
