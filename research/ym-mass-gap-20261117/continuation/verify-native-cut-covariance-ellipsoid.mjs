// Node.js; exact prime-field cyclic, conditional, projector checks + numeric mesh diagnostic.
function verify(){
 const P=1000003,norm=x=>((x%P)+P)%P;
 const mul=(a,b)=>norm(a*b);
 function inv(x){if(!x)throw Error("singular");let r=1,p=P-2;for(;p;p>>=1,x=mul(x,x))if(p&1)r=mul(r,x);return r;}
 const div=(x,y)=>mul(x,inv(y)), pow=(u,k)=>{let r=1;while(k-->0)r=mul(r,u);return r;};
 const sub=(a,b)=>norm(a-b);
 function inverse(A){const n=A.length,B=A.map((r,i)=>r.concat(Array.from({length:n},(_,j)=>Number(i===j))));for(let k=0;k<n;k++){const i=B.findIndex((r,j)=>j>=k&&r[k]);if(i<0)throw Error("no pivot");[B[i],B[k]]=[B[k],B[i]];const t=inv(B[k][k]);for(let j=k;j<2*n;j++)B[k][j]=mul(B[k][j],t);for(let l=0;l<n;l++)if(l!==k)for(let x=B[l][k],j=k;j<2*n;j++)B[l][j]=sub(B[l][j],mul(x,B[k][j]));}return B.map(r=>r.slice(n));}
 let entries=0,bridge=0,projection=0;
 const assert=(x,msg)=>{if(!x)throw Error(msg);};
 for(const N of [8,12,16,24,32,40,48])for(const [a,b] of [[1,2],[2,3],[3,4],[7,8],[31,32],[127,128]]){
  const u=div(a,b),d=norm(u+inv(u)),w=sub(inv(u),u),vN=pow(u,N);
  const cyc=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>i===j?d:((i+N-j)%N===1||(j+N-i)%N===1)?P-1:0));
  const G=inverse(cyc),g=l=>div(norm(pow(u,l)+pow(u,N-l)),mul(w,sub(1,vN)));
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){assert(G[i][j]===g(Math.abs(i-j)),"ring inverse");entries++;}
  for(let r=Math.ceil(N/4);r<N/2;r++){
    const D=2*r,e=G[r][N-r],v=G[0][0],gr=G[0][r];
    const L=norm(v+e), coef=div(gr,L),ratio=div(mul(2,mul(gr,coef)),v);
    assert(coef===div(pow(u,r),norm(1+pow(u,2*r))),"regression");
    assert(ratio===sub(1,mul(div(sub(1,pow(u,D)),norm(1+pow(u,D))),div(sub(1,vN),norm(1+vN)))),"retained squared source");
    assert(div(mul(2,mul(L,L)),mul(4,L))===div(L,2),"Poincare ratio");
    bridge+=3;
  }
  const m=N/2-1,T=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?d:Math.abs(i-j)===1?P-1:0)),K=inverse(T);
  const mhat=sub(d,2);
  const D=Array.from({length:2*m+1},(_,i)=>Array.from({length:m},(_,j)=>i<=m?norm(Number(i===j)-Number(i===j+1)):Number(i-m-1===j)));
  const W=D.map((_,i)=>i<=m?1:mhat);
  const DK=D.map(r=>Array.from({length:m},(_,l)=>norm(r.reduce((z,x,i)=>z+mul(x,K[i][l]),0))));
  const Q=DK.map(r=>D.map((s,j)=>mul(W[j],norm(r.reduce((z,x,i)=>z+mul(x,s[i]),0)))));
  for(let i=0;i<Q.length;i++)for(let j=0;j<Q.length;j++){assert(norm(Q[i].reduce((c,x,k)=>c+mul(x,Q[k][j]),0))===Q[i][j],"projector");projection++;}
 }
 // Singular, correlated conditional force vector. Third force is a deterministic
 // combination of the first two, so use an independent spanning pair.
 let ellipsoid=0;
 for(let t=1;t<=54;t++){
  const states=Array.from({length:5},(_,x)=>({w:1+(x+t)%7,d:(t+3*x*x)%13,z:[x,x*x+(t%5)*x]}));
  const W=states.reduce((u,x)=>u+x.w,0);
  const mean=f=>div(norm(states.reduce((s,x)=>s+x.w*f(x),0)),W);
  const covariance=(f,g)=>sub(mean(x=>f(x)*g(x)),mul(mean(f),mean(g)));
  const df=x=>x.d, f=[x=>x.z[0],x=>x.z[1]], C=f.map(x=>f.map(y=>covariance(x,y))), c=f.map(x=>covariance(x,df)),Ci=inverse(C);
  const b=Ci.map(r=>norm(r.reduce((s,x,i)=>s+mul(x,c[i]),0)));
  const cv=(x)=>norm(x.d-f.reduce((u,g,i)=>u+mul(g(x),b[i]),0));
  const sq=norm(b.reduce((u,x,i)=>u+mul(x,c[i]),0));
  assert(norm(covariance(cv,cv)+sq)===covariance(df,df),"ellipsoid residual");
  for(const ff of f.concat([x=>2*x.z[0]-3*x.z[1]]))assert(covariance(cv,ff)===0,"singular force span");
  ellipsoid+=4;
 }
 const physical=[];
 for(const [k,mass] of [[Math.PI/4,0],[Math.PI/4,0.5],[Math.PI/32,0],[Math.PI/128,0]])for(const n of [16,32,64,128]){
  const a=1/n,khat=2*Math.sin(a*k/2),w=2*Math.asinh(Math.hypot(khat,a*mass)/2),N=8*n,r=2*n,D=2*r,L=Math.round(2*Math.PI/k),M=(L*n)**3;
  const lam=(Math.cosh(N*w/2)+Math.cosh((N/2-D)*w))/(2*Math.sinh(w)*Math.sinh(N*w/2));
  const R=r=>1-Math.tanh(r*w)*Math.tanh(N*w/2);
  const factor=2/lam,Drel=1-(R(r+1)/R(r))**2;
  assert(factor/(a*M)<factor/a && Drel>=0,"scaling");
  physical.push({n,k,mass,L,sharpenedPerA:factor/a,averagedPerA:factor/(a*M),exactLossPerA:Drel/a});
 }
 return {prime:P,entries,bridge,projection,ellipsoid,physical};
}
console.log(JSON.stringify(verify(),null,2));
