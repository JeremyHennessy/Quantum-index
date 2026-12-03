
const zero=(n,m=n)=>Array.from({length:n},()=>Array(m).fill(0)), eye=n=>zero(n).map((r,i)=>r.map((x,j)=>Number(i===j))), tr=A=>A[0].map((_,j)=>A.map(r=>r[j])), mul=(A,B)=>{const T=tr(B);return A.map(r=>T.map(s=>r.reduce((a,x,i)=>a+x*s[i],0)));}, sc=(A,s)=>A.map(r=>r.map(x=>x*s)), ad=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j])), mat=(A,B)=>mul(mul(A,B),tr(A));
function inv(A){const n=A.length,M=A.map((r,i)=>r.concat(eye(n)[i]));for(let i=0;i<n;i++){let j=i;for(let k=i+1;k<n;k++)if(Math.abs(M[k][i])>Math.abs(M[j][i]))j=k;[M[i],M[j]]=[M[j],M[i]];const v=M[i][i];M[i]=M[i].map(x=>x/v);for(let k=0;k<n;k++)if(k!==i){const c=M[k][i];M[k]=M[k].map((x,j)=>x-c*M[i][j]);}}return M.map(r=>r.slice(n));}
const edges=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]], covTree=[5,8,9,10,11], faces=[];
const bit=n=>n.toString(2).replaceAll("0","").length;
const eo=edges.map(e=>bit(e[0])%2?e.slice().reverse():e),di=zero(12,7),je=zero(12,5);
eo.forEach(([s,t],i)=>{if(s)di[i][s-1]=1;if(t)di[i][t-1]=-1;const k=covTree.indexOf(i);if(k>=0)je[i][k]=1;});
function face(v,i,j){let vs=[v,v+(1<<i),v+(1<<i)+(1<<j),v+(1<<j),v];return vs.slice(0,-1).map((s,a)=>{const t=vs[a+1];const k=eo.findIndex(e=>e[0]===s&&e[1]===t||e[1]===s&&e[0]===t);return [k,eo[k][0]===s?1:-1];});}
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let k=3-i-j;faces.push(face(0,i,j),face(1<<k,i,j));}
const BJ=faces.map(f=>{const r=Array(5).fill(0);for(const [e,s] of f)if(covTree.includes(e))r[covTree.indexOf(e)]=s;return r;});
const Q=mul(tr(BJ),BJ), G=inv(mul(tr(di),di)), M=mul(mul(G,tr(di)),je), S=ad(eye(5),sc(mul(mul(tr(je),di),M),-1)), Si=inv(S), L=mul(Si,Q);
const P4=sc(ad(sc(eye(5),6),sc(L,-1)),.5), P6=ad(eye(5),sc(P4,-1));
const r4=3-Math.sqrt(8),r6=4-Math.sqrt(15), C4=sc(mul(P4,Si),1/(2*Math.sqrt(8))), C6=sc(mul(P6,Si),1/(2*Math.sqrt(15))), C=ad(C4,C6);
const rC=ad(sc(C4,r4),sc(C6,r6));
const C_xy=zero(10);for(let i=0;i<5;i++)for(let j=0;j<5;j++){C_xy[i][j]=C[i][j];C_xy[5+i][5+j]=C[i][j];C_xy[i][5+j]=rC[i][j];C_xy[5+i][j]=rC[i][j];}
const TR=eye(10).map(r=>r.concat(Array(7).fill(0))).concat(M.map((r,i)=>r.concat(r.map(x=>-x)).concat(eye(7)[i])));
const CG=zero(17);for(let i=0;i<17;i++)for(let j=0;j<17;j++)CG[i][j]=i<10&&j<10? C_xy[i][j] : i>=10&&j>=10?G[i-10][j-10]:0;
const CC=mat(TR,CG);
const transf=tr(eye(5).concat(ad(sc(P4,r4),sc(P6,r6))).concat(mul(M,ad(eye(5),sc(ad(sc(P4,r4),sc(P6,r6)),-1))))) // transpose not needed below
const T=tr(transf);
const U4=mat(T,C4), U6=mat(T,C6);
const words=[];
for(const [i,[s,e]] of eo.entries()){const x=covTree.indexOf(i);words.push([1,[[x,-1],[s?s+9:-1,1],[x>=0?x+5:-1,1],[e?e+9:-1,-1]].filter(a=>a[0]>=0)]);}
for(const f of faces){for(const shift of [0,5])words.push([.5,f.filter(([e])=>covTree.includes(e)).map(([e,s])=>[covTree.indexOf(e)+shift,s])]);}
const triples=[];
function quartic(AA){
let w=0; const n=AA.length;
function expRe(vars){
if(vars.length===1){let [i]=vars[0];return 15*CC[i][i]**2/24;}
if(vars.length===2){let [i,si,ni]=vars[0], [j,sj,nj]=vars[1];if(ni===2&&nj===2)return (9*CC[i][i]*CC[j][j]+6*CC[i][j]**2)/4;
const k=ni===3?i:j;return si*sj*15*CC[k][k]*CC[i][j]/6;}
if(vars.length===3){let [i]=vars.find(v=>v[2]===2),[[j,sj],[k,sk]]=vars.filter(v=>v[2]===1);return sj*sk*(9*CC[i][i]*CC[j][k]+6*CC[i][j]*CC[i][k])/2;}
let [[i,si],[j,sj],[k,sk],[l,sl]]=vars;
function DD(i,j,k,l){return 9*CC[i][j]*CC[k][l]+3*(CC[i][k]*CC[j][l]+CC[i][l]*CC[j][k]);}
return si*sj*sk*sl*(DD(i,j,k,l)-DD(i,k,j,l)+DD(i,l,j,k));}
function walk(d,left,vars){if(d===n){if(!left)w+=expRe(vars);return;}for(let k=0;k<=left;k++)walk(d+1,left-k,k?vars.concat([[...AA[d],k]]):vars);}
walk(0,4,[]);return -w;
}
let ES4=0,S4time=0,S4space=0;
for(let wi=0;wi<words.length;wi++){const [w,A]=words[wi];const val=w*quartic(A);ES4+=val;if(wi<12)S4time+=val;else S4space+=val;
for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)for(let k=j+1;k<A.length;k++)triples.push([w*A[i][1]*A[j][1]*A[k][1],A[i][0],A[j][0],A[k][0]]);}
const perms=[[0,1,2,1],[0,2,1,-1],[1,0,2,-1],[1,2,0,1],[2,0,1,1],[2,1,0,-1]];
let ES3sq=0, norm=[0,0,0,0];
for(const [a,...I] of triples)for(const [b,...J] of triples)for(const [p,q,r,s] of perms){let c=6*a*b*s;const inds=[p,q,r];ES3sq+=c*CC[I[0]][J[p]]*CC[I[1]][J[q]]*CC[I[2]][J[r]];for(let mask=0;mask<8;mask++){let v=c,k=0;for(let i=0;i<3;i++){let H=(mask>>i)&1;k+=H;v*=(H?U6:U4)[I[i]][J[inds[i]]];}norm[k]+=v;}}
const cb=norm.map((v,k)=>v/(1-r4**(3-k)*r6**k));const diagsum=A=>A.reduce((a,r,i)=>a+r[i],0);
const EJ2=(3/6)*(2*diagsum(C)) + (3/3)*(diagsum(CC)-2*diagsum(C));
const result={BJ,Q,eigenchecks:[diagsum(P4),diagsum(P6)],ES4,S4time,S4space,ES3sq,triples:triples.length,norm,cb,feedback:cb.reduce((a,b)=>a+b,0),EJ2,directWithoutHaar:ES3sq/2-ES4,total:ES3sq/2-ES4-EJ2+cb.reduce((a,b)=>a+b,0)};

const reports=[];
for(const select of [(a,b,p)=>[a,a],(a,b,p)=>[a,b],(a,b,p)=>[p,p],(a,b,p)=>[b,b]]) {
 const selector=select;

const qa=(a,b)=>a.map((x,i)=>x+b[i]), qs=(a,s)=>a.map(x=>x*s);
const qm=(a,b)=>[a[0]*b[0],a[0]*b[1]+a[1]*b[0],a[0]*b[2]+a[2]*b[0],a[0]*b[3]+a[1]*b[2]+a[2]*b[1]+a[3]*b[0]];
const qprod=(...arr)=>arr.reduce(qm,[1,0,0,0]);
const L0=mul([BJ[0]],P4)[0], L1=mul([BJ[2]],P4)[0], LL=L0.map((x,i)=>(x+L1[i])/Math.sqrt(2)); const SA=selector(L0,L1,LL)[0], SB=selector(L0,L1,LL)[1]; const p=SA.concat(Array(12).fill(0)), q=Array(5).fill(0).concat(SB,Array(7).fill(0)), qL=Array(5).fill(0).concat(SA,Array(7).fill(0));
const dot=(u,v)=>u.reduce((a,x,i)=>a+x*v[i],0), vec=(A,v)=>A.map(r=>dot(r,v));
const mx=vec(CC,p),my=vec(CC,q),vl=dot(p,mx),vr=dot(q,my),cm=dot(p,my);
const Cq=CC.map((r,i)=>r.map((c,j)=>[c,2*mx[i]*mx[j],2*my[i]*my[j],4*cm*(mx[i]*my[j]+my[i]*mx[j])]));
function M4(i,j,k,l){return qa(qs(qm(Cq[i][j],Cq[k][l]),9), qs(qa(qm(Cq[i][k],Cq[j][l]),qm(Cq[i][l],Cq[j][k])),3));}
function quarticQ(AA){let w=[0,0,0,0];const n=AA.length;function expRe(vars){if(vars.length===1){let [i]=vars[0];return qs(qm(Cq[i][i],Cq[i][i]),15/24);}
if(vars.length===2){let [i,si,ni]=vars[0],[j,sj,nj]=vars[1];if(ni===2&&nj===2)return qs(M4(i,i,j,j),1/4);const k=ni===3?i:j;return qs(qm(Cq[k][k],Cq[i][j]),si*sj*15/6);}
if(vars.length===3){let [i]=vars.find(v=>v[2]===2),[[j,sj],[k,sk]]=vars.filter(v=>v[2]===1);return qs(M4(i,i,j,k),sj*sk/2);}
let [[i,si],[j,sj],[k,sk],[l,sl]]=vars;return qs(qa(qa(M4(i,j,k,l),qs(M4(i,k,j,l),-1)),M4(i,l,j,k)),si*sj*sk*sl);}
function walk(d,left,vars){if(d===n){if(!left)w=qa(w,expRe(vars));return;}for(let k=0;k<=left;k++)walk(d+1,left-k,k?vars.concat([[...AA[d],k]]):vars);} walk(0,4,[]);return qs(w,-1);}
let ES4Q=[0,0,0,0], ES3sqQ=[0,0,0,0], EJ2Q=[0,0,0,0];
for(const [w,A] of words)ES4Q=qa(ES4Q,qs(quarticQ(A),w));for(let i=0;i<17;i++)EJ2Q=qa(EJ2Q,qs(Cq[i][i],i<10?.5:1));
for(const [a,...I] of triples)for(const [b,...J] of triples)for(const [p,q,r,s] of perms)ES3sqQ=qa(ES3sqQ,qs(qprod(Cq[I[0]][J[p]],Cq[I[1]][J[q]],Cq[I[2]][J[r]]),6*a*b*s));
const obs=v=>(v[3]+6*cm**2*v[0])/(6*vl*vr);
const direct={vl,cm,r4sq:r4**2,ES4:obs(ES4Q),ES3sq:obs(ES3sqQ),EJ2:obs(EJ2Q),K2:obs(qs(ES3sqQ,.5))-obs(ES4Q)-obs(EJ2Q)};

const rmat=(A,v)=>A.map(r=>dot(r,v)), uu=rmat(U4,q), vv=rmat(U6,q), ua=rmat(U4,qL), va=rmat(U6,qL), ma=rmat(CC,qL);
const c4=dot(qL,uu), c6=dot(qL,vv);
const BL=zero(17).map((r,i)=>r.map((_,j)=>[[1,0,U4[i][j]],[0,1,U6[i][j]]]));
const DA=zero(17).map((r,i)=>r.map((_,j)=>[[1,0,2*ma[i]*ua[j]],[0,1,2*ma[i]*va[j]]]));
const DB=zero(17).map((r,i)=>r.map((_,j)=>[[1,0,2*uu[i]*my[j]],[0,1,2*vv[i]*my[j]]]));
const DD=zero(17).map((r,i)=>r.map((_,j)=>{
const a=[[1,0,uu[i]],[0,1,vv[i]]],b=[[1,0,ua[j]],[0,1,va[j]]], c=[[1,0,c4],[0,1,c6]],arr=[];
for(const [h,k,z] of c){arr.push([h,k,4*z*ma[i]*my[j]]);for(const [l,m,t] of a)for(const [n,o,w] of b)arr.push([h+l+n,k+m+o,4*z*t*w]);}return arr;}));
const csq=[[2,0,6*c4*c4],[1,1,12*c4*c6],[0,2,6*c6*c6]], spec=zero(8);
const generate=(c,ls)=>{ function run(a,i,j,s){if(a===ls.length){spec[i][j]+=s;return;}for(const [u,v,p] of ls[a])run(a+1,i+u,j+v,s*p);} run(0,0,0,c);};
for(const [a,...I] of triples)for(const [b,...J] of triples)for(const [p,q,r,s] of perms){const W=[p,q,r], scalar=a*b*s/(vl*vr), B=[],A1=[],A2=[],X=[];
for(let k=0;k<3;k++){const i=I[k],j=J[W[k]];B.push(BL[i][j]);A1.push(DA[i][j]);A2.push(DB[i][j]);X.push(DD[i][j]);}
generate(scalar,B.concat([csq]));for(let i=0;i<3;i++)generate(scalar,B.map((b,k)=>k===i?X[k]:b));
for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)generate(scalar,B.map((b,k)=>k===i?A1[k]:k===j?A2[k]:b));
}
const corr=[];for(let i=0;i<8;i++)for(let j=0;j<8;j++)if(Math.abs(spec[i][j])>1e-10)corr.push([i,j,spec[i][j],spec[i][j]/(r4**2-r4**i*r6**j)]);
const cf=corr.reduce((p,x)=>p+x[3],0);
const all={corr,cf,lambdaRawCoeff:direct.K2+cf,vacuumSubtraction:r4**2*result.total,ratioCoeff:direct.K2+cf-r4**2*result.total*cm**2/(r4**2*vl*vr)};

reports.push({E:direct, feedback:all.cf, raw:all.lambdaRawCoeff, ratio:all.ratioCoeff, breakdown:all.corr});
}
const [d,e,p]=reports.map(x=>x.ratio);
console.log(JSON.stringify({vacuum:result, reports, branches:[d+2*e,d-e,2*p-d-e]},null,2));
