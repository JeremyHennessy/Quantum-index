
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

const cuts=[0,1].flatMap(i=>[2,3,4,5].map(j=>edge(i,j))).concat(edge(0,1),edge(2,3),edge(2,4)).sort((a,b)=>a-b);
const dis=(i,j)=>!E[i].some(k=>E[j].includes(k));
const P=[[[]],cuts.map(x=>[x]),[],[]];
for(const i of cuts)for(const j of cuts)if(i<j&&dis(i,j)){P[2].push([i,j]);for(const k of cuts)if(j<k&&dis(i,k)&&dis(j,k))P[3].push([i,j,k]);}
ck(P.map(l=>l.length).join()==="1,11,22,4","actual matching face counts");
const parity=n=>(n&1)?-1:1;
const perm=[[0,1,2,3,4,5],[1,0,2,3,4,5],[0,1,2,4,3,5],[1,0,2,4,3,5]];
const signs=Array.from({length:4},(_,s)=>Array.from({length:4},(_,g)=>parity((s&g).toString(2).split("1").length-1)));
function family(n,q,d){
 ck(d>=0&&d<=q&&q>=1&&n>=Math.max(7*q+6-2*d,6*q+d+2,8*q+5-4*d),"scope");
 const a=[n,n,n+2*d,n,n,n];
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
 const a=[40,40,40+2*d,40,40,40],m=E.map(([i,j])=>(a[i]+a[j]-10)/2);
 const T=P.map(l=>l.reduce((s,e)=>s+nums(residual(a,m,e))[0],0));
 const N=T.reduce((s,v,i)=>s+parity(i)*v,0);
 for(let t=1;t<=8;t++)for(const pack of P)for(const es of pack){
  const f=residual(a,m,es),b=f.map(x=>x*t);
  ck(trian(b)===nums(f,t)[1],"independent Clebsch triangle vs bounded-weight count");
 }
 scaling.push({d,cubic24:T,survivors24:N});
}

const baseRay=[40,40,40,40,40,40],slopes=[0,0,2,0,0,0];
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
const survPoly=polys[0].map((_,i)=>polys.reduce((z,v,j)=>z+parity(j)*v[i],0));
const red=(a,b)=>b?red(b,a%b):Math.abs(a);
const rayRatios=[[0,1],[1,4],[1,1],[2,1]].map(([i,j])=>{
 const evaluate=c=>c.reduce((z,x,k)=>z+x*i**k*j**(3-k),0);
 const a=evaluate(survPoly),b=evaluate(polys[0]),d=red(a,b);return [a/d,b/d];
});

let marginChecks=0,quarterOffsets=0;
for(let q=1;q<=60;q++)for(let d=0;d<=q;d++){
 const n=Math.max(7*q+6-2*d,6*q+d+2),s=q+1,A=s-d,m=n-q,p=m+d,t=q;
 ck(n+1-(3*s+A)>q+d && n-3*s>=q+d+2*A && n-2*s>=q-d+2*s && q+d+2*A<p,"external moving-degree and star tests");
 ck(2*s-2<m && 2*m>n+q && q<=s && p-3*s>q+d && m-(2*s+A)>q+t,"corner and reassignment margins");
 ck(n<2*m-s && n+q-d+2*t<2*m-s,"actual four-spoke lifted collision bounds");
 ck(m>=2*(3*s-d) && m>=4*s && n+2*d+1>=3*(2*q+d+1) && n+1>=3*(2*q+1),"central extreme and three-jet margins");
 const lo=p-2*A-1,hi=2*q+3*s-d;
 ck(Math.max(0,hi-lo-1)===Math.max(0,8*q+5-n-4*d),"actual unpaid width");
 for(let rho=0;rho<8;rho++)if(8*q+rho>=n && d>=2){ck(8*q+rho+4*d>=8*q+5,"all quarter offsets with shared lift");quarterOffsets++}
 marginChecks++;
}
const {a,m}=family(11,1,1);
const eig=t=>signs.map(s=>s.reduce((n,v,j)=>n+t[j]*v,0)/4);
const ambG=perm.map(g=>trace(g,a)), survG=perm.map(g=>chain(g,a,m));
const cutRank=ambG.map((v,i)=>v-survG[i]), predicted=eig(cutRank), survivor=eig(survG);
ck(predicted.every(Number.isSafeInteger)&&survivor.every(Number.isSafeInteger),"finite virtual character integral");
console.log(JSON.stringify({phase:"analytic and independent triangle",scaling,rayRatios,polys,survPoly,marginChecks,ambG,survG,predicted,survivor}));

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
const got=pi.map(v=>v.size);ck(got.join()===predicted.join(),"independent literal four-sector ranks");
console.log(JSON.stringify({unequalSharedLeafFixture:{labels:a,K:2,cols:cols.length,orbits:orbitKeys.size,cutRank:got,survivor},marginChecks,triangleChecks:2*8*P.flat().length}));

// Direct expansion of the powered coefficient map with b=d=e0,c=e1.
// All positive powers remain at the original grade; no collision rank assumed.
const M=mp,iv=inv;
function powered(n,q,d){
 const s=q+1,m=n-q,P=m+d,A=s-d,lo=s+d,ot=3*s-d,k=n-4*s+d;
 const F=[1],I=[1];
 for(let j=1;j<=n;j++){F[j]=F[j-1]*j%p;I[j]=iv(F[j]);}
 const C=(a,b)=>b<0||b>a?0:F[a]*I[b]%p*I[a-b]%p;
 let cols=0,rank=0;const bad=[];
 for(let w=lo;w<=P-1+2*q;w++){
  const row=[];for(let ap=ot;ap<P;ap++){const L=w+m-2*s-ap;
   for(let x=Math.max(0,L-k);x<=Math.min(k,L);x++)row.push([ap,x,L-x]);}
  const piv=new Map();let cw=0;
  for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
   const r=w-i-j;if(r<lo||r>=P)continue;cw++;cols++;
   const v=Int32Array.from(row,([ap,x,y])=>{
    const D=ap-r;if(D<0||D>2*A)return 0;
    let z=0;for(let h=Math.max(0,D-A);h<=Math.min(A,D);h++){
     const X=x+s+h,Y=y+s+D-h,t=X-i;
     const b=C(m,t)*C(A,h)%p*C(A,D-h)%p*F[X]%p*F[n-X]%p*F[Y]%p*F[n-Y]%p;
     z=M(z+(t%2?-b:b));
    }
    return z;
   });
   for(let l=0;l<v.length;l++){
    const a=v[l];if(!a)continue;const pp=piv.get(l);
    if(pp){for(let h=l;h<v.length;h++)v[h]=M(v[h]-a*pp[h]);}
    else{const d=iv(a);ck(d*a%p===1,"modular inverse");for(let h=l;h<v.length;h++)v[h]=v[h]*d%p;piv.set(l,v);break;}
   }
  }
  rank+=piv.size;if(cw!==piv.size)bad.push([w,cw-piv.size]);
 }
 return {n,q,d,cols,rank,bad};
}
const powers=[];
for(let q=1;q<=7;q++)for(const d of new Set([0,1,Math.min(2,q),q])){
 const floor=Math.max(7*q+6-2*d,6*q+d+2);
 for(const n of new Set([floor,Math.max(floor,8*q+5-4*d)])){
  const r=powered(n,q,d),s=q+1,m=n-q,A=s-d,P=m+d,h=Math.max(0,8*q+5-n-4*d);
  ck(r.cols===Math.max(0,n-2*q-1)*(q+1)**2,"native coefficient ring length");
  ck(r.bad.every(([w])=>w>=P-2*A&&w<2*q+3*s-d),"deficit confined to predicted interval");
  ck(r.cols-r.rank<=h*(q+1)**2,"rank bound");
  if(h===0)ck(r.cols===r.rank,"zero-debit native polarized rows");
  powers.push(r);
 }
}
const polyProduct=(a,b)=>{const p=new Array(a.length+b.length-1).fill(0);for(let j=0;j<a.length;j++)for(let k=0;k<b.length;k++)p[j+k]+=a[j]*b[k];return p;};
const primeDiff=a=>a.slice(1).map((x,j)=>(j+1)*x);
const dex=polyProduct(primeDiff(survPoly),polys[0]).map((x,i)=>x-polyProduct(survPoly,primeDiff(polys[0]))[i]);
ck(JSON.stringify(polys)===JSON.stringify([[768000,19200,-1440,16],[247500,2100,-5100,132],[44000,0,-2640,200],[6000,0,-480,48]]),"shared endpoint proof coefficients");
ck(survPoly.join()==="558500,17100,1500,36" && rayRatios[0].join()==="1117,1536" && rayRatios[3].join()==="149747,200192","actual shared-endpoint ray ratios");
ck(dex.join()==="2409600000,3912480000,109560000,835200,-75840,0"&&dex[3]+2*dex[4]>0,"strictly increasing ratio");
console.log(JSON.stringify({phase:"direct powered specialization",quarterOffsets,poweredCases:powers.length,totalCols:powers.reduce((a,b)=>a+b.cols,0),totalRank:powers.reduce((a,b)=>a+b.rank,0),debitControls:powers.filter(x=>x.bad.length),derivativeNumerator:dex}));
