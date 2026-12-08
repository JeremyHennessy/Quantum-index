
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

const cases=[
 [1,0,4,2,1,3],[1,0,4,2,2,9],
 [2,0,5,3,0,8],[2,0,5,3,1,7],[2,0,5,3,2,5],[2,0,5,3,2,6],[2,0,5,3,2,8],
 [2,0,4,4,2,7],[2,1,5,3,2,5],[2,1,5,3,1,8],
 [3,0,6,4,1,5],[3,1,6,4,2,5],[3,2,6,4,2,5],[2,2,5,3,2,5],
 [3,0,6,5,3,8],[2,0,5,3,2,7]
];
let casesChecked=0,columns=0;
const pos=x=>Math.max(x,0);
for(const [q,s,a,c,T,J] of cases){
 const g=fam(q,s,a,c,T,J,2),total=g.reduce((x,y)=>x+y.length,0),got=rank(g),m=a+c-2*q-2,
 hp=(q-s+1)*(q-s)/2,hpp=pos(q-s-1)*(q-s)/2;
 if(s!==0 && !(J<2*m+2||T<m)) throw Error("unsupported");
 const gain=s===0?pos(T-m+1)*pos(J-2*m-1)*pos(q-m+1):0,
 expected=total-2*J*(2*T+1)*hp+T*(J-1)*hpp-gain;
 if(got!==expected)throw Error(JSON.stringify({q,s,a,c,T,J,got,expected,gain}));
 columns+=total;casesChecked++;console.log({q,s,a,c,T,J,got,gain});
}
console.log({casesChecked,columns});

{
const B=32,jx=B**3,jy=B**2,jb=B,ja=1;
const k=(x,y,b,a)=>x*jx+y*jy+b*jb+a;
const ex=z=>[Math.floor(z/jx),Math.floor(z/jy)%B,Math.floor(z/jb)%B,z%B];
const set=()=>new Map();
function inc(f,i,c){if(!c)return;const r=(f.get(i)||0n)+c;r?f.set(i,r):f.delete(i);}
function add(f,g,c=1n){for(const[i,x]of g)inc(f,i,c*x);return f;}
function sm(a,b){const o=set();for(const[i,c]of a)for(const[j,d]of b)inc(o,i+j,c*d);return o;}
const one=new Map([[0,1n]]),X=new Map([[jx,1n]]),Y=new Map([[jy,1n]]),aa=new Map([[ja,1n]]),bb=new Map([[jb,1n]]);
const U=add(new Map(one),X,-1n),V=add(new Map(one),Y,-1n);
const Lam=add(new Map(X),Y,-1n);
const D=sm(aa,sm(add(new Map(one),bb),add(new Map(one),bb)));
const alpha=add(sm(aa,add(new Map(one),bb)),bb),gamma=add(new Map(D),alpha,-1n);
const H=add(sm(alpha,X),sm(gamma,Y)),G=add(new Map(D),H,-1n);
const pow=(f,k)=>{let r=one;while(k-- >0)r=sm(r,f);return r;};
const C=Array.from({length:60},(_,n)=>Array(n+1).fill(1n));for(let n=1;n<C.length;n++)for(let j=1;j<n;j++)C[n][j]=C[n-1][j-1]+C[n-1][j];
const bin=(n,j)=>j>=0&&j<=n?C[n][j]:0n;
const sign=x=>x%2?-1n:1n;
function tt(f,ord){
 const t=set();
 for(const[z,v]of f){const[x,y,b,a]=ex(z);for(let i=0;i<=Math.min(x,ord);i++)for(let j=0;j<=Math.min(y,ord-i);j++)inc(t,k(i,j,b,a),v*bin(x,i)*bin(y,j));}
 return t;
}
function fromTaylor(f){
 const out=set();
 for(const[z,v]of f){const[x,y,b,a]=ex(z);for(let i=0;i<=x;i++)for(let j=0;j<=y;j++)inc(out,k(i,j,b,a),v*bin(x,i)*bin(y,j)*sign(x+y-i-j));}
 return out;
}
let witnesses=0,slots=0,jetChecks=0,paramChecks=0,outerOnly=0;
const ck=(x,...a)=>{if(!x)throw Error(JSON.stringify(a));};
for(const [m,q,a,c,extra] of [[2,2,5,3,3],[2,3,6,4,2],[3,3,6,5,2],[3,4,7,6,1],[4,4,8,6,2],[4,5,9,7,2]]){
 ck(a+c-2*q-2===m,"valid margins");
 const g=a+c-q,J=2*m+2+extra;
 for(let t=0;t<=q-m;t++)for(let ash=0;ash<=1;ash++)for(let bj=2;bj<=J-2*m;bj++){const outer=true;
   const p0=sm(pow(Lam,2),new Map([[k(a-q-2+q-m-t,c-q+t,bj,ash),1n]]));
   const prescribed=set();for(let e=0;e<m;e++)add(prescribed,sm(sm(pow(D,m-1-e),pow(H,e)),p0));
   const partial=new Map(prescribed);
   if(outer){const u=a-2,v=g-u;
     ck(u>=0&&v>=0&&v<=c,'supported outer-only correction');
     add(partial,sm(sm(pow(D,m-1),new Map([[k(u,v,bj,ash),-2n]])),add(new Map(U),V)));
   }
   const cc=add(partial,fromTaylor(tt(partial,q+1)),-1n);
   const goal=sm(G,cc),high=set();
   for(const[z,v]of goal){
     const[x,y,b,A]=ex(z);
     ck(x+y<=q+2||x+y>=g,"cleared gap is empty");
     ck(x<=a&&y<=c+2&&b>=2&&b<=J,"outer caps and genuine b slots");
     if(x+y>=g)inc(high,k(a-x,c+2-y,b,A),v);
   }
   ck(tt(goal,q+2).size===0,"full target Taylor vanishing");
   const Hinv=tt(high,q+2),pieces=[set(),set(),set()];
   for(const[z,v]of Hinv){
     const[x,y,b,A]=ex(z);
     ck(x+y>=2,"no high value or first jet");
     ck(!outer||x!==1||y!==1,'outer-only mixed quadratic cancellation');
     const r=outer?(x>=2?2:0):Math.min(x,2);
     inc(pieces[r],k(x-r,y-(2-r),b,A),v);
   }
   const ps=[];
   for(let r=0;r<=2;r++){
     const h=fromTaylor(pieces[r]),back=set();
     for(const[z,v]of h){const[x,y,b,A]=ex(z);inc(back,k(a-r-x,c+r-y,b-(2-r),A),v);}
     const f=add(new Map(back),fromTaylor(tt(back,q)),-1n);
     ck(tt(f,q).size===0,"actual source Taylor order");
     for(const[z]of f){
       const[x,y,b,A]=ex(z);ck(x<=a-r&&y<=c+r&&b<=J&&A<=m+ash,"actual source coordinate/parameter caps");
       ck(x+y<=q||x+y>=g,"actual source opposing triangles");slots++;
     }
     ps.push(f);jetChecks++;
   }
   const actual=set();
   for(let r=0;r<=2;r++)add(actual,sm(ps[r],sm(pow(U,r),sm(pow(V,2-r),pow(bb,2-r)))));
   ck(add(actual,goal,-1n).size===0,"exact literal three-shift equality over the integers");
   let gap=0;for(const[z]of cc){const[x,y,b,A]=ex(z);if(x+y===q+2){ck(b>=bj&&b<=bj+2*(m-1),"genuine seed in central slots");gap++;paramChecks++;}}
   ck(gap>0,"nonzero higher-width gap witness");
   witnesses++;if(outer){ck(ps[1].size===0,'outer pair has no middle coefficient');outerOnly++;}
 }
}
console.log(JSON.stringify({witnesses,slots,jetChecks,paramChecks,outerOnly}));
}

{
 const g=fam(2,0,5,3,1,0,2), r=rank(g);
 const pairRuns=[[0,1],[0,2],[1,2]].map(([i,j])=>rank([g[i],g[j]]));
 if(r!==35||pairRuns.some(x=>x!==24))throw Error("J=0 multiway witness lost");
 console.log({genuineFixedWidth:36-r,allPairRanks:pairRuns});
}
