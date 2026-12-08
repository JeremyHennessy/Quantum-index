// Characteristic-zero independent certificate for arbitrary-order polynomial compensation.
const ck=(p,...s)=>{if(!p)throw Error(JSON.stringify(s));};
const N=180,P=Array.from({length:N},(_,n)=>Array(n+1).fill(1n));
for(let n=1;n<N;n++)for(let i=1;i<n;i++)P[n][i]=P[n-1][i-1]+P[n-1][i];
const C=(n,k)=>n>=0&&k>=0&&k<=n?P[n][k]:0n;
const fall=(n,r)=>{let a=1n;for(let i=0;i<r;i++)a*=BigInt(n-i);return a;};
const fac=n=>fall(n,n);
const sg=n=>n%2?-1n:1n;
const fallprod=(n,p)=>{let z=1n;for(let j=0;j<p;j++)z*=BigInt(n-j);return z;};
const add=(P,Q,k=1n)=>{for(let i=0;i<Q.length;i++)P[i]=(P[i]??0n)+k*Q[i];return P;};
const factor=(p,n)=>{const y=Array(p.length+1).fill(0n);for(let i=0;i<p.length;i++){y[i]+=p[i]*BigInt(n);y[i+1]+=p[i];}return y;};
const horner=(p,x)=>p.reduceRight((a,b)=>a*BigInt(x)+b,0n);
function divide(p,a){
 const q=Array(p.length-1).fill(0n);
 for(let i=q.length-1;i>=0;i--)q[i]=p[i+1]-(q[i+1]??0n)*BigInt(a);
 ck(p[0]===BigInt(a)*q[0],"rising-factorial exact divisibility",a);
 return q;
}
let divisions=0,negZeros=0,scalar=0,negativeN=0;
const cache=new Map();
function coeff(M,s){
 const tag=[M,s].join();if(cache.has(tag))return cache.get(tag);
 const R=[];
 for(let l=s-1;l>=0;l--){
   let p=[-fall(M+s-l,s)];
   for(let j=1;j<=s;j++)if(j!==l+1)p=factor(p,j);
   R.push(p);
 }
 const scale=fac(s), B=Array.from({length:s},()=>Array(s).fill(0n));
 let rows=R;
 // Newton on the consecutive z-grid [M+1,M+s], then convert to the unshifted falling basis.
 for(let d=0;d<s;d++){
   const v=rows[0], z=-M-1;
   for(let j=0;j<=d;j++)add(B[s-1-j],v,C(d,j)*fall(z,d-j)*(scale/fac(d)));
   rows=rows.slice(1).map((f,j)=>f.map((x,i)=>x-rows[j][i]));
 }
 const A=[],F=[];
 for(let r=0;r<s;r++){
   let q=B[r].slice();
   for(let j=0;j<r;j++){q=divide(q,M+2+j);divisions++;}
   const ell=Math.max(0,s-M-1-r);
   for(let j=0;j<ell;j++){ck(horner(q,-s+j)===0n,"negative L-power coefficient zero");negZeros++;}
   let V=Array.from({length:s-r},(_,j)=>horner(q,-s+j));
   const f=[];
   for(let k=0;k<s-r;k++){
     ck(V[0]%fac(k)===0n,"falling coefficients integral in scaled polynomial");
     f.push(V[0]/fac(k));V=V.slice(1).map((z,j)=>z-V[j]);
   }
   A.push(q);F.push(f);
 }
 const obj={A,F,scale};cache.set(tag,obj);return obj;
}
const base=200, idx=(x,y)=>x*base+y, xy=k=>[Math.floor(k/base),k%base];
const sparse=()=>new Map();
function inc(f,k,v){if(v===0n)return;const w=(f.get(k)??0n)+v;if(w===0n)f.delete(k);else f.set(k,w);}
function ax(f,g,c=1n){for(const [k,v] of g)inc(f,k,c*v);return f;}
const sc=(f,c)=>ax(sparse(),f,c);
function mul(f,g){const h=sparse();for(const[u,x]of f)for(const[v,y]of g)inc(h,u+v,x*y);return h;}
function shift(f,d){const g=sparse();for(const[k,v]of f)inc(g,k+d,v);return g;}
const diff=f=>ax(shift(f,base),shift(f,1),-1n);
const U=f=>ax(new Map(f),shift(f,base),-1n),V=f=>ax(new Map(f),shift(f,1),-1n);
function D(f){const g=sparse();for(const[k,v]of f){const[x,y]=xy(k); if(x)inc(g,k-base,BigInt(x)*v);if(y)inc(g,k-1,BigInt(y)*v);}return g;}
function t_j(f,i,j){let s=0n;for(const[k,v] of f){const[x,y]=xy(k);s+=v*C(x,i)*C(y,j);}return s;}
function lowTaylor(f,q){
 const ans=sparse();
 for(let i=0;i<=q;i++)for(let j=0;j<=q-i;j++){
  const t=t_j(f,i,j);if(!t)continue;
  for(let x=0;x<=i;x++)for(let y=0;y<=j;y++)inc(ans,idx(x,y),sg(i+j-x-y)*C(i,x)*C(j,y)*t);
 }
 return ans;
}
function make(M,s,Z,q,lam){
 const {F,scale}=coeff(M,s),d=[Z],L=[new Map([[0,1n]])];
 const ln=new Map([[base,BigInt(lam)],[1,BigInt(1-lam)]]);
 for(let i=0;i<s;i++)d.push(D(d[i]));
 for(let i=0;i<M;i++)L.push(mul(L[i],ln));
 let G=sparse();
 for(let i=0;i<=M;i++)ax(G,mul(d[s],L[i]),scale);
 const high=sparse();
 for(let r=0;r<s;r++)for(let i=0;i<F[r].length;i++)if(F[r][i]){
   const power=M+1+r-s+i;
   ck(power>=0&&power<=M,"explicit support preserving powers");
   ax(high,mul(d[i],L[power]),F[r][i]);
 }
 const partial=ax(new Map(G),high),k=ax(partial,lowTaylor(partial,q-1),-1n);
 return {k,G};
}

let slots=0, jets=0, lifts=0,gapChecks=0,wide=0;
for(const [m,s] of [[2,1],[2,2],[2,5],[3,1],[3,3],[3,7],[4,2],[4,5],[5,1],[5,4],[6,7],[9,3]]){
 const q=m+s+2, r=q-m;
 for(const A of new Set([1,m-1])){
  const B=m-A,E=q+m+1-B,F=q+m+1-A,g=q+m+2,d=r-s;
  for(const lam of [-3,0,2,5])for(const k of [0,d]){
   const Z=new Map([[idx(A+s+k,B+s+d-k),1n]]);
   const result=make(m-1,s,Z,q,lam), whole=diff(diff(result.k)), nativeGap=diff(diff(result.G));
   for(const [z,v] of whole){
     const [x,y]=xy(z);
     ck(x<=E&&y<=F,"literal coordinate caps");
     slots++;
     if(x+y>=q+2&&x+y<g){ck(nativeGap.get(z)===v,"unchanged exact gap");gapChecks++;}
   }
   for(const [z,v] of nativeGap)ck(whole.get(z)===v,"no omitted gap slot");
   for(let i=0;i<q+s+2;i++)for(let j=0;j<q+s+2-i;j++){
    ck(t_j(whole,i,j)===0n,"whole scalar gap quotient order",q,m,s,A,lam,i,j);jets++;
   }
   lifts++; if(s>m-1)wide++;
  }
 }
}
console.log(JSON.stringify({supported_scalar_lifts:lifts,wide_s:wide,all_slots:slots,checked_gap_slots:gapChecks,exact_taylor_checks:jets}));
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const lcm=(a,b)=>a*b/gcd(a,b);
const rise=(n,i)=>{let f=1n;for(let j=0;j<i;j++)f*=BigInt(n+j);return f};
function rowRank(rows){
 const piv=[];let rank=0;
 for(const rr of rows){
  let r=rr.slice();
  for(const [k,v] of piv)if(r[k]){
   const w=r[k],t=v[k];
   r=r.map((q,i)=>t*q-w*v[i]);const h=r.reduce((z,x)=>gcd(z,x),0n);if(h)r=r.map(x=>x/h);
  }
  const k=r.findIndex(Boolean);if(k>=0){piv.push([k,r]);rank++;}
 }
 return rank;
}
let dualVanish=0,lastFormula=0,betaChecks=0,dualRanks=0;
for(let m=2;m<=8;m++)for(let w=0;w<=6;w++)for(const A of new Set([1,m-1])){
 const q=m+w,B=m-A,E=q+m+1-B,F=q+m+1-A,d=q+2,n=m+1;
 let den=1n; for(let i=0;i<=d;i++)den=lcm(den,C(E,i)*C(F,d-i));
 const cs=Array.from({length:d+1},(_,i)=>sg(i)*C(d-1,i)*den/(C(E,i)*C(F,d-i)));
 const dual=(x,y)=>cs.reduce((z,f,i)=>z+f*C(x,i)*C(y,d-i),0n);
 for(let x=0;x<=E;x++)for(let y=0;y<=F;y++)if(x+y<=q+1||x+y>=q+m+2){ck(dual(x,y)===0n,"dual zero on retained supports");dualVanish++;}
 const rows=[];
 for(let l=0;l<=Math.min(w+2,8);l++){
   const row=[];
   for(let k=0;k<=w;k++){
     let val=0n,tot=0n,fact=0n;const u=A+k,v=B+w-k;
     for(let j=0;j<=n;j++){
       const x=u+j,y=v+n-j,df=dual(x,y),i=E-x;
       ck(df*fac(E)*fac(F)===den*sg(d-1+i)*fac(d-1)*fac(x)*fac(y),"last-gap factorial identity");
       lastFormula++;
       val+=sg(n-j)*C(n,j)*fall(x,l)*df;
       const wt=C(n,j)*fac(x)*fac(y);
       tot+=wt;fact+=wt*fall(j,l);
     }
     ck(fact*rise(q+2,l)===tot*fall(n,l)*rise(u+1,l),"beta-binomial falling moment");
     betaChecks++;row.push(val);
   }
   rows.push(row);
   ck(rowRank(rows)===Math.min(l+1,w+1),"exact dual rank");
   dualRanks++;
 }
}
console.log(JSON.stringify({dualVanishingComparisons:dualVanish,last_layer_factorials:lastFormula,beta_binomial_moments:betaChecks,exact_leading_rank_systems:dualRanks}));

// Optional slower exploratory modular comparison of the full three-image rank and all-pair quotient.
if(typeof process!=="undefined"&&process.argv.includes("--raw-rank")){

const P=65521,Z=u=>((u%P)+P)%P;
const pow=(u,k)=>{let r=1;while(k){if(k&1)r=Z(r*u);u=Z(u*u);k>>=1;}return r;};
const inv=u=>pow(u,P-2);
const C=Array.from({length:100},(_,n)=>Array(n+1).fill(1));for(let n=1;n<100;n++)for(let j=1;j<n;j++)C[n][j]=Z(C[n-1][j-1]+C[n-1][j]);
const bin=(n,j)=>j>=0&&j<=n?C[n][j]:0;
function basis(q,s,a,c){
 const rows=[],cols=[];
 for(let i=0;i<=q+s;i++)for(let j=0;j<=q+s-i;j++)rows.push([i,j]);
 for(let i=0;i<=a;i++)for(let j=0;j<=c;j++)if(i+j<=q||i+j>=a+c-q)cols.push([i,j]);
 const piv=[],out=[];
 for(let t=0;t<cols.length;t++){
   const [x,y]=cols[t],u=rows.map(([i,j])=>Z(bin(x,i)*bin(y,j))),v=Array(cols.length).fill(0);
   v[t]=1;
   for(const [k,b,d] of piv)if(u[k]){const c=u[k];for(let j=k;j<u.length;j++)u[j]=Z(u[j]-c*b[j]);for(let j=0;j<v.length;j++)v[j]=Z(v[j]-c*d[j]);}
   const i=u.findIndex(Boolean);
   if(i<0){out.push(v);continue;}
   const c=inv(u[i]);piv.push([i,u.map(x=>Z(x*c)),v.map(x=>Z(x*c))]);
 }
 return out.map(v=>new Map(cols.flatMap(([x,y],i)=>v[i]?[[K(x,y,0),v[i]]]:[])));
}
const K=(x,y,w)=>x*4096+y*64+w;
function inc(g,i,v){v=Z((g.get(i)||0)+v);if(v)g.set(i,v);else g.delete(i);}
function mul(a,b){const s=new Map();for(const[i,x]of a)for(const[j,y]of b)inc(s,i+j,Z(x*y));return s;}
const U=new Map([[0,1],[K(1,0,0),P-1]]), D=new Map([...U,[K(0,0,1),1],[K(0,1,1),P-1]]),
 L=new Map([[K(1,0,0),1],[K(0,1,0),P-1]]),S=new Map([[0,1],[K(0,0,1),1]]);
function powers(A,T){const B=[new Map([[0,1]])];for(let t=1;t<=T;t++)B.push(mul(B[t-1],A));return B;}
function fam(q,s,a,c,T,J,d){
 const u=powers(U,J),v=powers(D,T+J),l=powers(L,T),w=powers(S,T);
 const groups=[];
 for(let k=0;k<=d;k++){
  const B=basis(q,s,a-k,c+k),arr=[];
  for(let t=0;t<=T;t++)for(let j=0;j<=J;j++){
   const g=mul(mul(l[t],u[j]),mul(w[T-t],v[T+J-t-j])),f=new Map([...g].map(([i,x])=>[i+k+t,x]));
   for(const b of B)arr.push(mul(b,f));
  }
  groups.push(arr);
 }
 return groups;
}
function rank(groups){
 const piv=new Map();
 for(const a of groups.flat()){
  const u=new Map(a);
  while(u.size){
   let l=Infinity;for(const k of u.keys())if(k<l)l=k;
   const w=piv.get(l), c=u.get(l);
   if(w){for(const[i,x]of w)inc(u,i,-c*x);}
   else {piv.set(l,new Map([...u].map(([i,x])=>[i,Z(x*inv(c))])));break;}
  }
 }
 return piv.size;
}

const batch=[[2,1,5,3,2,6],[2,1,5,3,2,7],[2,2,5,3,2,6],[3,1,6,4,2,6],[3,1,6,4,2,7],[3,2,6,4,2,6],[4,2,7,5,2,6],[3,1,6,5,3,8]];
const plus=x=>Math.max(0,x);
for(const [q,s,a,c,T,J] of batch){
 const g=fam(q,s,a,c,T,J,2),n=g.reduce((x,y)=>x+y.length,0),r=rank(g);
 const h1=(q-s)*(q-s+1)/2,h2=(q-s)*Math.max(0,q-s-1)/2,m=a+c-2*q-2;
 const R=n-2*J*(2*T+1)*h1+T*(J-1)*h2;
 const pr=rank([g[0],g[1]])+rank([g[1],g[2]])+rank([g[0],g[2]]);
 const o=1<<24,bs=rank([g[0].map(f=>new Map([...f,...[...f].map(([i,v])=>[i+o,v])])),g[1],g[2].map(f=>new Map([...f].map(([i,v])=>[i+o,v])))]);
 if(R-r!==plus(T-m+1)*plus(J-2*m-1)*plus(q-m-s+1)||pr-r-bs!==0)throw Error("raw exploratory comparison changed");
 console.log({q,s,a,c,T,J,n,r,gain:R-r,multi:pr-r-bs});
}
}

