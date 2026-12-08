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

const B=64, ix=B**3,iy=B**2,ib=B,ia=1;
const k4=(x,y,b,a)=>x*ix+y*iy+b*ib+a;
const ex4=k=>[Math.floor(k/ix),Math.floor(k/iy)%B,Math.floor(k/ib)%B,k%B];
const fromXY=(f,b,a)=>new Map([...f].map(([k,v])=>{const[x,y]=xy(k);return [k4(x,y,b,a),v]}));
const one4=new Map([[0,1n]]);
const X4=new Map([[ix,1n]]),Y4=new Map([[iy,1n]]),b4=new Map([[ib,1n]]),A4=new Map([[ia,1n]]);
const U4=ax(new Map(one4),X4,-1n),V4=ax(new Map(one4),Y4,-1n);
const H4=ax(new Map(X4),Y4,-1n);
const al=ax(mul(A4,ax(new Map(one4),b4)),b4);
const ga=mul(b4,ax(mul(A4,ax(new Map(one4),b4)),one4,-1n));
const d4=ax(new Map(al),ga),l4=ax(mul(al,X4),mul(ga,Y4));
const g4=ax(new Map(d4),l4,-1n);
const powers=(obj,n)=>{const out=[one4];for(let i=1;i<=n;i++)out.push(mul(out[i-1],obj));return out};
const maxkey=m=>{let z=-1;for(const i of m.keys())if(i>z)z=i;return z;};
function division(f,g) {
 const left=new Map(f),q=sparse(),m=maxkey(g),d=ex4(m),v=g.get(m);
 let st=0;
 while(left.size){
   const j=maxkey(left), ex=ex4(j),t=left.get(j);
   ck(ex.every((w,i)=>w>=d[i]),"genuine primitive quotient, not a residual remainder");
   ck(t%v===0n,"monic integer division");
   const n=j-m,a=t/v;inc(q,n,a);
   for(const[i,w]of g)inc(left,i+n,-a*w);
   ck(maxkey(left)<j,"strict monomial-order reduction");st++;
 }
 return {q,st};
}

let witnesses=0,wide=0,slots=0,polar=0,jets=0,steps=0,gapSlots=0,noGapRemainders=0,interior=0,usedNonOuterFixtures=0;
const tests=[[1,1,1],[1,2,3],[2,2,1],[3,3,2],[3,4,4],[4,4,1],[4,5,3],[5,5,1],[6,6,2],[7,7,1],[6,10,3],[8,8,4]];
for(const[d,m,s] of tests){
 const w=m-d+2, q=w+s+1,n=m+2,g=q+n,rr=q-w-s;
 const pa=powers(al,n),pg=powers(ga,n),pd=powers(d4,w),pl=powers(l4,w);
 const pu=powers(U4,d),pv=powers(mul(V4,b4),d),ph=powers(H4,d);
 const {F,scale}=coeff(m+1,s);
 for(const margin of new Set([1,w-1])) for(const o of [0,rr]){
   const oth=w-margin, a=q+margin+d,c=q+oth;
   const Z=new Map([[idx(margin+s+o,oth+s+rr-o),1n]]);
   const deriv=[Z];for(let k=1;k<=s;k++)deriv.push(D(deriv[k-1]));
   const W=sc(deriv[s],scale), partByL=Array.from({length:n+1},sparse);
   ax(partByL[n],W,-1n);
   for(let h=0;h<s;h++)for(let i=0;i<F[h].length;i++)if(F[h][i]){
     const pp=m+2+h-s+i;
     ck(pp>=0&&pp<n,"bounded high-power compensation");
     ax(partByL[pp],deriv[i],F[h][i]);ax(partByL[pp+1],deriv[i],-F[h][i]);
   }
   const pol=Array.from({length:n+1},sparse);
   for(let e=0;e<=n;e++)for(let r=0;r<=e;r++)for(let j=0;j<=n-e;j++){
     ax(pol[r+j],shift(partByL[e],idx(r,e-r)),C(e,r)*C(n-e,j));
   }
   const tShift=margin===1?0:1+o,bShift=margin===1?d:d+1+o,T=w+tShift,J=2*w+bShift;
   const pp=Array.from({length:d+1},sparse);
   for(let i=0;i<=n;i++){
     const k=i>=d?0:i<=n-d?d:d-i;
     ck(k>=0&&k<=d,"actual shift assignment");
     const alPow=i-(d-k), gaPow=n-i-k;
     ck(alPow>=0&&gaPow>=0&&alPow+gaPow===w,"whole parameter budget preserved");
     const src=pol[i],px=a-k,py=c+k;
     for(const[z]of src){const[x,y]=xy(z);ck(x<=px&&y<=py&&x+y>=g,"actual assigned cap");polar++;}
     const full=ax(new Map(src),lowTaylor(src,q),-1n);
     for(let x=0;x<=q+s;x++)for(let y=0;x+y<=q+s;y++){ck(t_j(full,x,y)===0n,"separate exact Taylor jets");jets++;}
     const ab=mul(pa[alPow],pg[gaPow]);
     ax(pp[k],mul(ab,fromXY(full,bShift-(d-k),tShift)),sg(k));
   }
   if(pp.slice(1,-1).some(f=>f.size))usedNonOuterFixtures++;
   ck(m<2*d-3||pp.slice(1,-1).every(f=>!f.size),"outer-only high margin");
   const image=sparse();
   for(let k=0;k<=d;k++){
    const f=pp[k];
    for(const[z]of f){
      const[x,y,b,A]=ex4(z);ck(x<=a-k&&y<=c+k&&b<=J&&A<=T&&(x+y<=q||x+y>=g),"actual supported coefficient");slots++;if(k>0&&k<d)interior++;
    }
    ax(image,mul(f,mul(pu[k],pv[d-k])));
   }
   const ans=division(image,g4);steps+=ans.st;
   const hg=mul(ph[d],fromXY(W,bShift,tShift));
   const wanted=sparse();
   for(let r=0;r<w;r++)ax(wanted,mul(hg,mul(pd[w-1-r],pl[r])));
   const got=sparse();
   for(const[z,v]of ans.q){
     const[x,y,b,A]=ex4(z);ck(x<=a-1&&y<=c+d-1&&b<=J+d-2&&A<T,"actual primitive quotient caps");
     if(x+y>=q+d&&x+y<g){inc(got,z,v);gapSlots++;}
   }
   ck(got.size>0&&ax(got,wanted,-1n).size===0,"every parameter-dependent gap coefficient retained");
   noGapRemainders++;witnesses++;if(s>w-1)wide++;
 }
}
console.log(JSON.stringify({witnesses,wide,polar_source_slots:polar,actual_source_slots:slots,interior_source_slots:interior,usedNonOuterFixtures,exact_separate_jets:jets,primitive_division_steps:steps,gap_coefficients:gapSlots,zero_remainders:noGapRemainders}));

// Optional independent, slower raw prime-field rank comparisons.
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

const plus=x=>Math.max(x,0);
const batch=[
[1,0,5,2,2,3,3],[2,1,6,3,2,5,3],[2,0,6,3,2,7,3],
[3,1,7,4,2,7,3],[2,0,7,3,2,8,4],[3,1,8,4,2,8,4],
[2,0,8,3,2,9,5],[2,0,9,3,2,10,6],
[2,1,8,4,1,6,4],[1,1,6,3,2,5,4],
[2,0,4,3,2,7,1],[2,1,5,3,2,6,2]
];
let n=0;
for(const [q,s,a,c,T,J,d] of batch){
 const gs=fam(q,s,a,c,T,J,d),cols=gs.reduce((n,g)=>n+g.length,0),rank0=rank(gs);
 const h=(q-s+1)*(q-s+2)/2,hp=(q-s+1)*(q-s)/2,hpp=Math.max(0,q-s-1)*(q-s)/2, m=a+c-2*q-2,w=m-d+2;
 const ext=plus(T-w+1)*plus(J-2*w-d+1)*plus(q-w-s+1);
 const expected=(J+1)*(T+1)*(d+1)*h-J*d*(2*T+1)*hp+(J-1)*T*(d-1)*hpp-ext;
 if(expected!==rank0||cols!==(J+1)*(T+1)*(d+1)*h)throw Error(JSON.stringify({q,s,a,c,T,J,d,expected,rank0,cols}));
 n+=cols;console.log({d,q,s,m,w,J,rank0,ext,cols});
}
console.log({rawSystems:batch.length,rawColumns:n});
}

