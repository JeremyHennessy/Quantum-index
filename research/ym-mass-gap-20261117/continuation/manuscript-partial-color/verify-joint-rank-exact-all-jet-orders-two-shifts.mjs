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
for(let M=0;M<=12;M++)for(let s=1;s<=17;s++){
 const {A,scale}=coeff(M,s);
 for(let n=-s;n<=18;n++)for(let l=0;l<s;l++)if(n+l>=0){
   let v=0n;
   for(let r=0;r<s;r++){
     const z=horner(A[r],n),pow=n+M+1+r;
     if(pow<0)ck(z===0n,"negative monomial has zero coefficient");
     v+=z*C(pow,n+l);
   }
   ck(v===-scale*fall(n+s,s)*C(n+M+1,n+l+1),"interpolation in actual Taylor binomials",M,s,n,l);
   scalar++;if(n<0)negativeN++;
 }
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
let lifts=0,slots=0,jetCount=0,wideS=0;
for(const [m,s] of [[1,1],[1,2],[1,3],[1,5],[1,10],[2,2],[2,4],[2,7],[3,1],[3,2],[3,4],[3,6],[5,3],[5,7],[7,1],[7,3],[8,11],[9,4],[11,2]]){
 const M=m+1,q=M+s+1;
 for(const A of new Set([1,Math.floor(M/2),M-1])){
  const B=M-A,E=q+A,F=q+B,g=q+M+1, zp=q-M-s;
  for(const lam of [-2,2]){
   const Z=new Map([[idx(A+s+zp,B+s),2n],[idx(A+s,B+s+zp),-3n]]);
   const {k,G}=make(M,s,Z,q,lam),cc=make(M-1,s,Z,q,lam),c=diff(cc.k),cG=diff(cc.G);
   const v0=ax(sc(c,BigInt(1-lam)),U(k)),v1=ax(sc(c,BigInt(lam)),V(k),-1n);
   const aggregate=ax(sc(U(c),BigInt(lam)),V(c),BigInt(1-lam));
   ck(ax(ax(aggregate,V(v0),-1n),U(v1),-1n).size===0,"exact lift identity");
   for(const[f,px,py,start,lower] of [[k,E,F,q,q-1],[c,E,F,q+1,q],[v0,E+1,F,0,q],[v1,E,F+1,0,q]]){
    for(const[z] of f){
      const[x,y]=xy(z);ck(x<=px&&y<=py,"actual supported cap");
      if(start===0)ck(x+y<=lower||x+y>=g,"split support");
      slots++;
    }
   }
   for(const [x,y] of [...k].map(([z])=>xy(z))){
      if(x+y>=q&&x+y<g)ck(k.get(idx(x,y))===G.get(idx(x,y)),"unchanged k gap");
   }
   for(const [x,y] of [...c].map(([z])=>xy(z))){
      if(x+y>=q+1&&x+y<g)ck(c.get(idx(x,y))===cG.get(idx(x,y)),"unchanged c gap");
   }
   for(const[f,o] of [[k,q+s],[c,q+s+1],[v0,q+s+1],[v1,q+s+1]])
    for(let i=0;i<o;i++)for(let j=0;j<o-i;j++){ck(!t_j(f,i,j),"actual vanishing order",m,s,A,lam,i,j);jetCount++;}
   lifts++;if(s>M)wideS++;
  }
 }
}
console.log(JSON.stringify({divisions,negZeros,scalar,negativeN,lifts,slots,jetCount,wideS}));

{
// Independent direct-support cross-check, never using the compensator formulas or beta moments.
const p=65521, md=x=>(x%p+p)%p;
const pow=(x,k)=>{let y=1;while(k){if(k&1)y=md(y*x);x=md(x*x);k>>=1;}return y;};
const C=Array.from({length:100},(_,k)=>Array(k+1).fill(1));
for(let k=1;k<C.length;k++)for(let j=1;j<k;j++)C[k][j]=md(C[k-1][j-1]+C[k-1][j]);
const bin=(n,k)=>k>=0&&k<=n?C[n][k]:0;
function buildBasis(h){
   const piv=[];
   function strip(u){for(const [j,v] of piv){const c=u[j];if(c){for(let i=j;i<h;i++)u[i]=md(u[i]-c*v[i]);}}return u;}
   function enter(u){strip(u);const j=u.findIndex(Boolean);if(j>=0){const r=pow(u[j],p-2);for(let i=j;i<h;i++)u[i]=md(u[i]*r);piv.push([j,u]);}}
   return{strip,enter,piv};
}
let systems=0,columns=0,classes=0,wide=0,rest=0;
for(const [m,q,s] of [[1,4,1],[1,4,2],[1,5,3],[1,6,4],[1,8,6],[1,10,8],[1,8,7],[2,7,4],[2,9,6],[2,10,7],[3,8,3],[3,9,5],[3,10,6],[4,10,5],[4,11,6],[5,11,5],[5,12,6],[5,12,7],[6,10,2],[7,12,4]]){
 const M=m+1,d=q-m,g=q+M+1;
 for(const A of new Set([1,M-1])){
  const B=M-A,E=q+A,F=q+B,outer=buildBasis(d);
  for(let e=0;e<=1;e++){
   const lo=q-1+e,max=q+s-1+e,R=[];
   for(let i=0;i<=max;i++)for(let j=0;j<=max-i;j++)R.push([i,j]);
   const basis=buildBasis(R.length);
   function jet(x,y){return R.map(([i,j])=>md(bin(x,i)*bin(y,j)));}
   for(let x=0;x<=E;x++)for(let y=0;y<=F;y++)if(x+y<=lo||x+y>=g)basis.enter(jet(x,y));
   for(let l=0;l<=M;l++){
    const cols=[];
    for(let t=0;t<d;t++){
      const x=E-M-t,y=F-q+t,U=Array(R.length).fill(0);
      for(let k=0;k<=M-e;k++)for(let i=0;i<=k;i++){
       const z=md(bin(k,i)*md(pow(l,i)*pow(md(1-l),k-i)));
       const right=e?jet(x+i,y+k-i+1):null;
       const v=e?jet(x+i+1,y+k-i).map((a,j)=>md(a-right[j])):jet(x+i,y+k-i);
       for(let j=0;j<U.length;j++)U[j]=md(U[j]+z*v[j]);
      }
      cols.push(basis.strip(U));columns++;
    }
    for(let j=0;j<R.length;j++)outer.enter(cols.map(U=>U[j]));rest+=R.length;
   }
   systems++;
  }
  ck(outer.piv.length===Math.min(s,d),"independent projected gap rank",m,q,s,A,outer.piv.length);
  classes++;if(s>M)wide++;
 }
}
console.log(JSON.stringify({systems,columns,classes,wide,rest}));
}
