// Exact finite quaternion and tangent checks: run with Node.js.
let L=4,V=L**3,dirs=[0,1,2];
const pos=(x,y,z)=>((x+L)%L)+L*((y+L)%L)+L*L*((z+L)%L);
const xyz=x=>[x%L,Math.floor(x/L)%L,Math.floor(x/L/L)];
function sh(x,mu,k=1){const d=xyz(x);d[mu]+=k;return pos(...d);}
const E=(x,mu)=>3*x+mu;
let faces=[];function geometry(){faces=[];for(let x=0;x<V;x++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)
 faces.push({x,i,j,edges:[[E(x,i),1],[E(sh(x,i),j),1],[E(sh(x,j),i),-1],[E(x,j),-1]]});}geometry();
function dots(a,mu,sin){const w=Array(3*V).fill(0),c=Array(3*V).fill(0);for(const p of faces){const f=sin(p.edges.reduce((z,[e,s])=>z+s*a[e],0));for(const [e,s] of p.edges)w[e]+=s*f;if(p.i===mu||p.j===mu){const u=p.i===mu?p.j:p.i;const low=E(p.x,u),high=E(sh(p.x,mu),u);
 for(const [e,s] of p.edges){if(e===low)c[e]+=s*f;else if(e===high)c[e]-=s*f;}}}
return w.map((x,i)=>[i,x,c[i],x*c[i]]).filter(z=>z[3]);}

const I=[1,0,0,0],Z=[0,0,0,0],P=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const add=(x,y)=>x.map((a,i)=>a+y[i]);
const sc=(x,n)=>x.map(a=>a*n);
function qm([a,b,c,d],[e,f,g,h]){return [a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];}
const poly=(a,b)=>[qm(a[0],b[0]),add(qm(a[0],b[1]),qm(a[1],b[0])),add(add(qm(a[0],b[2]),qm(a[1],b[1])),qm(a[2],b[0]))];
function exp(a,s){if(!a)return [I,Z,Z];return [I,sc(a,s),sc(I,-a.reduce((c,v)=>c+v*v,0)/2)];}
function grad(p,edge,k,eta){
 let m=[I,Z,Z]; const u=[P[k],Z,Z];
 for(const [e,s] of p.edges){
  let x=exp(eta.get(e),s);
  if(e===edge)x=s===1?poly(u,x):poly(x,[sc(P[k],-1),Z,Z]);
  m=poly(m,x);
 }
 if(m[0][0])throw Error('gradient vacuum');
 return [-m[1][0],-m[2][0]];
}
function terms(nu,eta){
 const force=new Map,cur=new Map;
 function bump(m,e,k,a,s=1){const key=3*e+k,x=m.get(key)||[0,0]; m.set(key,x.map((v,i)=>v+s*a[i]));}
 for(const p of faces) {
  if(!p.edges.some(([e])=>eta.has(e)))continue;
  const u=p.i===nu?p.j:p.i, lo=E(p.x,u), hi=E(sh(p.x,nu),u);
  for(const [e] of p.edges)for(let k=0;k<3;k++){
   const g=grad(p,e,k,eta);bump(force,e,k,g);
   if(p.i===nu||p.j===nu){if(e===lo)bump(cur,e,k,g);else if(e===hi)bump(cur,e,k,g,-1);}
  }
 }
 let q=0,c=0;const parts=[];
 for(const [id,[v,w]] of cur){const [a,b]=force.get(id);const l=v*a,r=v*b+w*a;q+=l;c+=r;if(r)parts.push([Math.floor(id/3),id%3,r]);}
 return {q,c,parts};
}

const zpoly=()=>Array(17).fill(0n);
function acc(a,b,k=1n){for(let i=0;i<17;i++)a[i]+=k*b[i];}
function mulP(a,b){const r=zpoly();for(let i=0;i<17;i++)if(a[i])for(let j=0;i+j<17;j++)if(b[j])r[i+j]+=a[i]*b[j];return r;}
function Qp(a,b){const out=Array.from({length:4},zpoly);for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 const p=qm(sc(I,0).map((_,k)=>k===i?1:0),sc(I,0).map((_,k)=>k===j?1:0));const k=p.findIndex(x=>x!==0);
 acc(out[k],mulP(a[i],b[j]),BigInt(p[k]));}return out;}
function qconst(a){return a.map(j=>{const p=zpoly();p[0]=BigInt(j);return p;});}
function gradP(p,edge,i,eta){
 let m=qconst(I);
 for(const [e,s] of p.edges){
 const tag=eta.get(e),v=qconst(I);
 v[0][2]=tag===undefined?1n:-1n; if(tag!==undefined)v[tag+1][1]=2n*BigInt(s);
 const z=qconst(s===1?P[i]:sc(P[i],-1));
 m=Qp(m,e===edge?(s===1?Qp(z,v):Qp(v,z)):v);
 }
 return m[0].map(z=>-z);
}
function exactP(nu,eta){
 const force=new Map,cur=new Map;
 function bump(m,e,i,a,s=1){const key=3*e+i;if(!m.has(key))m.set(key,zpoly());acc(m.get(key),a,BigInt(s));}
 for(const p of faces){
 if(!p.edges.some(([e])=>eta.has(e)))continue;
 const u=p.i===nu?p.j:p.i,lo=E(p.x,u),hi=E(sh(p.x,nu),u);
 for(const [e] of p.edges)for(let i=0;i<3;i++){
  const a=gradP(p,e,i,eta);bump(force,e,i,a);
  if(p.i===nu||p.j===nu){if(e===lo)bump(cur,e,i,a);else if(e===hi)bump(cur,e,i,a,-1);}
 }}
 const z=zpoly();for(const [k,v] of cur)acc(z,mulP(v,force.get(k)));return z;
}
const eta=new Map([[0,P[0]],[1,P[1]],[4,P[2]]]), tag=new Map([[0,0],[1,1],[4,2]]);
let quadratic=0,witness=[],linearChecks=0;
for(const l of [4,5,6,8]){
 L=l;V=L**3;geometry();const t=terms(1,eta),p=exactP(1,tag);
 if(t.q!==0||t.c!==2||p[3]!==16n||p[0]||p[1]||p[2])throw Error('nonzero cubic witness missing');
 const q=zpoly();q[3]=16n;q[4]=-32n;q[5]=-16n;
 const den=zpoly();den[0]=den[2]=1n;
 const closed=mulP(mulP(mulP(mulP(q,den),den),den),den);
 if(closed.some((v,i)=>v!==p[i]))throw Error('analytic trigonometric witness');
 witness.push([L,t.q,t.c]);
 for(let z=0;z<34;z++){
 const a=Array.from({length:3*V},(_,e)=>((e+11)*(e+7)*(z+3)+13*z*e)%11-5);
 for(const nu of dirs){if(dots(a,nu,x=>x).reduce((z,l)=>z+l[3],0))throw Error('quadratic Maxwell cancellation');linearChecks++;}
 const near=new Map([[0,P[z%3]],[1,P[(z>>2)%3]],[4,P[(z>>3)%3]],[E(pos(0,1,0),2),P[(z>>4)%3]]]);
 for(const nu of dirs){if(terms(nu,near).q)throw Error('nonabelian tangent not a color sum');quadratic++;}
 }
}
console.log(JSON.stringify({witness,quadratic,linearChecks}));
