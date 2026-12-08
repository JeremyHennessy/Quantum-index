const p=65521, md=x=>(x%p+p)%p;
const pow=(x,k)=>{let r=1;while(k){if(k&1)r=md(r*x);x=md(x*x);k>>=1;}return r;};
const inv=x=>pow(x,p-2);
const choose=Array.from({length:70},(_,n)=>Array(n+1).fill(1));
for(let n=1;n<70;n++)for(let i=1;i<n;i++)choose[n][i]=md(choose[n-1][i-1]+choose[n-1][i]);
const C=(n,k)=>n>=0&&k>=0&&k<=n?choose[n][k]:0;
const sg=k=>k%2?-1:1;
function F(U,V,q,N,s){
 const terms=Array.from({length:q+1},(_,h)=>{
 const i=s+h,j=N-i;return [i,j,md(sg(q-h)*C(q,h)*md(inv(C(U,i))*inv(C(V,j))))];});
 return (x,y)=>md(terms.reduce((v,[i,j,c])=>v+md(c*md(C(x,i)*C(y,j))),0));
}
function matrix(q,m,a,c,R){
 const d=q-m,U=a-1,V=c;
 const Fs=[F(U,V,q,q+1,0),F(U,V,q,q+1,1),F(U,V,q,q,0)];
 return Fs.map((f,i)=>Array.from({length:d},(_,t)=>{
   let out=0;
   for(let k=0;k<=m+(i===2);k++){
      for(let j=0;j<=k;j++){ const x=a-q-1+d-1-t+j,y=c-q+t+k-j,wt=md(C(k,j)*md(pow(R,j)*pow(md(1-R),k-j))); out=md(out+wt*(i===2?f(x,y):f(x+1,y)-f(x,y+1))); }
   }
   return out;
 }));
}
function rank(A){
 A=A.map(a=>a.slice());let u=0;
 for(let c=0;c<A[0].length;c++){
   const r=A.findIndex((v,j)=>j>=u&&v[c]!==0);
   if(r<0)continue;
   [A[r],A[u]]=[A[u],A[r]];
   for(let j=u+1;j<A.length;j++){
     const z=md(A[j][c]*inv(A[u][c]));
     A[j]=A[j].map((v,i)=>md(v-z*A[u][i]));
   }
   u++;
 }return u;
}

const fac=Array(70).fill(1);
for(let i=1;i<70;i++)fac[i]=md(fac[i-1]*i);
function ell(q,t){
 const u=2+t,v=q-t,n=q+1;
 const G=md(sg(u)*md(fac[q]*md(md(fac[u]*fac[v])*pow(fac[n],p-3))));
 return md(G*(inv(u)+inv(v)));
}
function cmp(a,b,msg){if(md(a)!==md(b))throw Error(msg+' '+a+' '+b);}
let dualRows=0,lifts=0,constraintChecks=0;
for(let q=2;q<=16;q++)for(let r=-2;r<=6;r++){
 const M=matrix(q,1,q+2,q+1,md(r)), N=q+3;
 const coeff=[N*r-1,N*r-q-2,N*r*(r-1)];
 for(let t=0;t<=q-2;t++)for(let j=0;j<3;j++){
  cmp(M[j][t],coeff[j]*ell(q,t),'symbolic dual evaluation');dualRows++;
 }
}
function trial(q){
 const n=q+1,g=q+3,L=(n+3)*(n+3),W=n+3,idx=(i,j)=>W*i+j;
 const mon=Array.from({length:L},(_,k)=>[Math.floor(k/W),k%W]);
 const support=lo=>mon.map(([i,j],k)=>((i+j<=lo)||(i<=n&&j<=n&&i+j>=g))?k:-1).filter(k=>k!==-1);
 const row=d=>mon.filter(([i,j])=>i+j<=d);
 const z=x=>Array(x).fill(0), ax=(a,b,k)=>a.map((v,i)=>md(v+k*b[i]));
 const base=k=>{const w=z(L);w[k]=1;return w;};
 const jt=(w,rows)=>rows.map(([u,v])=>md(w.reduce((s,t,i)=>s+md(t*md(C(mon[i][0],u)*C(mon[i][1],v))),0)));
 const jetBasis=(lo,d)=>{
   const rows=row(d), piv=[];
   function strip(jet,vec){
     for(const [x,a,b] of piv){const y=jet[x];if(y){jet=ax(jet,a,-y);vec=ax(vec,b,-y);}}
     return [jet,vec];
   }
   for(const id of support(lo)){
     let v=base(id), r=jt(v,rows);
     [r,v]=strip(r,v);const at=r.findIndex(x=>x);
     if(at<0)continue;
     const zz=inv(r[at]);piv.push([at,r.map(x=>md(x*zz)),v.map(x=>md(x*zz))]);
   }
   return {piv,rows,strip};
 };
 const bc=jetBasis(q,q+1), bh=jetBasis(q-1,q);
 cmp(bc.rows.length-bc.piv.length,2,'two independent c constraints');
 cmp(bh.rows.length-bh.piv.length,1,'one independent syzygy constraint');
 const U=w=>w.map((v,k)=>md(v-(mon[k][0]?w[k-W]:0)));
 const V=w=>w.map((v,k)=>md(v-(mon[k][1]?w[k-1]:0)));
 function appendGap(w,i,j,x){const k=idx(i,j);w[k]=md(w[k]+x);}
 for(let t=1;t<=q-2;t++)for(const r0 of [0,1,2,3,-1]){
   const r=md(r0),Q=z(q-1);Q[t]=1;Q[0]=md(-ell(q,t)*inv(ell(q,0)));
   const G=z(L),S=z(L);
   for(let u=0;u<Q.length;u++)if(Q[u]){
     const x=q-1-u,y=u+1;
     for(let k=0;k<=2;k++)for(let j=0;j<=k;j++){
       const v=md(Q[u]*md(C(k,j)*md(pow(r,j)*pow(md(1-r),k-j))));
       appendGap(S,x+j,y+k-j,v);
       if(k<=1){appendGap(G,x+j+1,y+k-j,v);appendGap(G,x+j,y+k-j+1,-v);}
     }
   }
   const [cg,c]=bc.strip(jt(G,bc.rows),G),[sg0,s]=bh.strip(jt(S,bh.rows),S);
   if(cg.some(x=>x)||sg0.some(x=>x))throw Error('no supported compensator exists');
   const v1=ax(c.map(x=>md(r*x)),V(s),-1),v0=ax(c.map(x=>md((1-r)*x)),U(s),1);
   const jrows=row(q+1);
   if(jt(v0,jrows).some(x=>x)||jt(v1,jrows).some(x=>x))throw Error('jet failure in split pieces');
   for(let i=0;i<L;i++){
     const [x,y]=mon[i],lo=x+y<=q,hi=x+y>=g;
     if(v0[i]&&!(lo||(hi&&x<=q+2&&y<=q+1)))throw Error('v0 support');
     if(v1[i]&&!(lo||(hi&&x<=q+1&&y<=q+2)))throw Error('v1 support');
     constraintChecks++;
   }
   const L0=ax(U(c).map(x=>md(r*x)),V(c),1-r),R0=ax(V(v0),U(v1),1);
   if(L0.some((x,i)=>x!==R0[i]))throw Error('split identity');
   lifts++;
 }
}
for(let q=2;q<=9;q++)trial(q);
console.log({dualRows,lifts,constraintChecks});
