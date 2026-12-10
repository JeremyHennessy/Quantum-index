import assert from 'node:assert/strict';
// Geometry from the literal parity mask; test distinct six incident selected raw links.
const mask=new Set(["0/1","2/6","3/11","4/12","5/7","8/10","9/13","14/15"]), L=4;
const parity=x=>x.reduce((s,y,i)=>s+((y%2)<<i),0);
const shift=(x,i)=>x.map((y,j)=>(y+ +(i===j))%L);
const raw=(x,i)=>x.join("")+":"+i;
const sel=(x,i)=>{const a=parity(x),b=a^(1<<i);return mask.has([Math.min(a,b),Math.max(a,b)].join("/"));};
const vertices=Array.from({length:L**4},(_,k)=>[k%4,(k>>2)%4,(k>>4)%4,(k>>6)%4]);
const links=new Map();let exact=0,num=0,example=null;
for(const x of vertices)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const cycle=[[x,i],[shift(x,i),j],[shift(x,j),i],[x,j]], hit=cycle.filter(([y,k])=>sel(y,k));
  assert.equal(hit.length,1);exact++;
  const [hx,hi]=hit[0], key=raw(hx,hi);
  for(const [y,k] of cycle)if(!sel(y,k)){
    const rid=raw(y,k);if(!links.has(rid))links.set(rid,[]);
    links.get(rid).push({key,hi,temporal:i===0});
  }
}
for(const [rid,sites] of links){
  assert.equal(sites.length,6);assert.equal(new Set(sites.map(t=>t.key)).size,6);exact+=2;
  if(rid.endsWith(":1")){
    assert.equal(sites.filter(t=>t.temporal).length,2);exact++;
    if(rid==='1000:1')example=sites;
  }
}
const d=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0), norm=x=>d(x,x), av=x=>[0,1,2].map(i=>x.reduce((s,z)=>s+z[i],0)/x.length);
for(let k=0;k<2048;k++){
 const b=Array.from({length:5},(_,i)=>[0,1,2].map(j=>(k*(i+3)*(j+7)+i-j+2*k*k)%13-6));
 const u=[k%17-8,k%11-5,k%7-3], a=Array.from({length:6},(_,i)=>(k*(i+1)+i*i)%9-4);
 // multiply by 36 to remove centering denominators; test exact discrete second differences.
 const calc=z=>{const Y=[...b,z], S=[0,1,2].map(i=>Y.reduce((x,y)=>x+y[i],0));return Y.reduce((p,y,i)=>p+a[i]*norm(y.map((x,j)=>6*x-S[j])),0);};
 const centered=[...b,u], m=av(centered);
 for(const v of [[1,0,0],[0,1,1],[2,-1,3]]){
  const plus=u.map((x,i)=>x+v[i]),minus=u.map((x,i)=>x-v[i]), qnum=25*a[5]+a.slice(0,5).reduce((p,x)=>p+x,0);
  assert.equal(calc(plus)+calc(minus)-2*calc(u),2*qnum*norm(v));exact++;
  // The conditional potential uses unweighted complete six-staple loops.
  const lhs=centered.reduce((s,x)=>s+norm(x.map((y,i)=>y-m[i])),0);
  const mb=av(b),rhs=b.reduce((s,x)=>s+norm(x.map((y,i)=>y-mb[i])),0)+(5/6)*norm(u.map((x,i)=>x-mb[i]));
  assert.ok(Math.abs(lhs-rhs)<1e-9);num++;
 }
}
// Independent compact one-dimensional integration at the exact all-identity exterior.
function simpson(f,N,M){let s=0, step=M/N;for(let k=0;k<=N;k++)s+=(k===0||k===N?1:k%2?4:2)*f(k*step);return s*step/3;}
function radial(x) {
 const f=t=>2*t*t*Math.exp(-t*t)*Math.sqrt(Math.max(0,1-t*t/(2*x)));
 const z=simpson(f,180,8), y=simpson(t=>t*t*f(t),180,8);
 return {log:x-1.5*Math.log(x)+Math.log(z),mean:1-y/(x*z)};
}
const unit=x=>Math.sqrt(x), sample=[];
for(const beta of [24,64,192,768]) {
 const B=radial(6*beta).log;
 const all=[];
 for(let k=0;k<=1200;k++){
   const s=5*k/1200,h=s*s/beta,R=unit(36-10*h), Q=radial(beta*R);
   const w=(k===0||k===1200?1:k%2?4:2)*s*s*Math.sqrt(1-h/2)*Math.exp(6*(Q.log-B));
   const score=(A,S)=>beta*(A+S-Q.mean*(5*S+A+(S+5*A)*(1-h))/R);
   all.push([w,score(1,5),score(-1,-1),score(1,-3)]); // uniform; spatial hit of spatial star; temporal hit of spatial star
 }
 const avg=f=>all.reduce((z,r)=>z+r[0]*f(r),0)/all.reduce((z,r)=>z+r[0],0);
 const cov=(a,b)=>avg(r=>r[a]*r[b])-avg(r=>r[a])*avg(r=>r[b]);
 const limUU=1/24,limTS=-13/360;
 assert.ok(cov(1,2)<0&&cov(1,1)>0);num++;
 assert.ok(Math.abs(cov(1,1)-limUU)<0.04/beta);num++;
 assert.ok(Math.abs(cov(1,2)-limTS)<0.04/beta);num++;
 sample.push({beta,uniform:cov(1,1),mixed:cov(1,2),limUU,limTS});
}
assert.ok(example.some(x=>x.key==='1010:1'&&x.hi===1&&x.temporal===false));assert.ok(example.some(x=>x.key==='0000:0'&&x.hi===0&&x.temporal===true));exact+=2;
console.log(JSON.stringify({exact,num,example,sample}));
