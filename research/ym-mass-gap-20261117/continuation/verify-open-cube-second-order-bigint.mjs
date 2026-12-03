// Exact outward decimal interval arithmetic with BigInt. Every endpoint is an integer multiple of 10^-36.
// All input constants are exact integers or dyadic quarters, except square roots enclosed by exact integer squaring.
// No IEEE floating-point operations enter the interval endpoints.
const UNIT=10n**36n;
const ab=x=>x<0n?-x:x;
function floor(n,d){if(d===0n)throw Error("zero denominator");if(d<0n){n=-n;d=-d;}const q=n/d;return (n<0n&&n%d!==0n)?q-1n:q;}
const ceil=(n,d)=>-floor(-n,d);
function exactScalar(n){
 if(!Number.isSafeInteger(n*4))throw Error("non-dyadic exact constant");
 const t=BigInt(n*4)*(UNIT/4n);return [t,t];
}
const I=exactScalar,Z=I(0),O=I(1);
const sum=(a,b)=>[a[0]+b[0],a[1]+b[1]], neg=a=>[-a[1],-a[0]], sub=(a,b)=>sum(a,neg(b));
const min=v=>v.reduce((a,b)=>a<b?a:b),max=v=>v.reduce((a,b)=>a>b?a:b);
const prod=(a,b)=>{const w=[a[0]*b[0],a[1]*b[0],a[0]*b[1],a[1]*b[1]];return [floor(min(w),UNIT),ceil(max(w),UNIT)];};
const div=(a,b)=>{if(b[0]<=0n&&b[1]>=0n)throw Error("interval division by zero");
 const q=[],r=[];for(const x of a)for(const y of b){q.push(floor(x*UNIT,y));r.push(ceil(x*UNIT,y));}
 return [min(q),max(r)];};
const scale=(a,n,d=1)=>d===1?prod(a,I(n)):div(prod(a,I(n)),I(d));
const pow=(a,n)=>Array(n).fill(a).reduce(prod,O), sumAll=arr=>arr.reduce(sum,Z), prodAll=arr=>arr.reduce(prod,O);
function radical(n,a,b,d){if(a*a>=n*d*d||b*b<=n*d*d)throw Error("invalid radical bounds");return [floor(a*UNIT,d),ceil(b*UNIT,d)];}
const rt2=radical(2n,141421356237309504880168872420969807856n,141421356237309504880168872420969807857n,100000000000000000000000000000000000000n),
  rt15=radical(15n,387298334620741688517926539978239961083n,387298334620741688517926539978239961084n,100000000000000000000000000000000000000n);
const r4=sub(I(3),scale(rt2,2)),r6=sub(I(4),rt15), r42=pow(r4,2);
const dot=(a,b)=>sumAll(a.map((x,i)=>prod(x,b[i]))), zero=(n,m=n)=>Array.from({length:n},()=>Array(m).fill(Z)), eye=n=>zero(n).map((r,i)=>r.map((x,j)=>i===j?O:Z)), tr=A=>A[0].map((_,j)=>A.map(r=>r[j])),
  mul=(A,B)=>{const T=tr(B);return A.map(r=>T.map(s=>dot(r,s)));}, mm=(A,B)=>mul(mul(A,B),tr(A)),
  sm=(A,s)=>A.map(r=>r.map(x=>prod(x,s))), am=(A,B)=>A.map((r,i)=>r.map((x,j)=>sum(x,B[i][j]))), mv=(A,v)=>A.map(r=>dot(r,v));
function inv(A){const n=A.length,E=eye(n),M=A.map((r,i)=>r.concat(E[i]));
 for(let i=0;i<n;i++){let j=i;for(let k=i+1;k<n;k++)if(ab(M[k][i][0])>ab(M[j][i][0]))j=k;[M[i],M[j]]=[M[j],M[i]];const v=M[i][i];M[i]=M[i].map(x=>div(x,v));
  for(let k=0;k<n;k++)if(k!==i){const c=M[k][i];M[k]=M[k].map((x,j)=>sub(x,prod(c,M[i][j])));}}
 return M.map(r=>r.slice(n));
}
const edges=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]], cotree=[5,8,9,10,11], faces=[];
const eo=edges.map(e=>e[0].toString(2).replaceAll("0","").length%2?e.slice().reverse():e),D=zero(12,7),J=zero(12,5);
eo.forEach(([s,t],i)=>{if(s)D[i][s-1]=O;if(t)D[i][t-1]=I(-1);const k=cotree.indexOf(i);if(k>=0)J[i][k]=O;});
function face(v,i,j){let vs=[v,v+(1<<i),v+(1<<i)+(1<<j),v+(1<<j),v];return vs.slice(0,-1).map((s,a)=>{const t=vs[a+1];const k=eo.findIndex(e=>e[0]===s&&e[1]===t||e[1]===s&&e[0]===t);return [k,eo[k][0]===s?1:-1];});}
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)faces.push(face(0,i,j),face(1<<(3-i-j),i,j));
const BJ=faces.map(f=>{const r=Array(5).fill(Z);for(const [e,s] of f)if(cotree.includes(e))r[cotree.indexOf(e)]=I(s);return r;});
const Q=mul(tr(BJ),BJ),G=inv(mul(tr(D),D)),M=mul(mul(G,tr(D)),J),S=am(eye(5),sm(mul(mul(tr(J),D),M),I(-1))),Si=inv(S),L=mul(Si,Q);
const P4=sm(am(sm(eye(5),I(6)),sm(L,I(-1))),I(.5)),P6=am(eye(5),sm(P4,I(-1)));
const C4=sm(mul(P4,Si),div(O,scale(rt2,4))), C6=sm(mul(P6,Si),div(O,scale(rt15,2))),C=am(C4,C6);
const rC=am(sm(C4,r4),sm(C6,r6)), RP=am(sm(P4,r4),sm(P6,r6));
const XY=zero(10), P=zero(17);
for(let i=0;i<5;i++)for(let j=0;j<5;j++){
 XY[i][j]=XY[i+5][j+5]=P[i][j]=P[i+5][j+5]=C[i][j];
 XY[i][j+5]=XY[i+5][j]=P[i][j+5]=P[i+5][j]=rC[i][j];
}
for(let i=0;i<7;i++)for(let j=0;j<7;j++)P[i+10][j+10]=G[i][j];
const TR=eye(10).map(r=>r.concat(Array(7).fill(Z))).concat(M.map((r,i)=>r.concat(r.map(neg)).concat(eye(7)[i])));
const CC=mm(TR,P),T=eye(5).concat(RP).concat(mul(M,am(eye(5),sm(RP,I(-1)))));
const U4=mm(T,C4), U6=mm(T,C6);
const words=[];
for(const [i,[s,e]] of eo.entries()){const x=cotree.indexOf(i);words.push([1,[[x,-1],[s?s+9:-1,1],[x>=0?x+5:-1,1],[e?e+9:-1,-1]].filter(a=>a[0]>=0)]);}
for(const f of faces)for(const shift of [0,5])words.push([.5,f.filter(([e])=>cotree.includes(e)).map(([e,s])=>[cotree.indexOf(e)+shift,s])]);
const triples=[];
for(const [w,A] of words)for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=j+1;k<A.length;k++)triples.push([w*A[i][1]*A[j][1]*A[k][1],A[i][0],A[j][0],A[k][0]]);
const perms=[[0,1,2,1],[0,2,1,-1],[1,0,2,-1],[1,2,0,1],[2,0,1,1],[2,1,0,-1]];
const D0=[Z,Z,Z,Z], da=(a,b)=>a.map((x,i)=>sum(x,b[i])), ds=(a,n,d=1)=>a.map(x=>scale(x,n,d));
const dp=(a,b)=>[prod(a[0],b[0]),sum(prod(a[0],b[1]),prod(a[1],b[0])),sum(prod(a[0],b[2]),prod(a[2],b[0])),sumAll([prod(a[0],b[3]),prod(a[1],b[2]),prod(a[2],b[1]),prod(a[3],b[0])])];
function momentTerms(Cq) {
 const M4=(i,j,k,l)=>da(ds(dp(Cq[i][j],Cq[k][l]),9),ds(da(dp(Cq[i][k],Cq[j][l]),dp(Cq[i][l],Cq[j][k])),3));
 let ES4=D0,ES3sq=D0,EJ=D0;
 for(const [weight,A] of words){
  function ej(vars){
    if(vars.length===1){const [i]=vars[0];return ds(dp(Cq[i][i],Cq[i][i]),-15,24);}
    if(vars.length===2){const [i,si,ni]=vars[0], [j,sj,nj]=vars[1];if(ni===2&&nj===2)return ds(M4(i,i,j,j),-1,4);
      const k=ni===3?i:j;return ds(dp(Cq[k][k],Cq[i][j]),-si*sj*15,6);}
    if(vars.length===3){const [i]=vars.find(v=>v[2]===2), [[j,sj],[k,sk]]=vars.filter(v=>v[2]===1);return ds(M4(i,i,j,k),-sj*sk,2);}
    const [[i,si],[j,sj],[k,sk],[l,sl]]=vars;return ds(da(da(M4(i,j,k,l),ds(M4(i,k,j,l),-1)),M4(i,l,j,k)),-si*sj*sk*sl);
  }
  function walk(d,left,vars){if(d===A.length){if(!left)ES4=da(ES4,ds(ej(vars),weight));return;}
    for(let n=0;n<=left;n++)walk(d+1,left-n,n?vars.concat([[...A[d],n]]):vars);}
  walk(0,4,[]);
 }
 for(const [a,...I] of triples)for(const [b,...J] of triples)for(const [p,q,r,s] of perms)
   ES3sq=da(ES3sq,ds(dp(dp(Cq[I[0]][J[p]],Cq[I[1]][J[q]]),Cq[I[2]][J[r]]),6*a*b*s));
 for(let i=0;i<17;i++)EJ=da(EJ,ds(Cq[i][i],i<10?.5:1));
 return [ES3sq,ES4,EJ];
}
const base=CC.map(r=>r.map(x=>[x,Z,Z,Z]));
const dTemp=momentTerms(base).map(x=>x[0]);let cVac=sum(sub(scale(dTemp[0],.5),dTemp[1]),neg(dTemp[2]));
const norm=Array(4).fill(Z);
for(const [a,...I] of triples)for(const [b,...J] of triples)for(const [p,q,r,s] of perms) for(let k=0;k<8;k++){
 const F=[p,q,r],n=k.toString(2).replaceAll("0","").length;
 const v=prodAll(F.map((f,i)=>((k>>i)&1?U6:U4)[I[i]][J[f]]));norm[n]=sum(norm[n],scale(v,6*a*b*s));
}
for(let i=0;i<4;i++)cVac=sum(cVac,div(norm[i],sub(O,prod(pow(r4,3-i),pow(r6,i)))));

function diag(a,b){
 const p=a.concat(Array(12).fill(Z)), q=Array(5).fill(Z).concat(b,Array(7).fill(Z)), qL=Array(5).fill(Z).concat(a,Array(7).fill(Z));
 const mx=mv(CC,p),my=mv(CC,q),vl=dot(p,mx),vr=dot(q,my),cm=dot(p,my);
 const Cq=CC.map((r,i)=>r.map((c,j)=>[c,scale(prod(mx[i],mx[j]),2),scale(prod(my[i],my[j]),2),scale(prod(cm,sum(prod(mx[i],my[j]),prod(my[i],mx[j]))),4)]));
 const vvprod=prod(vl,vr);
 const obs=v=>div(sum(v[3],scale(prod(pow(cm,2),v[0]),6)),scale(vvprod,6));
 const direct=momentTerms(Cq).map(obs);
 const K2=sub(sub(scale(direct[0],.5),direct[1]),direct[2]);
 const uu=mv(U4,q), vv=mv(U6,q), ua=mv(U4,qL), va=mv(U6,qL), ma=mv(CC,qL);
 const c4=dot(qL,uu), c6=dot(qL,vv);
 const BL=zero(17).map((r,i)=>r.map((_,j)=>[[1,0,U4[i][j]],[0,1,U6[i][j]]]));
 const DA=zero(17).map((r,i)=>r.map((_,j)=>[[1,0,scale(prod(ma[i],ua[j]),2)],[0,1,scale(prod(ma[i],va[j]),2)]]));
 const DB=zero(17).map((r,i)=>r.map((_,j)=>[[1,0,scale(prod(uu[i],my[j]),2)],[0,1,scale(prod(vv[i],my[j]),2)]]));
 const DD=zero(17).map((r,i)=>r.map((_,j)=>{
    const a=[[1,0,uu[i]],[0,1,vv[i]]],b=[[1,0,ua[j]],[0,1,va[j]]],c=[[1,0,c4],[0,1,c6]],arr=[];
    for(const [h,k,z] of c){arr.push([h,k,scale(prodAll([z,ma[i],my[j]]),4)]);
      for(const [l,m,t] of a)for(const [n,o,w] of b)arr.push([h+l+n,k+m+o,scale(prodAll([z,t,w]),4)]);}
    return arr;
 }));
 const csq=[[2,0,scale(pow(c4,2),6)],[1,1,scale(prod(c4,c6),12)],[0,2,scale(pow(c6,2),6)]], spec=zero(8);
 const generate=(c,ls)=>{function run(a,i,j,s){if(a===ls.length){spec[i][j]=sum(spec[i][j],s);return;}
     for(const [u,v,p] of ls[a])run(a+1,i+u,j+v,prod(s,p));}run(0,0,0,c);};
 for(const [a,...I] of triples)for(const [b,...J] of triples)for(const [p,q,r,s] of perms){
   const W=[p,q,r],scalar=div(exactScalar(a*b*s),vvprod),B=[],A1=[],A2=[],X=[];
   for(let k=0;k<3;k++){const i=I[k],j=J[W[k]];B.push(BL[i][j]);A1.push(DA[i][j]);A2.push(DB[i][j]);X.push(DD[i][j]);}
   generate(scalar,B.concat([csq]));
   for(let i=0;i<3;i++)generate(scalar,B.map((b,k)=>k===i?X[k]:b));
   for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)generate(scalar,B.map((b,k)=>k===i?A1[k]:k===j?A2[k]:b));
 }
 const terms=[];let feedback=Z;
 for(const d of [3,5])for(let j=0;j<=d;j++){
   const i=d-j, den=sub(r42,prod(pow(r4,i),pow(r6,j))); if(den[0]<=0n)throw Error('nonpositive odd-sector denominator'); const t=div(spec[i][j],den);
   terms.push({i,j,norm:spec[i][j],den,t});feedback=sum(feedback,t);
 }
 const normalized=sub(sum(K2,feedback),div(prod(cVac,pow(cm,2)),vvprod));
 return {vl,vr,cm,direct,K2,terms,feedback,normalized};
}
const A=mul([BJ[0]],P4)[0],B=mul([BJ[2]],P4)[0],AB=A.map((x,i)=>sum(x,B[i]));
const AA=diag(A,A),BB=diag(B,B),AP=diag(AB,AB),AX=diag(A,B);
const d=AA.normalized,e=AX.normalized,p=AP.normalized, branches=[sum(d,scale(e,2)),sub(d,e),sub(sub(scale(p,2),d),e)];
if(!(branches[0][0]>0n && branches[1][1]<0n && branches[2][1]<0n && branches[2][1]<branches[1][0]))throw Error("failed strict interval signs/order");
function fmt(x){const y=ab(x).toString().padStart(37,'0');return (x<0n?'-':'')+y.slice(0,-36)+'.'+y.slice(-36);}
function dec(str){const [a,b=""]=str.replace(/^-/,"").split(".");const v=BigInt(a)*UNIT+BigInt(b.padEnd(36,"0"));return str.startsWith("-")?-v:v;}
const broad=[["0.01776219736626","0.01776219736628"],["-0.00293587011075","-0.00293587011073"],["-0.00339582716580","-0.00339582716577"]];
for(let i=0;i<3;i++)if(branches[i][0]<dec(broad[i][0])||branches[i][1]>dec(broad[i][1]))throw Error("reported interval not reproduced");
const latticeLogShifts=branches.map(x=>neg(div(x,r42)));
console.log(JSON.stringify({vacuum:cVac,dTemp,norm,AA,BB,AP,AX,branches,latticeLogShifts},(_,v)=>typeof v==="bigint"?fmt(v):v,2));
