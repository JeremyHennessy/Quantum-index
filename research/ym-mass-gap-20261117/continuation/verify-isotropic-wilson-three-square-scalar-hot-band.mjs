import assert from 'node:assert/strict';
// Independent fixture for the three-square physical Haar transfer. The direct
// 13-mode diagonalization is only a finite control, not an upper bound on tails.
const n=13, powers=Array.from({length:12},(_,i)=>16**i);
const pol=(x,i=0)=>new Map([[i,x]]), plus=(p,q)=>{const r=new Map(p);for(const [k,v] of q)r.set(k,(r.get(k)??0)+v);return r;};
const times=(p,q)=>{const r=new Map();for(const [i,v] of p)for(const [j,w] of q)r.set(i+j,(r.get(i+j)??0)+v*w);return r;};
const sc=(p,a)=>new Map([...p].map(([k,v])=>[k,a*v]));
const vars=(j)=>Array.from({length:4},(_,i)=>pol(1,powers[4*j+i]));
function qm(a,b) {
 const v=Array.from({length:4},()=>new Map());
 const tbl=[[1,2,3,4],[2,-1,4,-3],[3,-4,-1,2],[4,3,-2,-1]];
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){const z=tbl[i][j],k=Math.abs(z)-1;v[k]=plus(v[k],sc(times(a[i],b[j]),Math.sign(z)));}
 return v;
}
const vs=Array.from({length:3},(_,i)=>vars(i));
const [A,B,C]=vs.map(v=>sc(v[0],2));
const h12=sc(qm(vs[0],vs[1])[0],2),h23=sc(qm(vs[1],vs[2])[0],2),h123=sc(qm(qm(vs[0],vs[1]),vs[2])[0],2);
const one=pol(1),v=plus(plus(vs[0][0],vs[1][0]),vs[2][0]);
const labels=[
 [0,0,0,0,0,0],
 [1,0,0,0,1,0],[0,0,1,1,1,1],[0,1,0,0,0,1],
 [1,0,1,1,0,1],[0,1,1,1,1,0],
 [2,0,0,0,2,0],[0,0,2,2,2,2],[0,2,0,0,0,2],
 [1,0,1,1,2,1],[0,1,1,1,1,2],[1,1,0,0,1,1],[1,1,1,1,0,0]
];
const basis=[one,A,B,C,h12,h23,...[A,B,C].map(p=>plus(times(p,p),pol(-1))),
 plus(sc(times(A,B),2),sc(h12,-1)),plus(sc(times(B,C),2),sc(h23,-1)),times(A,C),h123];
const weight=[3,3,1,1,1,1],dot=(x,y)=>x.reduce((s,a,i)=>s+a*y[i],0);
const allowed=(x,y,z)=>(x+y+z)%2===0&&2*Math.max(x,y,z)<=x+y+z;
function verifyGrades(){
 const slots=Array.from({length:9},(_,i)=>i), xs=[];
 for(const a of slots)for(const b of slots)for(const u of slots)for(const w of slots)for(const c of slots)for(const d of slots){
  if(3*a+3*b+u+w+c+d>8)continue;
  if(allowed(a,u,c)&&allowed(a,w,c)&&allowed(b,u,d)&&allowed(b,w,d))xs.push([a,b,u,w,c,d].join(','));
 }
 assert.deepEqual(xs.sort(),labels.map(a=>a.join(',')).sort());return xs.length;
}
const df=e=>{let x=1;for(let i=e-1;i>0;i-=2)x*=i;return x;};
function mom(a,b,c,d){
 if((a|b|c|d)&1)return 0;let z=1;
 for(let j=0;j<(a+b+c+d)/2;j++)z*=4+2*j;
 return df(a)*df(b)*df(c)*df(d)/z;
}
function integral(p) {
 let out=0;
 for(const [k,v] of p){
  if(v===0)continue;
  const e=powers.map(m=>Math.floor(k/m)%16);
  out+=v*mom(...e.slice(0,4))*mom(...e.slice(4,8))*mom(...e.slice(8,12));
 }
 return out;
}
const near=(a,b,t=1e-11)=>assert.ok(Math.abs(a-b)<=t, [a,b,t].join(' vs '));
let pairs=0;
for(let i=0;i<n;i++)for(let j=0;j<n;j++){
 near(integral(times(basis[i],basis[j])),i===j?(i===9||i===10?3:1):0);pairs++;
}
for(let b=1;b<=3;b++){
 near(integral(times(v,times(basis[4],basis[b]))),[1/4,1/4,0][b-1]);
 near(integral(times(v,times(basis[5],basis[b]))),[0,1/4,1/4][b-1]);
 near(integral(times(v,times(basis[9],basis[b]))),[3/4,3/4,0][b-1]);
 near(integral(times(v,times(basis[10],basis[b]))),[0,3/4,3/4][b-1]);
 near(integral(times(v,times(basis[11],basis[b]))),[1/2,0,1/2][b-1]);
 near(integral(times(v,times(basis[12],basis[b]))),0);
 near(integral(times(sc(times(v,v),1/2),times(basis[12],basis[b]))),1/16);
}
const mx=[[1,1,0],[1,2,1],[0,1,1]], a0=[1,-1,1].map(v=>v/Math.sqrt(3)), a3=[1,2,1].map(v=>v/Math.sqrt(6));
const ones=[1,1,1], mv=(m,x)=>m.map(y=>dot(x,y));near(dot(mv(mx,a0),mv(mx,a0)),0);near(dot(mv(mx,a3),a3),3);
near(dot(ones,a0)*dot(ones,a3),4/(3*Math.sqrt(2)));
const quadr=new Map();
function tilt(a,b,c,d,t,order=0){
 const k=[a,b,c,d,t,order].join(','); if(quadr.has(k))return quadr.get(k);
 let out=0, coef=1;for(let m=0;m<22;m++){out+=coef*mom(a+m+order,b,c,d);coef*=t/(m+1);}
 quadr.set(k,out);return out;
}
function tilts(p,t,der=0){
 let out=0;
 for(const [k,v] of p){
  if(v===0)continue;
  const e=powers.map(m=>Math.floor(k/m)%16), h=[e.slice(0,4),e.slice(4,8),e.slice(8,12)];
  if(der){for(let s=0;s<3;s++)out+=v*h.map((a,j)=>tilt(...a,t,s===j?1:0)).reduce((z,a)=>z*a,1);}
  else out+=v*h.map(a=>tilt(...a,t)).reduce((z,a)=>z*a,1);
 }
 return out;
}
function bess(j,t){
 let z=1;for(let k=1;k<=j;k++)z*=t/(2*k);
 let sum=z,dm=j*z;
 for(let k=1;k<18;k++){z*=t*t/(4*k*(j+k));sum+=z;dm+=(j+2*k)*z;}
 return [sum,dm/sum];
}
const eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:0));
function eigen(a){
 const q=eye(a.length); a=a.map(x=>x.slice());
 for(let k=0;k<3500;k++){
  let p=0,r=1,m=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(a[i][j])>m){m=Math.abs(a[i][j]);p=i;r=j;}
  if(m<1e-26) break;
  const x=a[p][p],y=a[r][r],z=a[p][r];
  const tau=(y-x)/(2*z), c0=Math.sign(tau||1)/(Math.abs(tau)+Math.hypot(1,tau)),c=1/Math.hypot(1,c0),s=c*c0;
  for(let i=0;i<n;i++){
   if(i!==p&&i!==r){const g=a[i][p],h=a[i][r];a[i][p]=a[p][i]=c*g-s*h;a[i][r]=a[r][i]=s*g+c*h;}
   const g=q[i][p],h=q[i][r];q[i][p]=c*g-s*h;q[i][r]=s*g+c*h;
  }
  a[p][p]=x-c0*z;a[r][r]=y+c0*z;a[p][r]=a[r][p]=0;
 }
 return a.map((x,i)=>({z:x[i],u:q.map(y=>y[i])})).sort((a,b)=>b.z-a.z);
}
function fixture(t,xi=1,keepOuter=true){
 quadr.clear();const u=xi*t;
 const b=[0,1,2].map(j=>bess(j+1,t)),k=labels.map(a=>a.reduce((s,j,i)=>s*(b[j][0]/b[0][0])**weight[i],1)),
 dk=labels.map(a=>a.reduce((s,j,i)=>s+weight[i]*(b[j][1]-b[0][1]),0));
 const x=Array.from({length:n},()=>Array(n)), sx=x.map(a=>a.slice()), tx=x.map(a=>a.slice());
 for(let i=0;i<n;i++)for(let j=0;j<=i;j++){
  const poly=times(basis[i],basis[j]), norm=Math.sqrt((i===9||i===10?3:1)*(j===9||j===10?3:1));
  const f=Math.sqrt(k[i]*k[j])/norm;
  const mask=keepOuter||i===j||(i!==12&&j!==12)?1:0;
  x[i][j]=x[j][i]=mask*f*tilts(poly,u);sx[i][j]=sx[j][i]=mask*f*u*tilts(poly,u,1);
  tx[i][j]=tx[j][i]=x[i][j]*((dk[i]+dk[j])/2-dk[1]); // exact scalar subtraction, irrelevant across levels
 }
 const z=eigen(x);
 const [hi,lo]=[z[1],z[3]];
 for(const [w,a] of [[hi,a3],[lo,a0]])if(dot(w.u.slice(1,4),a)<0)w.u=w.u.map(x=>-x);
 assert.ok(dot(hi.u.slice(1,4),a3)>.994&&dot(lo.u.slice(1,4),a0)>.994,'wrong parity or branch');
 const rs=dot(hi.u,mv(sx,lo.u))/Math.sqrt(hi.z*lo.z);
 const rt=dot(hi.u,mv(tx,lo.u))/Math.sqrt(hi.z*lo.z);
 return {t,xi,frequency:Math.log(hi.z/lo.z)/t**4,scalar_sum:(rt+rs)/t**8,scalar_diff:(rt-rs)/t**8};
}
const rows=[.44,.35,.27,.21,.16].map(t=>fixture(t));
const expected=1/(12288*Math.sqrt(2));
assert.ok(rows.every(x=>x.frequency>0&&Number.isFinite(x.scalar_sum)));
assert.ok(Math.abs(rows.at(-1).frequency/(3/256)-1)<.08);
assert.ok(Math.abs(rows.at(-1).scalar_sum/expected-1)<.22);
assert.ok(Math.abs(rows.at(-1).scalar_diff)<.20*expected);
const xiRows=[.75,1.25].map(xi=>fixture(.21,xi));
for(const x of xiRows){
 assert.ok(Math.abs(x.frequency/(3/256*x.xi**2)-1)<.08);
 assert.ok(Math.abs(x.scalar_sum/(expected*x.xi**4)-1)<.22);
}
const outerMasked=[.27,.21,.16].map(t=>fixture(t,1,false));
assert.ok(outerMasked.every(x=>Math.abs(x.scalar_sum)<.15*expected));
assert.ok(Math.abs(outerMasked.at(-1).scalar_sum)<Math.abs(outerMasked[0].scalar_sum));
console.log(JSON.stringify({labels:verifyGrades(),haarGramEntries:pairs,expected,rows,xiRows,outerMasked}));
