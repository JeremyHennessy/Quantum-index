
const one=new Map([[0n,1]]), zero=()=>new Map(), key=i=>1n<<BigInt(4*i),vr=i=>new Map([[key(i),1]]);
function add(a,b){let z=new Map(a);for(const [k,x] of b){const v=(z.get(k)||0)+x;if(Math.abs(v)<1e-15)z.delete(k);else z.set(k,v);}return z;}
function sc(a,s){return new Map([...a].filter(([,v])=>v*s!==0).map(([k,v])=>[k,v*s]));}
function mul(a,b){let z=new Map();for(let[k,x]of a)for(let[l,y]of b)z.set(k+l,(z.get(k+l)||0)+x*y);return z;}
const sum=a=>a.reduce(add,zero()),pr=(...a)=>a.reduce(mul,one),sq=a=>mul(a,a),norm=a=>sum(a.map(sq)),va=(a,b)=>a.map((x,i)=>add(x,b[i])),vs=(a,s)=>a.map(x=>sc(x,s));
function qm(a,b){return [sum([pr(a[0],b[0]),...a.slice(1).map((x,i)=>sc(pr(x,b[i+1]),-1))]),...Array.from({length:3},(_,i)=>{const j=(i+1)%3+1,k=(i+2)%3+1,I=i+1;return sum([pr(a[0],b[I]),pr(a[I],b[0]),pr(a[j],b[k]),sc(pr(a[k],b[j]),-1)]);})];}
const qi=[one,...Array.from({length:3},zero)],qz=()=>Array.from({length:4},zero);
const choose=[[1],[1,1],[1,2,1],[1,3,3,1]];
const qprod=(a,b)=>Array.from({length:4},(_,m)=>Array.from({length:m+1},(_,k)=>vs(qm(a[k],b[m-k]),choose[m][k])).reduce(va,qz()));
const qe=x=>[qi,[zero(),...x],[sc(norm(x),-1),zero(),zero(),zero()],[zero(),...x.map(v=>sc(pr(v,norm(x)),-1))]];

function calc(b){
const faces=[],edges=[],Eid=(x,y,j)=>idx.get([x,y,j].join()),idx=new Map(),eid=(x,y,j)=>idx.set([x,y,j].join(),edges.push([x,y,j])-1),fid=(x,y)=>x+b*y;
for(let y=0;y<=b;y++)for(let x=0;x<=b;x++){if(x<b)eid(x,y,0);if(y<b)eid(x,y,1);}for(let y=0;y<b;y++)for(let x=0;x<b;x++)faces.push([x,y]);
const d=faces.length,n=edges.length,N=2*d+n+2,jx=0,jy=d,jz=2*d,jA=2*d+n,jB=jA+1,vec=k=>Array.from({length:3},(_,a)=>vr(a*N+k));
const xp=faces.map((_,p)=>vec(jx+p)),yp=faces.map((_,p)=>vec(jy+p)),zet=edges.map((_,e)=>vec(jz+e)),ZX=vec(jA),ZY=vec(jB);
const modes=faces.map(([x,y])=>{const k=x+1,l=y+1,phi=faces.map(([x,y])=>2/(b+1)*Math.sin(k*Math.PI*(x+1)/(b+1))*Math.sin(l*Math.PI*(y+1)/(b+1))),L=4-2*Math.cos(k*Math.PI/(b+1))-2*Math.cos(l*Math.PI/(b+1)),rho=Math.exp(-2*Math.asinh(Math.sqrt(L)/2));return {phi,L,rho,s:Math.sqrt(L/(L+4)),k,l,dp:new Array(n).fill(0)};});
const Ds=faces.map(([x,y])=>[[Eid(x,y,0),1],[Eid(x+1,y,1),1],[Eid(x,y+1,0),-1],[Eid(x,y,1),-1]]);
for(const m of modes)for(let p=0;p<d;p++)for(const [e,sign]of Ds[p])m.dp[e]+=sign*m.phi[p];
const g0=modes[0],rho=g0.rho,r=rho*rho,s0=g0.s;
const C=Array.from({length:N},()=>new Float64Array(N));
for(let p=0;p<d;p++)for(let q=0;q<d;q++)for(const m of modes){const w=m.s*m.phi[p]*m.phi[q];C[p][q]+=w;C[jy+p][jy+q]+=w;C[p][jy+q]+=w*m.rho;C[jy+p][q]+=w*m.rho;}
for(let e=0;e<n;e++)for(let p=0;p<d;p++)for(const m of modes){const w=m.dp[e]*m.phi[p]*m.s*(m.rho-1)/m.L;C[p][jz+e]+=w;C[jz+e][p]+=w;C[jy+p][jz+e]-=w;C[jz+e][jy+p]-=w;}
for(let e=0;e<n;e++)for(let f=0;f<n;f++)C[jz+e][jz+f]=(e===f?1:0)-modes.reduce((t,m)=>t+m.s*m.dp[e]*m.dp[f]/m.L,0);
for(let p=0;p<jA;p++){C[p][jA]=C[jA][p]=g0.phi.reduce((t,v,i)=>t+v*C[p][i],0)/Math.sqrt(s0);C[p][jB]=C[jB][p]=g0.phi.reduce((t,v,i)=>t+v*C[p][jy+i],0)/Math.sqrt(s0);}
C[jA][jA]=C[jB][jB]=1;C[jA][jB]=C[jB][jA]=rho;
const U0=[qi,qz(),qz(),qz()],conj=q=>q.map(v=>[v[0],...vs(v.slice(1),-1)]),U=edges.map(()=>U0);
for(let y=0;y<b;y++)for(let x=1;x<=b;x++)U[Eid(x,y,1)]=qprod(qe(xp[fid(x-1,y)]),U[Eid(x-1,y,1)]);
for(let e=0;e<n;e++)U[e]=qprod(U[e],qe(zet[e]));
const g=Array.from({length:b+1},()=>new Array(b+1));g[0][0]=U0;
for(let y=1;y<=b;y++)g[0][y]=qprod(g[0][y-1],U[Eid(0,y-1,1)]);
for(let y=0;y<=b;y++)for(let x=1;x<=b;x++)g[x][y]=qprod(g[x-1][y],U[Eid(x-1,y,0)]);
const rays=faces.map(([x,y],p)=>{const J=[g[x][y],U[Eid(x,y,0)],U[Eid(x+1,y,1)],conj(U[Eid(x,y+1,0)]),conj(U[Eid(x,y,1)]),conj(g[x][y])].reduce(qprod);return [J[2].slice(1).map(e=>sc(e,.5)),J[3].slice(1).map((e,c)=>sc(add(e,pr(yp[p][c],norm(yp[p]))),1/6))];});
const R=rays.map(v=>v[0]),S=rays.map(v=>v[1]),EZ=sc(add(norm(ZX),sc(one,-3)),1/Math.sqrt(6)),EY=sc(add(norm(ZY),sc(one,-3)),1/Math.sqrt(6)),W=add(sc(pr(EZ,EY),1/r),sc(one,-1));
const mc=new Map([[0n,1]]),MAX=(1n<<BigInt(4*N))-1n;
function mo(k){if(mc.has(k))return mc.get(k);let i=0;while(!(k>>BigInt(4*i)&15n))i++;const kk=k-(1n<<BigInt(4*i));let a=0,left=kk;for(let j=0;left;j++,left>>=4n){const d=Number(left&15n);if(d&&Math.abs(C[i][j])>1e-18)a+=d*C[i][j]*mo(kk-(1n<<BigInt(4*j)));}mc.set(k,a);return a;}
const m3=k=>mo(k&MAX)*mo(k>>BigInt(4*N)&MAX)*mo(k>>BigInt(8*N));
let leaves=0;function ef(...A){let E=0,cc=0;function f(k,x,i){if(i===A.length){const a=x*m3(k),y=a-cc,t=E+y;cc=(t-E)-y;E=t;leaves++;return;}for(const [p,c] of A[i])f(k+p,x*c,i+1);}f(0n,1,0);return E;}
const inn=(a,b)=>sum(a.map((z,i)=>pr(z,b[i]))),matrix=f=>faces.map((_,p)=>faces.map((_,q)=>modes.reduce((t,m)=>t+m.phi[p]*m.phi[q]*f(m),0))),mapFields=(F,M)=>F.map((_,p)=>[0,1,2].map(a=>sum(F.map((z,q)=>sc(z[a],M[p][q])))));
const Hg=matrix(m=>.5+.5/m.s),Hk=matrix(m=>1/m.L),Qg=mapFields(yp,Hg),Qk=mapFields(yp.map((v,i)=>va(v,vs(xp[i],-1))),Hk),RQ=sum(R.map((v,p)=>inn(v,Qg[p]))),RQi=sum(R.map((v,p)=>inn(v,Qk[p]))),SQ=sum(S.map((v,p)=>inn(v,Qg[p]))),R1=R.reduce((u,v,p)=>va(u,vs(v,g0.phi[p])),[zero(),zero(),zero()]),S1=S.reduce((u,v,p)=>va(u,vs(v,g0.phi[p])),[zero(),zero(),zero()]);
const potential=(5/6)*s0*s0*g0.phi.reduce((t,v)=>t+v**4,0)+(5/3)*s0*g0.phi.reduce((t,v,p)=>t+v*v*C[p][p],0);
const heat=edges.reduce((t,_,e)=>{const a=C[jz+e][jA],v=C[jz+e][jz+e];return t+(5*a**4-2*rho*(5*v-4)*a*a)/(6*r);},0); // denominator 6 rho²
const gradFactor=2/(Math.sqrt(6)*Math.sqrt(s0)*r),hessFactor=2/(Math.sqrt(6)*s0*r);
const drift=gradFactor*ef(EZ,inn(S1,ZY))-ef(SQ,W);

const alpha=C.map(v=>(v[jA]-rho*v[jB])/(1-r)),beta=C.map(v=>(v[jB]-rho*v[jA])/(1-r)),C0=C.map((v,i)=>Float64Array.from(v,(x,j)=>x-alpha[i]*C[j][jA]-beta[i]*C[j][jB])),sh=BigInt(4*N);
function pos(t){if(t===0n)return -1;let i=0;while(!(t&15n)){i++;t>>=4n;}if(t!==1n)throw Error("repeat color in cross/determinant");return i;}
function dec(K,dg){
 const z=()=>new Float64Array(dg===3?N*N:N),U=[z(),z(),z()],V=[z(),z(),z()],B=Array.from({length:3},()=>new Float64Array(dg===3?N:1));
 for(const [k,v]of K){if(Math.abs(v)<1e-13)continue;const t=[pos(k&MAX),pos(k>>sh&MAX),pos(k>>(2n*sh))];
 if(dg===3){for(let a=0;a<3;a++){const i=t[a],j=t[(a+1)%3],l=t[(a+2)%3];U[a][j*N+l]+=v*alpha[i];V[a][j*N+l]+=v*beta[i];B[a][i]+=v*alpha[j]*beta[l];}}
 else{const a=t.indexOf(-1),b=(a+1)%3,c=(a+2)%3,j=t[b],k0=t[c];U[b][k0]+=v*alpha[j];V[b][k0]+=v*beta[j];U[c][j]+=v*alpha[k0];V[c][j]+=v*beta[k0];B[a][0]+=v*alpha[j]*beta[k0];}}
 return {U,V,B,dg};
}
const mix=(a,b,s)=>a.map((x,i)=>x+s*b[i]);
const dotCov=(a,b)=>{let z=0;for(let i=0;i<N;i++)if(a[i])for(let j=0;j<N;j++)z+=a[i]*C0[i][j]*b[j];return z;};
function matCov(A,B){const X=new Float64Array(N*N);for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(A[i*N+j])for(let k=0;k<N;k++)X[k*N+j]+=C0[k][i]*A[i*N+j];let z=0;for(let k=0;k<N;k++)for(let l=0;l<N;l++)if(B[k*N+l])for(let j=0;j<N;j++)z+=X[k*N+j]*C0[j][l]*B[k*N+l];return z;}
function innerParts(A,B){
 if(A.dg!==B.dg)throw Error("degree");
 let LL=0,LR=0,RL=0,BB=0;const slip=A.dg===3?matCov:dotCov;
 for(let a=0;a<3;a++){const l=mix(A.U[a],A.V[a],rho),l2=mix(B.U[a],B.V[a],rho),r1=mix(A.V[a],A.U[a],rho),r2=mix(B.V[a],B.U[a],rho);
 LL+=slip(l,l2); LR+=slip(l,r2);RL+=slip(r1,l2);BB+=A.dg===3?dotCov(A.B[a],B.B[a]):A.B[a][0]*B.B[a][0];}
 return {W:2*(LR+RL)/(3*rho)+4*(1-r*r)*BB/(3*r),EX:(2*LL+4*(1-r)*BB)/Math.sqrt(6)};
}
const gProj=dec(RQ,3),rZY=dec(inn(R1,ZY),3),r1Dec=R1.map(r=>dec(r,2)),rDec=R.map(v=>v.map(z=>dec(z,2)));
const checkAttachment=innerParts(gProj,gProj).W;
const hessPart=r1Dec.reduce((s,a)=>s+innerParts(a,a).EX,0);
const mixedPart=innerParts(gProj,rZY).EX;
let tracePart=0;for(let p=0;p<d;p++)for(let q=0;q<d;q++)for(let a=0;a<3;a++)tracePart+=Hg[p][q]*innerParts(rDec[p][a],rDec[q][a]).W;
const diffusion=.5*(hessFactor*hessPart-2*gradFactor*mixedPart+checkAttachment-tracePart);
let virtual=0,byPair=[];const proj=dec(RQi,3),probeCov=m=>C0.map(row=>m.phi.reduce((z,v,p)=>z+row[p]*v,0)/Math.sqrt(m.s)),vecCov=modes.map(probeCov);
function crossCoeff(A,i,j){let out=0;const c=vecCov[i],d=vecCov[j];for(let p=0;p<N;p++)for(let q=0;q<N;q++)out+=A[p*N+q]*(c[p]*d[q]-c[q]*d[p]);return out/Math.sqrt(2);}
for(let i=1;i<d;i++)for(let j=i+1;j<d;j++){const h=modes[i].rho*modes[j].rho;let val=0;for(let a=0;a<3;a++){const u=crossCoeff(mix(proj.U[a],proj.V[a],rho),i,j),v=crossCoeff(mix(proj.U[a],proj.V[a],1/rho),i,j);val+=2/3*(u*u/(1-rho*h)+v*v/(1-h/rho));}virtual+=val;byPair.push([i,j,val]);}
return {b,potential,heat,drift,diffusion,virtual,total:potential+heat+drift+diffusion+virtual,byPair,checkAttachment,hessPart,mixedPart,tracePart,leaves,moments:mc.size,RQ:RQ.size,RQi:RQi.size};
}

const b=Number(process.argv[2]||'3');
if(!Number.isInteger(b)||b<1||b>6)throw Error('Use a small width from 1 through 6. Larger cases are expensive.');
const result=calc(b);if(!process.argv.includes('--pairs'))delete result.byPair;console.log(result);
