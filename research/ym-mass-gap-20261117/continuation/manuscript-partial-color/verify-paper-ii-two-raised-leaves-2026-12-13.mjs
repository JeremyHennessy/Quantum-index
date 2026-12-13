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
function family(n,q,d,e){
 ck(d>=0&&d<=q&&e>=0&&e<=q&&q>=1&&n>=Math.max(7*q+6-2*d,6*q+Math.max(d,e)+4,8*q+5-4*d),"scope");
 const a=[n,n,n+2*d,n,n,n+2*e];
 const m=E.map(([i,j])=>Math.ceil((a[i]+a[j]-2*q)/2));
 return {n,q,d,e,a,m};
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

const origin=Array(6).fill(40),alpha=[0,0,2,0,0,0],eta=[0,0,0,0,0,2];
const poly=P.map((pack,sz)=>{
 const L=new Map();
 for(const es of pack){
  const c=residual(origin,E.map(([i,j])=>(origin[i]+origin[j]-10)/2),es),a=residual(alpha,E.map(([i,j])=>(alpha[i]+alpha[j])/2),es),b=residual(eta,E.map(([i,j])=>(eta[i]+eta[j])/2),es);
  for(let J=0;J<64;J++){
   const ds=[c,a,b].map(xs=>xs.reduce((s,x,i)=>s+(((J>>i)&1)?-x:x),0)/2);
   const k=J.toString(2).split("1").length-1,key=ds.join(",");
   L.set(key,(L.get(key)||0)+parity(k)*(10-4*k));
  }
 }
 const Q=Array(11).fill(0);let rev=0;
 for(const [k,l] of L){
  if(!l)continue;
  const [c,a,b]=k.split(",").map(Number),lo=c+2*Math.min(0,a)+2*Math.min(0,b),hi=c+2*Math.max(0,a)+2*Math.max(0,b);
  if(lo<0&&hi>0){ck(c===0&&Math.abs(a)===1&&a+b===0,"exact chamber walls");if(a===1)Q[10]+=l;else rev+=l;continue;}
  if(hi<=0)continue;
  [c**3,3*c*c*a,3*c*c*b,3*c*a*a,6*c*a*b,3*c*b*b,a**3,3*a*a*b,3*a*b*b,b**3].forEach((x,i)=>Q[i]+=l*x);
 }
 ck(rev===Q[10],"two sides of the diagonal wall");return Q;
});
ck(JSON.stringify(poly)==="[[768000,19200,19200,-1440,960,-1440,4,12,12,4,12],[247500,2100,2700,-5100,600,-3540,56,120,144,56,76],[44000,0,0,-2640,480,-2640,96,240,240,120,104],[6000,0,0,-480,0,-480,32,48,48,32,16]]","complete two-parameter chamber coefficients");
const ep=poly[0].map((v,i)=>poly.reduce((z,p,j)=>z+parity(j)*p[i],0));
const e2=(v,d,e)=>[1,d,e,d*d,d*e,e*e,d**3,d*d*e,d*e*e,e**3,Math.abs(d-e)**3].reduce((z,x,i)=>z+v[i]*x,0);
let cubicChecks=0, triangleChecks=0;
for(let D=0;D<=8;D++)for(let R=0;R<=8;R++){
 const t=4,a=[40*t,40*t,40*t+2*D,40*t,40*t,40*t+2*R],m=E.map(([i,j])=>(a[i]+a[j]-10*t)/2);
 for(const [k,x] of P.entries()){
  let f=0;
  for(const es of x){
   const b=residual(a,m,es),u=nums(b,1);f+=u[0];
   if(D%4===0&&R%4===0){ck(trian(b)===u[1],"exact triangle vs bounded-weight count");triangleChecks++;}
  }
  ck(f===t**3*e2(poly[k],D/t,R/t),"positive-part cubic on both diagonal sides");cubicChecks++;
 }
}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const ratios=[[0,0],[2,0],[0,2],[2,2]].map(([d,e])=>{const a=e2(ep,d,e),b=e2(poly[0],d,e),k=gcd(a,b);return[a/k,b/k];});
ck(JSON.stringify(ratios)==="[[1117,1536],[149747,200192],[147935,200192],[159089,209344]]","both axes and double tall comparison");

let marginChecks=0,quarterOffsets=0,lowShiftCorrections=0;
for(let q=1;q<=38;q++)for(let d=0;d<=q;d++)for(let e=0;e<=q;e++){
 const n=Math.max(7*q+6-2*d,6*q+Math.max(d,e)+4),s=q+1,A=s-d,B=s-e,m=n-q,p=m+d,md=m+e,t=q-e;
 ck(n+1-(A+2*s+B)>Math.max(q+d,q+e) && n-(2*s+B)>=q+d+2*A && n-(s+B)>=q-d+2*s && q+d+2*A<p,"external star, divided raising and coprimeness");
 ck(2*s-2<n-q+e && 2*md>n+q+e && t<=s && p-(2*s+B)>q+d && m-(A+s+B)>q+t,"unequal corners and primitive reassignment");
 ck(n<2*m-B && n+2*e+q-d+2*t<2*md-s,"actual merged unequal degree");
 function rectangle(shift,lo,hi){
  ck(shift>=lo&&m-shift>=lo&&q+shift<=hi&&n-shift<=hi,"all consecutive minor rows fit");
 }
 rectangle(A+2*s,B,n-A-2*s); rectangle(A+s+B,s,n-A-s-B);
 rectangle(Math.max(s+B,s+A),s+A,n-s-B);
 if(e>d){ck(s+B<s+A,"old low shift not admissible");lowShiftCorrections++;}
 ck(n+2*d+1>=3*(2*q+d+1)&&n+2*e+1>=3*(2*q+e+1)&&n+1>=3*(2*q+1),"three matched jet margins");
 ck(Math.max(0,2*q+3*s-d-(p-2*A))===Math.max(0,8*q+5-n-4*d),"unpaid center weight");
 for(let rho=0;rho<8;rho++)if(8*q+rho>=n&&d>=2){ck(8*q+rho+4*d>=8*q+5,"zero debit quarter");quarterOffsets++;}
 marginChecks++;
}
const {a,m}=family(11,1,1,1);
const eig=t=>signs.map(s=>s.reduce((n,v,j)=>n+t[j]*v,0)/4);
const ambG=perm.map(g=>trace(g,a)), survG=perm.map(g=>chain(g,a,m));
const cutRank=ambG.map((v,i)=>v-survG[i]), predicted=eig(cutRank), survivor=eig(survG);
ck(predicted.every(Number.isSafeInteger)&&survivor.every(Number.isSafeInteger),"finite virtual character integral");
console.log(JSON.stringify({phase:"analytic and independent triangle",ratios,poly,ep,cubicChecks,triangleChecks,marginChecks,quarterOffsets,lowShiftCorrections,ambG,survG,predicted,survivor}));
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
console.log(JSON.stringify({twoRaisedLeavesFixture:{labels:a,K:2,cols:cols.length,orbits:orbitKeys.size,cutRank:got,survivor},marginChecks,triangleChecks}));

// Direct expansion of the powered coefficient map with b=d=e0,c=e1.
// All positive powers remain at the original grade; no collision rank assumed.
const M=mp,iv=inv;
function powered(n,q,d,e,dOnC=false){
 const s=q+1,m=n-q,P=m+d,A=s-d,lo=s+d,ot=3*s-d,k=n-4*s+d+e;
 const F=[1],I=[1];
 for(let j=1;j<=n;j++){F[j]=F[j-1]*j%p;I[j]=iv(F[j]);}
 const C=(a,b)=>b<0||b>a?0:F[a]*I[b]%p*I[a-b]%p;
 let cols=0,rank=0;const bad=[];
 for(let w=lo;w<=P-1+2*q;w++){
  const row=[];for(let ap=ot;ap<P;ap++){const first1=dOnC?2*s-e:s, L=w+m-2*first1-ap;
   for(let x=Math.max(0,L-k);x<=Math.min(k,L);x++)row.push([ap,x,L-x]);}
  const piv=new Map();let cw=0;
  for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
   const r=w-i-j;if(r<lo||r>=P)continue;cw++;cols++;
   const v=Int32Array.from(row,([ap,x,y])=>{
    const D=ap-r;if(D<0||D>2*A)return 0;
    let z=0;for(let h=Math.max(0,D-A);h<=Math.min(A,D);h++){
     const first1=dOnC?2*s-e:s, X=x+first1+h,Y=y+first1+D-h,t=X-i;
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
 return {n,q,d,e,cols,rank,bad};
}
const powers=[];
for(let q=1;q<=6;q++)for(const d of new Set([0,1,Math.min(2,q),q]))for(const e of new Set([0,1,q])){
 const floor=Math.max(7*q+6-2*d,6*q+Math.max(d,e)+4);
 for(const n of new Set([floor,Math.max(floor,8*q+5-4*d)])){
  const r=powered(n,q,d,e),s=q+1,m=n-q,A=s-d,P=m+d,h=Math.max(0,8*q+5-n-4*d);
  ck(r.cols===Math.max(0,n-2*q-1)*(q+1)**2,"native coefficient ring length");
  ck(r.bad.every(([w])=>w>=P-2*A&&w<2*q+3*s-d),"deficit confined to predicted interval");
  ck(r.cols-r.rank<=h*(q+1)**2,"rank bound");
  if(h===0)ck(r.cols===r.rank,"zero-debit native polarized rows");
  powers.push(r);
 }
}

console.log(JSON.stringify({phase:"direct powered specialization",poweredCases:powers.length,totalCols:powers.reduce((a,b)=>a+b.cols,0),totalRank:powers.reduce((a,b)=>a+b.rank,0),debitControls:powers.filter(x=>x.bad.length)}));

const alternate=[];for(const case0 of [[11,1,1,1],[18,2,2,2],[26,3,1,3],[26,3,3,1],[35,4,1,4],[35,4,4,1],[43,5,2,4],[43,5,4,2],[47,6,4,6]]){
 const z=powered(...case0,true);ck(z.cols===z.rank,"alternate d=c frame");alternate.push(z);
}
ck(alternate.reduce((s,x)=>s+x.cols,0)===6027,"alternate frame native column count");
console.log(JSON.stringify({phase:"alternate collision d=c rather than d=b",alternate}));
