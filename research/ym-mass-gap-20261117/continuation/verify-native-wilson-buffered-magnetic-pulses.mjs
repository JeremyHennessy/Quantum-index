const ok=(x,m)=>{if(!x)throw Error(m)};let exact=0,num=0;
const mat=(d,f)=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>f(i,j)));
const prod=(a,b)=>mat(a.length,(i,j)=>a[i].reduce((s,x,k)=>s+x*b[k][j],typeof a[0][0]==='bigint'?0n:0));
const pair=d=>Array.from({length:d},(_,i)=>Array.from({length:d-1-i},(_,k)=>[i,k+i+1])).flat();
const id=d=>mat(d,(i,j)=>BigInt(i===j));
const wedge=(a,p=pair(a.length))=>p.map(([i,j])=>p.map(([k,l])=>a[i][k]*a[j][l]-a[i][l]*a[j][k]));
function coeff2(d){
 const p=pair(d),J=mat(d,(i,j)=>BigInt(Math.abs(i-j)===1)),E=p.map(([i,j])=>p.map(([k,l])=>J[i][k]*BigInt(j===l)+J[j][l]*BigInt(i===k)-J[i][l]*BigInt(j===k)-J[j][k]*BigInt(i===l)));
 ok(E.flat().every(x=>x>=0n),"wedge generator nonnegative");exact+=p.length**2;
 let a=[id(d)],b=[id(p.length)];for(let m=1;m<=9;m++){a.push(prod(a[m-1],J));b.push(prod(b[m-1],E));}
 for(let m=0;m<=9;m++){
  let c=1n;const C=[];for(let k=0;k<=m;k++){C.push(c);c=c*BigInt(m-k)/BigInt(k+1);}
  p.forEach(([i,j],r)=>p.forEach(([k,l],s)=>{const z=C.reduce((s,c,h)=>s+c*(a[h][i][k]*a[m-h][j][l]-a[h][i][l]*a[m-h][j][k]),0n);ok(b[m][r][s]===z,"binomial determinant");exact++}));
 }
}
for(let d=2;d<=8;d++)coeff2(d);
function I(t,n){let z=1;for(let i=1;i<=n;i++)z*=t/(2*i);let y=z;for(let k=1;k<300;k++){z*=t*t/(4*k*(k+n));y+=z;if(z<y*1e-17)break;}return y;}
function G(t,k){return k+t*I(t,k+1)/I(t,k);}
function mag(s,n){
 const B=I(s,1);
 const r=Array.from({length:2*n},(_,i)=>(i+1)*I(s,i+1)/B);
 return mat(n,(i,j)=>{let z=0;for(let h=Math.abs(i-j);h<=i+j;h+=2)z+=r[h];return z;});
}
function dial(b,h,n){const a=I(b,1);return Array.from({length:n},(_,i)=>(I(b,i+1)/a)**h);}
function endpoint(t,n){const a=I(t,1);return [Array.from({length:n},(_,i)=>(i+1)*I(t,i+1)/a),Array.from({length:n},(_,i)=>(G(t,i+1)-G(t,1))/t)];}
function diag(d){return mat(d.length,(i,j)=>i===j?d[i]:0);}
function bil(a,K,b){return a.reduce((v,x,i)=>v+x*b.reduce((s,y,j)=>s+K[i][j]*y,0),0);}
const n=10, P=pair(n);
for(const s of [.01,.2,2,8,32,128]){
 const B=mag(s,n),W=wedge(B,P),v=W[0][0];
 ok(v>0,"nonzero central variance");num++;
 for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++){
 const p=([m,k])=>(m+1)*(k+1)*(m*m+k*k)/2;
 ok(W[i][j]>=-1e-11&&Math.abs(W[i][j])<=v*p(P[i])*p(P[j])+1e-10,"variance-normalized minor bound");num++;
 }
}
let maxRel=0;
for(const [t,u] of [[2,2],[2,32],[32,128],[128,128]])for(const prices of [[.1],[32],[128],[2,40,128],[128,32,64,80]])for(const b of [3,8,16,32])for(const fac of [2,4,6]){
 const B=prices.map(s=>mag(s,n)),D=Array.from({length:B.length+1},(_,i)=>dial(b,Math.ceil((fac+i%3)*b),n));
 const q=D.reduce((s,d)=>s*d[1],1),depth=D.reduce((s,d)=>s+d[1],0);
 const [r,rD]=endpoint(t,n),[s,sD]=endpoint(u,n);
 const w=r.map((x,i)=>x*rD[i]),z=s.map((x,i)=>x*sD[i]);
 let K=diag(D[0]);for(let i=0;i<B.length;i++)K=prod(prod(K,B[i]),diag(D[i+1]));
 const Z=bil(r,K,s),X=bil(w,K,z)/Z-bil(w,K,s)*bil(r,K,z)/(Z*Z);
 const w2=P.map(([i,j])=>r[i]*r[j]*(rD[j]-rD[i])),z2=P.map(([i,j])=>s[i]*s[j]*(sD[j]-sD[i]));
 let W=diag(P.map(([i,j])=>D[0][i]*D[0][j]));
 for(let i=0;i<B.length;i++)W=prod(prod(W,wedge(B[i],P)),diag(P.map(([k,l])=>D[i+1][k]*D[i+1][l])));
 const Y=bil(w2,W,z2)/(Z*Z);
 const head=w2[0]*z2[0]*q*B.reduce((v,x)=>v*wedge(x,P)[0][0],1);
 ok(Y>0&&head>0,"covariance positive");
 if(Y>1e-8*Math.abs(bil(w,K,z)/Z)) {ok(Math.abs(X/Y-1)<4e-6,"direct centering cross-check");num++}
 ok(Math.abs(Math.log(Y/head))<=35*depth,"relative-summable magnetic estimate");num+=2;
 maxRel=Math.max(maxRel,Math.abs(Math.log(Y/head))/depth);
}
console.log({exact,num,total:exact+num,maxObservedLogRatioPerBuffer:maxRel});
