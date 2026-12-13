// Central cut against all eight spokes via literal finite-field full minors.
const P=65521,C=(v)=>{v%=P;return v<0?v+P:v},check=(x,m)=>{if(!x)throw Error(m)};
const ch=(n,k)=>{if(k<0||k>n)return 0;let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return Number(b%BigInt(P))};
const inv=(x)=>{let v=1;for(let k=P-2;k;k>>=1,x=C(x*x))if(k&1)v=C(v*x);return v};
const fs=(x,n)=>{if(x<n||n<0)return 0;let a=1;for(let i=0;i<n;i++)a=C(a*(x-i));return a};
const pow=(x,n)=>{let y=1;for(;n;n>>=1,x=C(x*x))if(n&1)y=C(y*x);return y};
function basis(ds){
 const future=ds.map((_,i)=>ds.slice(i+1).reduce((a,b)=>a+b,0)),out=[];
 function go(i,S,A){
  if(i===6){if(S.length===0)out.push(A);return}
  let min=Math.max(0,Math.ceil((S.length+ds[i]-future[i])/2));
  for(let c=min;c<=Math.min(ds[i],S.length);c++){const b=S.slice(0,S.length-c);b.push(...Array(ds[i]-c).fill(i));go(i+1,b,A.concat(S.slice(S.length-c).map(x=>[x,i])))}
 }
 go(0,[],[]);return out;
}
function central(n,q, options={}){
 const s=q+1,m=n-q,d=n-4*s+1;
 check(d>0,"positive apolar quotient");
 const delta=5*q+3-n,L=options.reduced?n-3*(Math.floor((n-3*s+1)/2)+1):n;
 check(L>=q,"residual leaf labels");const B=basis([q,q,L,L,L,L]),dim=(L+1)*s*s-q*s*(q+2)/2;
 check(B.length===dim,"full original noncrossing dimension");
 const bp=Array.from({length:m+1},(_,k)=>C(ch(m,k)*(k%2?-1:1)));
 const single=Array.from({length:d},(_,r)=>Array.from({length:n+1},(_,a)=>Array.from({length:s+1},(_,h)=>C(ch(s,h)*ch(s,a-r-s-h)*C(fs(a,a-r)*fs(n-a,4*s-a+r))))));
 const piv=new Map(),to=d*d,ti=s*s,degree=L+2*s;
 const coords=t=>[[1,0],[0,1],[1,1],[1,t]];
 function evalBasis(word,t,provided){
  const cs=provided??coords(t), G=new Int32Array(ti);G[0]=1;let ax=0,by=0,scalar=1;
  for(const [u,v] of word) {
   if(u>=2){let a=cs[u-2],b=cs[v-2];scalar=C(scalar*(a[0]*b[1]-a[1]*b[0]));continue;}
   if(v>=2){
    const [c,d0]=cs[v-2];
    if(u===0){check(ax<q,"X cap");for(let x=ax+1;x>=0;x--)for(let y=0;y<=by;y++)G[x*s+y]=C(d0*G[x*s+y]-(x?c*G[(x-1)*s+y]:0));ax++;}
    else {check(by<q,"Y cap");for(let x=0;x<=ax;x++)for(let y=by+1;y>=0;y--)G[x*s+y]=C(d0*G[x*s+y]-(y?c*G[x*s+y-1]:0));by++;}
   }else{
    check(ax<q&&by<q,"center edge degree");const V=new Int32Array(ti);
    for(let x=0;x<=ax;x++)for(let y=0;y<=by;y++){const val=G[x*s+y];V[x*s+y+1]=C(V[x*s+y+1]+val);V[(x+1)*s+y]=C(V[(x+1)*s+y]-val);}
    G.set(V);ax++;by++;
   }
  }
  check(ax===q&&by===q,"exact physical residual degree");
  for(let j=0;j<ti;j++)G[j]=C(scalar*G[j]);return G;
 }
 for(let t=2;t<2+degree+1;t++){
  const powers=Array.from({length:s+1},(_,h)=>pow(t,h));
  const D=single.map(row=>row.map(coeff=>C(coeff.reduce((a,b,h)=>a+b*powers[h],0))));
  const M=Array.from({length:to},()=>new Int32Array(ti));
  for(let u=0;u<d;u++)for(let v=0;v<d;v++)for(let a=0;a<s;a++)for(let b=0;b<s;b++){
   let v1=0;for(let j=0;j<=m;j++)v1+=C(bp[j]*D[u][a+j])*D[v][b+m-j];M[u*d+v][a*s+b]=C(v1);
  }
  const basisAt=B.map(w=>evalBasis(w,t));
  for(let j=0;j<to;j++){
   if(!M[j].some(Boolean))continue;
   const r=Int32Array.from(basisAt,G=>C(G.reduce((a,b,k)=>a+b*M[j][k],0)));
   for(let k=0;k<dim;k++)if(r[k]){
    const v=piv.get(k);if(!v){const p=inv(r[k]);for(let l=k;l<dim;l++)r[l]=C(r[l]*p);piv.set(k,r);break;}
    const p=r[k];for(let l=k;l<dim;l++){const val=r[l]-p*v[l];r[l]=C(val);}
   }
   if(piv.size===dim)return {n,q,d,dimension:dim,rank:piv.size,L,testedNodes:t-1};
  }
 }
 const normalRank=piv.size;
 if(options.integral&&options.reduced){
  const alpha=Math.floor((n-3*s+1)/2)+1,num=2*s-1-alpha, nn=n+1;
  const tests=[];
  const factorial=Array.from({length:nn},(_,a)=>C(fs(a,a)*fs(n-a,n-a)));
  function tester(ord){const f=Array.from({length:num},()=>new Int32Array(nn));return {ord,f};}
  function addF(f,z,oneCount,b){if(z<num)for(let a=0;a<nn;a++)f[z][a]=C(f[z][a]+C(b*ch(s,a-oneCount))*factorial[a]);}
  for(let a=0;a<s;a++)if(2*a+1>alpha){
    const X=Array.from({length:a},(_,i)=>Array.from({length:a+1},(_,j)=>fs(s+j,q-a+1+i)));
    for(let j=0;j<a;j++){
     let n0=j;while(n0<a&&!X[n0][j])n0++;check(n0<a,"Hermite test full minor");[X[j],X[n0]]=[X[n0],X[j]];
     const l=inv(X[j][j]);for(let k=j;k<=a;k++)X[j][k]=C(X[j][k]*l);
     for(let k=0;k<a;k++)if(k!==j){const b=X[k][j];for(let m0=j;m0<=a;m0++)X[k][m0]=C(X[k][m0]-b*X[j][m0]);}
    }
    const coef=X.map(r=>C(-r[a])).concat([1]);
    const u=tester(2*a+1);for(let j=0;j<=a;j++)addF(u.f,a-j,n-2*s-j,coef[j]*((a-j)%2?-1:1));tests.push(u);
  }
  for(let v=0;v<d;v++){
   const u=tester(Infinity);for(let j=0;j<=s;j++)addF(u.f,j,s+j+d-1-v,ch(s,j));tests.push(u);
  }
  const weights=Array.from({length:num},()=>new Int32Array(L+1));
  let poly=[1];
  for(let i=0;i<=L;i++){
   for(let j=0;j<Math.min(num,poly.length);j++)for(let z=0;z<=i;z++)weights[j][z]=C(weights[j][z]+poly[j]*ch(i,z)*((i-z)%2?-1:1));
   const nv=new Array(poly.length+1).fill(0),i1=inv(i+1);
   for(let j=0;j<poly.length;j++){nv[j]=C(nv[j]-C(i*poly[j])*i1);nv[j+1]=C(nv[j+1]+poly[j]*i1);}
   poly=nv;
  }
  const rows=[];
  for(const u of tests)for(const v of tests){
   if(u.ord===Infinity&&v.ord===Infinity)continue;
   const kmax=Math.min(u.ord,v.ord)-alpha;
   const T=Array.from({length:kmax},()=>new Int32Array(ti));
   for(let k=0;k<kmax;k++)for(let a=0;a<s;a++)for(let b=0;b<s;b++){
    let vv=0;
    for(let h=0;h<=k;h++)for(let j=0;j<=m;j++)vv+=C(bp[j]*u.f[h][a+j])*v.f[k-h][b+m-j];
    T[k][a*s+b]=C(vv);
   }
   for(let jet=0;jet<kmax;jet++)rows.push([T,jet]);
  }
  for(let e=0;e<4;e++)for(let f=e+1;f<4;f++){
   const cs=[[0,0],[0,0],[0,0],[0,0]];cs[e]=[1,0];cs[f]=[1,0];
   const other=[0,1,2,3].filter(i=>i!==e&&i!==f);cs[other[0]]=[0,1];cs[other[1]]=[1,1];
   const data=B.map(word=>{
    const co=Array.from({length:num},()=>new Int32Array(ti));
    for(let z=0;z<=L;z++){
     cs[f]=[1,z];const G=evalBasis(word,0,cs);
     for(let k=0;k<num;k++)if(weights[k][z])for(let j=0;j<ti;j++)co[k][j]=C(co[k][j]+weights[k][z]*G[j]);
    }return co;
   });
   for(const [T,jet] of rows){
    let row=Int32Array.from(data,G=>{let a=0;for(let k=0;k<=jet;k++)for(let b=0;b<ti;b++)a+=G[jet-k][b]*T[k][b];return C(a);});
    for(let k=0;k<dim;k++)if(row[k]){
      const old=piv.get(k),p=row[k];if(!old){const z=inv(p);for(let l=k;l<dim;l++)row[l]=C(row[l]*z);piv.set(k,row);break;}
      for(let l=k;l<dim;l++)row[l]=C(row[l]-p*old[l]);
    }
    if(piv.size===dim)return {n,q,d,dimension:dim,L,normalRank,rank:piv.size,testedNodes:degree+1};
   }
  }
 }
 return {n,q,d,dimension:dim,normalRank,rank:piv.size,L,testedNodes:degree+1};
}

// Exact coefficient/multiplicity checks for the central collision result.
const B=(n,k)=>{if(k<0||k>n)return 0n;let p=1n;for(let i=1;i<=k;i++)p=p*BigInt(n-i+1)/BigInt(i);return p};
function det0(A){let d=1n;for(let k=0;k<A.length-1;k++){const p=A[k][k];check(p!==0n,"nonzero leading minor");for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){const v=A[i][j]*p-A[i][k]*A[k][j];check(v%d===0n,"exact Bareiss division");A[i][j]=v/d;}d=p;}return A.at(-1).at(-1);}
function analytical(){
 let jets=0,smith=0,rankPredictors=0;
 for(let q=1;q<=16;q++){
  const s=q+1;
  for(let n of [...new Set([4*q+3,5*q,5*q+3,5*q+4])].filter(n=>n>=4*q+3)){
   for(let k=1;k<=s;k++){
    const aa=Array.from({length:k},(_,i)=>i+s),bb=Array.from({length:k},(_,i)=>i+s-k);
    const v=aa.reduce((a,b)=>a+b,0)-bb.reduce((a,b)=>a+b,0);
    check(v===k*k,"exact determinantal valuation");
    check(det0(aa.map(r=>bb.map(h=>B(n-h,r-h))))>0n,"valuation minimizing integer Smith minor");smith++;
   }
   if(n>5*q+3)continue;
   const m=n-q,aMax=Math.floor((n-3*s+1)/2);
   for(let r=0;r<=aMax;r++)for(let t=Math.max(0,r-q);t<=r+q;t++){
    const k=q-r+t,len=s-Math.abs(r-t),lo=s+t,hi=n-s-r,shift=lo-Math.max(0,k-q);
    check(lo+hi===m+k&&len<=hi-lo+1&&shift>=0&&shift<=m,"exact torus anti-diagonal geometry");
    check(det0(Array.from({length:len},(_,i)=>Array.from({length:len},(_,j)=>B(m,shift+i-j))))>0n,"central physical jet determinant");jets++;
   }
   const dd=n+1-4*s,alpha=aMax+1,
    lost=Array.from({length:s},(_,i)=>Math.max(2*i+1-alpha,0)).reduce((a,b)=>a+b,0),
    tensor=Array.from({length:s},(_,i)=>Array.from({length:s},(_,j)=>Math.max(Math.min(2*i+1,2*j+1)-alpha,0))).flat().reduce((a,b)=>a+b,0);
   check(dd>=0&&2*dd*lost+tensor>0,"nontrivial extra integral-collision tests");rankPredictors++;
  }
 }
 return {jets,smith,rankPredictors};
}

function originalNine(n,q,previous){
 const f=String.raw;
 const impl="const J=new Map(),m=n-q,G=[E[8],...E.slice(0,8)],s=dim([q,q,n,n,n,n]);for(const [i,j] of G){const d=Array(6).fill(n);d[i]=q;d[j]=q;const b=pow(bracket[i][j],m),words=noncrossing(d);check(words.length===s,'full original bracket dimensions');for(const M of words)insert(J,mul(b,bare(M)));}return J.size;";
 return new Function("n","q",previous.split("function spec(n,q)")[0]+impl)(n,q);
}
const claimed=[[8,1,225],[7,1,189],[13,2,798],[12,2,717],[18,3,1938],[17,3,1794],[23,4,3840],[22,4,3615],[28,5,6699],[27,5,6375],[33,6,10710],[32,6,10269],[38,7,16068],[37,7,15492],[43,8,22968],[42,8,22239],[48,9,31605],[47,9,30705],[11,2,636],[21,4,3390],[26,5,6051],[31,6,9828],[36,7,14916],[20,4,3165],[25,5,5727],[30,6,9387]];
function runCases(wide,previous){
 console.log(analytical());
 for(const [n,q,r] of claimed){
  if(!wide&&q>5)continue;
  const R=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3;check(r===9*R-12*J,"matching rank");
  if(n===7||n===11){if(previous){const rank=originalNine(n,q,previous);check(rank===r,"original matching minor");console.log({n,q,rank,mode:"original"});}continue;}
  const x=central(n,q,{reduced:true,integral:true});check(x.rank===x.dimension,"no central residual at listed exact grade");console.log({...x,nineRank:r});
 }
}
if(typeof process==="object"&&process.versions?.node){
 const [fs,crypto]=await Promise.all([import("node:fs/promises"),import("node:crypto")]);
 const file=await fs.readFile(new URL("verify-paper-ii-eight-spoke-relations.mjs",import.meta.url));
 const pin=crypto.createHash("sha1").update("blob "+file.length+"\0").update(file).digest("hex");
 check(pin==="15b8582f0aea985f1a4711023d13567f1579b8e5","immutable original chart");
 runCases(process.argv.includes("--full"),file.toString("utf8"));
}
