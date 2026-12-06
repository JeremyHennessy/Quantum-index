// Fixed-width Gaussian comparison only.
function check(x,msg){if(!x)throw Error(msg)}
function diag(d){
 const n=d.length, A=d.map(r=>r.slice()),Q=d.map((r,i)=>r.map((_,j)=>+(i===j)));
 for(let k=0;k<500*n*n;k++){
  let i=0,j=1;
  for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(Math.abs(A[a][b])>Math.abs(A[i][j])){i=a;j=b}
  if(Math.abs(A[i][j])<2e-16)break;
  const t=Math.atan2(2*A[i][j],A[j][j]-A[i][i])/2,c=Math.cos(t),s=Math.sin(t);
  for(let b=0;b<n;b++){const x=A[i][b],y=A[j][b];A[i][b]=c*x-s*y;A[j][b]=s*x+c*y;}
  for(let b=0;b<n;b++){
   const x=A[b][i],y=A[b][j];A[b][i]=c*x-s*y;A[b][j]=s*x+c*y;
   const u=Q[b][i],v=Q[b][j];Q[b][i]=c*u-s*v;Q[b][j]=s*u+c*v;
  }
 }
 const z=A.map((r,i)=>r[i]);
 let err=0;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)err=Math.max(err,Math.abs(d[i].reduce((s,x,k)=>s+x*Q[k][j],0)-Q[i][j]*z[j]));
 check(err<1e-12,"eigen residual");
 return {z,Q};
}
function mk(m,l){
 const n=m+2,w=Array.from({length:n},(_,i)=>i===0||i===n-1?1:l);
 return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?4*w[i]:Math.abs(i-j)===1?-Math.sqrt(w[i]*w[j]):0));
}
function inner(m){
 return Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>i===j?(i===0||i===m-1?15/4:4):Math.abs(i-j)===1?-1:0));
}
function v(z){return Math.sqrt(z/(z+4))}
function energy(z){return 2*Math.asinh(Math.sqrt(z)/2)}
function finite(m,l,cross){
 const {z,Q}=diag(mk(m,l));
 return z.map((x,k)=>[Q[0][k]*Q[cross?m+1:0][k]*v(x),energy(x),x<1]);
}
function limit(m,cross){
 const {z,Q}=diag(inner(m));
 return z.map((x,k)=>[Q[0][k]*Q[cross?m-1:0][k]*Math.sqrt(x)/32,Math.sqrt(x)]);
}
const mix=(u,t)=>u.reduce((s,[w,e])=>s+w*Math.exp(-t*e),0);
const moment=(u,p)=>1.5*u.reduce((s,[w,e])=>s+u.reduce((t,[f,d])=>t+w*f/(e+d)**p,0),0);
let checks=0,rows=[];
for(const m of [2,3,4,6,8])for(const cross of [true,false]){
 const U=limit(m,cross), M=moment(U,5), M6=moment(U,6);
 check(M>0&&M6>0,"moments");
 for(const l of [1e-3,1e-4,1e-5,1e-6]){
  const S=finite(m,l,cross), scaled=S.filter(q=>q[2]).map(([w,e])=>[w/l**1.5,e/Math.sqrt(l)]);
  check(scaled.length===m,"soft count");
  const norm=U.reduce((s,[w])=>s+Math.abs(w),0);
  for(let j=0;j<=128;j++){
    const t=j/32,n=Math.floor(t/Math.sqrt(l));
    const got=mix(scaled,t),want=mix(U,t);
    check(Math.abs(got-want)<15*l*norm,"soft profile");
    if(cross&&j>=4)check(Math.abs(mix(S,n)/l**1.5-mix(U,n*Math.sqrt(l)))<0.1*norm,"full cross profile");
    checks++;
  }
  check(Math.abs(moment(scaled,5)/M-1)<50*l,"fifth inverse moment");
  check(Math.abs(moment(scaled,6)/M6-1)<50*l,"sixth inverse moment");
  if(l===1e-6)rows.push({m,cross,M,M6,scaled:moment(scaled,5)});
 }
}
const u=limit(2,true);check(Math.abs(mix(u,0)+(Math.sqrt(19)-Math.sqrt(11))/128)<1e-14,"prior equal-time coefficient");
console.log({checks,rows});
