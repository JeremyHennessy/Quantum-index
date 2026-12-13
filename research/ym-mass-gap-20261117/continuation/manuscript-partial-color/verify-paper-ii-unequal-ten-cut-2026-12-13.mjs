
const ck=(v,msg)=>{if(!v)throw Error(msg);};
const E=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);const edge=(i,j)=>E.findIndex(([a,b])=>a===i&&b===j);
function webs(deg){
 const out=[];
 function go(i,stack,w){
  if(i===6){if(stack.length===0)out.push(w);return;}
  for(let k=0;k<=Math.min(deg[i],stack.length);k++){
   const p=stack.slice(),v=w.slice();for(let j=0;j<k;j++)v[edge(p.pop(),i)]++;
   for(let j=k;j<deg[i];j++)p.push(i);
   if(p.length<=deg.slice(i+1).reduce((a,b)=>a+b,0))go(i+1,p,v);
  }
 }go(0,[],new Uint8Array(15));return out;
}

const cuts=[0,1].flatMap(i=>[2,3,4,5].map(j=>edge(i,j))).concat(edge(0,1),edge(2,3)).sort((a,b)=>a-b);
const dis=(i,j)=>!E[i].some(k=>E[j].includes(k));
const P=[[[]],cuts.map(x=>[x]),[],[]];
for(const i of cuts)for(const j of cuts)if(i<j&&dis(i,j)){P[2].push([i,j]);for(const k of cuts)if(j<k&&dis(i,k)&&dis(j,k))P[3].push([i,j,k]);}
ck(P.map(l=>l.length).join()==="1,10,17,2","actual matching face counts");
const parity=n=>(n&1)?-1:1;
const perm=Array.from({length:8},(_,g)=>Array.from({length:6},(_,i)=>i^((g>>(i>>1))&1)));
const signs=Array.from({length:8},(_,s)=>Array.from({length:8},(_,g)=>parity((s&g).toString(2).split("1").length-1)));
function family(n,q,d){
 ck(d>=0&&d<=q&&q>=1&&n>=Math.max(6*q+4*d+2,5*q+4),"scope");
 const a=[n-d,n-d,n,n,n+d,n+d];
 const m=E.map(([i,j])=>Math.ceil((a[i]+a[j]-2*q)/2));
 return {n,q,d,a,m};
}
const onEdge=(g,e)=>{const [i,j]=E[e].map(x=>g[x]);return [edge(Math.min(i,j),Math.max(i,j)),i>j?1:0];};
function matchSign(g,es,m){
 const pe=es.map(e=>onEdge(g,e));
 if(pe.map(x=>x[0]).sort((a,b)=>a-b).join()!==es.join())return 0;
 let sign=pe.reduce((v,[e,n])=>v*parity(n*m[e]),1);
 pe.forEach(([x],i)=>{for(let j=0;j<i;j++)if(pe[j][0]>x)sign=-sign;});return sign;
}
function residual(a,m,edges){const b=a.slice();for(const e of edges)for(const i of E[e])b[i]-=m[e];return b;}
function trace(g,deg){
 const seen=new Set();let v=new Map([[0,1]]);
 for(let i=0;i<6;i++)if(!seen.has(i)){
  let j=i,s=0;do{ck(deg[i]===deg[j],"stabilized residual labels");seen.add(j);s++;j=g[j];}while(j!==i);
  const out=new Map();for(let t=-deg[i];t<=deg[i];t+=2)for(const [k,a] of v){const w=k+s*t;out.set(w,(out.get(w)||0)+a);}
  v=out;
 }return (v.get(0)||0)-(v.get(2)||0);
}
function chain(g,A,m){return P.reduce((sum,pack,j)=>sum+parity(j)*pack.reduce((s,w)=>{
 const v=matchSign(g,w,m);return s+(v?v*trace(g,residual(A,m,w)):0);
},0),0);}
function trian(a){
 const pairs=[[0,1],[2,3],[4,5]].map(([i,j])=>[Math.abs(a[i]-a[j]),a[i]+a[j]]);
 let tot=0;for(let i=pairs[0][0];i<=pairs[0][1];i+=2)for(let j=pairs[1][0];j<=pairs[1][1];j+=2){
  let l=Math.max(pairs[2][0],Math.abs(i-j)), h=Math.min(pairs[2][1],i+j);
  l+=(l-pairs[2][0])&1;if(l<=h)tot+=1+Math.floor((h-l)/2);
 }return tot;
}
function nums(a, t0=null){
 const T=a.reduce((s,x)=>s+x,0)/2;
 let u=0,v=0,w=0;
 for(let bits=0;bits<64;bits++){
  let c=T,j=0;
  for(let i=0;i<6;i++)if((bits>>i)&1){c-=a[i];j++;}
  if(c>0){
   u+=parity(j)*(10-4*j)*c**3;
   v+=parity(j)*c**4;
   if(t0){const x=c*t0-j;if(x>=0)w+=parity(j)*((x+1)*(x+2)*(x+3)*(x+4)/24);}
  }
 }
 ck(v===0,"quartic cancellation");return [u,w];
}
const scaling=[];
for(const d of [0,2]){
 const a=[40-d,40-d,40,40,40+d,40+d],m=E.map(([i,j])=>(a[i]+a[j]-10)/2);
 const T=P.map(l=>l.reduce((s,e)=>s+nums(residual(a,m,e))[0],0));
 const N=T.reduce((s,v,i)=>s+parity(i)*v,0);
 ck(T.join()=== (d?"760640,203936,25040,1720":"768000,225000,34000,3000"),"exact cubic leading coefficients");
 ck(N=== (d?580024:574000),"exact survivor coefficient");
 for(let t=1;t<=8;t++)for(const pack of P)for(const es of pack){
  const f=residual(a,m,es),b=f.map(x=>x*t);
  ck(trian(b)===nums(f,t)[1],"independent Clebsch triangle vs bounded-weight count");
 }
 scaling.push({d,cubic24:T,survivors24:N});
}

const baseRay=[40,40,40,40,40,40],slopes=[-1,-1,0,0,1,1];
const polys=P.map(pack=>{const out=[0,0,0,0];for(const es of pack){
 const a=baseRay.slice(),b=slopes.slice();
 for(const e of es){const [i,j]=E[e],m0=(baseRay[i]+baseRay[j]-10)/2,m1=(slopes[i]+slopes[j])/2;
  a[i]-=m0;a[j]-=m0;b[i]-=m1;b[j]-=m1;
 }
 ck(b.reduce((s,x)=>s+Math.abs(x),0)<=4,"no new sign wall");
 let th=a.reduce((s,z)=>s+z,0)/2,wd=b.reduce((s,z)=>s+z,0)/2;
 for(let S=0;S<64;S++){
  let A=th,B=wd,j=0;for(let i=0;i<6;i++)if(S>>i&1){A-=a[i];B-=b[i];j++;}
  ck(A%5===0&&Math.abs(B)<=2,"positive-part support constant on open ray");
  if(A+B<=0)continue;
  const c=parity(j)*(10-4*j);
  [A**3,3*A*A*B,3*A*B*B,B**3].forEach((x,i)=>out[i]+=c*x);
 }
}return out;});
ck(JSON.stringify(polys)===JSON.stringify([[768000,0,-1920,40],[225000,900,-6240,262],[34000,0,-3000,380],[3000,0,-480,80]]),"exact Ray polynomials");
const survPoly=polys[0].map((_,i)=>polys.reduce((z,v,j)=>z+parity(j)*v[i],0));
ck(survPoly.join()==="574000,-900,1800,78","surviving cubic polynomial");
const red=(a,b)=>b?red(b,a%b):Math.abs(a);
const rayRatios=[[0,1],[1,4],[1,1],[2,1]].map(([i,j])=>{
 const evaluate=c=>c.reduce((z,x,k)=>z+x*i**k*j**(3-k),0);
 const a=evaluate(survPoly),b=evaluate(polys[0]),d=red(a,b);return [a/d,b/d];
});
ck(JSON.stringify(rayRatios)===JSON.stringify([[287,384],[18364439,24572180],[287489,383060],[72503,95080]]),"exact reduced fractions");

let marginChecks=0;
for(let q=1;q<=60;q++)for(let d=0;d<=q;d++){
 const n=Math.max(6*q+4*d+2,5*q+4),{a,m}=family(n,q,d),s0=q+1-Math.ceil(d/2),s1=q+1-d,e=n-d+1-2*s0-2*s1;
 ck(e>q+d&&n-d-s0>=q+2*s0&&q-2*d<=s1&&2*m[edge(0,4)]>n-d+q&&2*s1-2<n-d-q&&m[edge(0,1)]>=4*s0&&a[0]+1>=3*(2*q+d+1),"exact underlying unequal proof margins");
 marginChecks++;
}
const {a,m}=family(12,1,1);
const eig=t=>signs.map(s=>s.reduce((n,v,j)=>n+t[j]*v,0)/8);
const ambG=perm.map(g=>trace(g,a)), survG=perm.map(g=>chain(g,a,m));
const cutRank=ambG.map((v,i)=>v-survG[i]), predicted=eig(cutRank), survivor=eig(survG);
ck(predicted.every(Number.isSafeInteger)&&survivor.every(Number.isSafeInteger),"finite virtual character integral");
console.log(JSON.stringify({phase:"analytic and independent triangle",scaling,rayRatios,marginChecks,ambG,survG,predicted,survivor}));

const p=65521,b=3*Math.max(...a)+1,mp=x=>{let y=x%p;return y<0?y+p:y;};
const inv=x=>{let r=1;for(let i=p-2;i;i>>=1,x=x*x%p)if(i&1)r=r*x%p;return r;};
const frame=[[0,null],[null,0],[0,0],[0,1],[0,b],[0,b*b]];
const bp=E.map(([i,j])=>{
 const [u,v]=frame[i],[s,t]=frame[j], M=new Map();
 if(u!==null&&t!==null)M.set(u+t,1);
 if(v!==null&&s!==null)M.set(v+s,mp((M.get(v+s)||0)-1));
 return Array.from(M).filter(e=>e[1]);
});
const action=perm.map(g=>E.map((_,i)=>onEdge(g,i)));
function coeff(w){
 let v=new Map([[0,1]]);
 for(let j=0;j<w.length;j++)for(let s=0;s<w[j];s++){
  const u=new Map();for(const [i,x] of v)for(const [e,y] of bp[j]){const k=i+e,c=mp((u.get(k)||0)+x*y);if(c)u.set(k,c);else u.delete(k);}v=u;
 }return v;
}
const cols=cuts.flatMap(e=>{const deg=residual(a,m,[e]),v=webs(deg);ck(v.length===trian(deg),"independent residual bracket and fusion dimensions");for(const w of v)w[e]+=m[e];return v;});
const pi=signs.map(()=>new Map()), orbitKeys=new Set();
for(const w of cols){
 const o=action.map(act=>{const k=new Uint8Array(15);let s=1;
  act.forEach(([e,r],j)=>{k[e]=w[j];if(r)s*=parity(w[j]);});return[k,s];});
 const key=o.map(([k])=>k.join(",")).sort()[0];if(orbitKeys.has(key))continue;orbitKeys.add(key);
 const v=o.map(([k,s])=>[coeff(k),s]);
 for(const [g,ch] of signs.entries()){
  const z0=new Map(),P=pi[g];v.forEach(([row,s],i)=>{for(const [j,a0] of row){const x=mp((z0.get(j)||0)+s*ch[i]*a0);if(x)z0.set(j,x);else z0.delete(j);}});
  while(z0.size){let l=-1;for(const k of z0.keys())if(k>l)l=k;const a0=z0.get(l), row=P.get(l);
   if(!row){const d=inv(a0);ck(d*a0%p===1,"prime inverse");for(const [k,x] of z0)z0.set(k,d*x%p);P.set(l,z0);break;}
   for(const [k,x] of row){const c=mp((z0.get(k)||0)-a0*x);if(c)z0.set(k,c);else z0.delete(k);}
  }
 }
}
const got=pi.map(v=>v.size);ck(got.join()===predicted.join(),"independent literal eight-sector ranks");
console.log(JSON.stringify({oddMismatchFixture:{labels:a,K:2,cols:cols.length,orbits:orbitKeys.size,cutRank:got,survivor},marginChecks,triangleChecks:2*8*P.flat().length}));
