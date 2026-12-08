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
const tests=[[1,1,0],[3,3,0],[4,4,0],[7,7,1],[10,10,0],[8,10,2],[9,10,4],[5,8,3],[12,12,2],[6,7,6],[4,6,2],[4,5,3],[5,7,5]];
let maxMinimal=0;
for(const[d,m,s] of tests){
 const w=m-d+2, q=w+s,n=m+2,g=q+n,rr=q-w-s;
 const pa=powers(al,n),pg=powers(ga,n),pd=powers(d4,w),pl=powers(l4,w);
 const pu=powers(U4,d),pv=powers(mul(V4,b4),d),ph=powers(H4,d);
 const {F,scale}=coeff(m+1,s);
 for(const margin of new Set([1,w-1])) for(const o of [0]){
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
   const tShift=0,bShift=d,T=w+tShift,J=2*w+bShift;
   const positions=[];
   for(let k=0;k<d;k+=w+1)positions.push(k);
   positions.push(d);
   ck(positions.length===1+Math.ceil(d/(w+1)),"minimal count");
   maxMinimal=Math.max(maxMinimal,positions.length);
   const pp=Array.from({length:d+1},sparse);
   for(let i=0;i<=n;i++){
     const k=positions.find(k=>n-i>=k&&n-i<=k+w);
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
   ck(pp.every((f,k)=>Boolean(f.size)===positions.includes(k)), "exact minimal support, nonzero on every chosen position");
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
console.log(JSON.stringify({witnesses,maxMinimal,wide,polar_source_slots:polar,actual_source_slots:slots,interior_source_slots:interior,usedNonOuterFixtures,exact_separate_jets:jets,primitive_division_steps:steps,gap_coefficients:gapSlots,zero_remainders:noGapRemainders}));


let subsets=0,omitted=0,coeffChecked=0,vander=0;
for(let d=1;d<=10;d++)for(let w=2;w<=5;w++){
  let best=d+2;
  for(let mask=1;mask<(1<<(d+1));mask++){
    const S=Array.from({length:d+1},(_,k)=>k).filter(k=>mask&(1<<k));
    const m=d+w,ex=Array.from({length:m+1},(_,k)=>k).filter(k=>S.some(j=>j<=k&&k<=j+w));
    const max=ex.length===m+1;
    ck(max===(S[0]===0&&S.at(-1)===d&&S.slice(1).every((x,j)=>x-S[j]<=w+1)),"coverage vs successive spacing");
    if(max)best=Math.min(best,S.length);else omitted++;
    for(let p=0;p<=m;p++) {
      const target=C(m,p)*2n**BigInt(p); // coefficients of (1+2r)^m; all are nonzero
      ck(target!==0n,"dense target "+p);coeffChecked++;
    }
    if(ex.length){
      const order=Math.min(ex.length,m);
      let det=1n;
      for(let j=0;j<order;j++)for(let i=0;i<j;i++)det*=BigInt(ex[j]-ex[i]);
      ck(det>0n,"falling factorial minor");vander++;
    }
    subsets++;
  }
  ck(best===1+Math.ceil(d/(w+1)),"enumerated optimal support");
}
console.log(JSON.stringify({subsets,omitted,coeffChecked,vander}));

