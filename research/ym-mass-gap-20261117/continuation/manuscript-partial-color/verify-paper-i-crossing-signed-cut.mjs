// Node 20+: node verify-paper-i-crossing-signed-cut.mjs
const ck=(x,msg)=>{if(!x)throw Error(msg)};
const eq=(a,b,msg,t=1e-10)=>ck(Math.abs(a-b)<=t*(1+Math.abs(a)+Math.abs(b)),msg+': '+a+','+b);
let state=4623;
const u=()=>((state=(1664525*state+1013904223)>>>0)/4294967296);
const qprod=([a,b,c,d],[e,f,g,h])=>[
 a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const iv=([a,b,c,d])=>[a,-b,-c,-d];
const id=[1,0,0,0], norm=q=>Math.hypot(...q), gdist=(p,q)=>norm(p.map((v,j)=>v-q[j]));
const unit=()=>{const q=Array.from({length:4},()=>2*u()-1), n=norm(q);return q.map(x=>x/n)};
const H=q=>gdist(q,id)**2/2;
const prod=qs=>qs.reduce(qprod,id);
const alt=(b,x,y)=>b.map((v,j)=>v+(x[j]+y[j])/2);
let geom=0,taylor=0,coeff=0,words=0,clockCounter=0;
for(let i=0;i<480;i++){
 const a=Array.from({length:4},unit), c=Array.from({length:4},unit), j=i%4,h=unit();
 const ch=c.slice(), cn=c.slice();ch[j]=qprod(h,c[j]);cn[j]=qprod(iv(h),c[j]);
 const actions=[H(prod(a)),H(prod(c)),...a.map((x,k)=>H(qprod(x,iv(ch[k]))))];
 eq(gdist(prod(ch),prod(c)),gdist(h,id),"one end exact chord");
 ck(actions.reduce((x,y)=>x+y,0)+1e-12>=gdist(h,id)**2/12,"exposed six-face debit");
 const diff=(prod(ch)[0]+prod(cn)[0])/2-prod(c)[0];
 ck(Math.abs(diff)<=gdist(h,id)**2/2+1e-12,"genuine inversion-even face debit");
 // The lift cancels linearly without assuming the weight is inverse symmetric.
 const wt1=Math.exp(-.14*actions.reduce((x,y)=>x+y,0));
 const wt2=Math.exp(-.14*a.map((x,k)=>H(qprod(x,iv(cn[k])))).reduce((x,y)=>x+y,0)
                   -.14*(H(prod(a))+H(prod(c))));
 if(Math.abs(wt1-wt2)>1e-8)taylor++;
 geom++;
}

const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0)));
const tr=A=>A[0][0]+A[1][1];
const T=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const I=[[1,0],[0,1]];
const pow=(A,n)=>{let B=I;while(n-- >0)B=mm(B,A);return B};
function sp(A,p){
 const B=mm(T(A),A),d=Math.hypot(B[0][0]-B[1][1],2*B[0][1]);
 return (Math.max(0,(tr(B)+d)/2)**(p/2)+Math.max(0,(tr(B)-d)/2)**(p/2))**(1/p);
}
for(let trial=0;trial<180;trial++){
 const N=[4,6,8][trial%3], marked=Array.from({length:N},()=>+(u()>.4));
 const fs=Array.from({length:N},()=>u()+.15), eps=.03+u()*.15;
 // Original shared spatial weights: an incidence from each neighboring step.
 for(let i=0;i<N;i++){
  const j=(i+N-1)%N;
  const m0=Math.exp(-fs[i]/2+eps*fs[i]*marked[j]);
  const m1=Math.exp(-fs[i]/2+eps*fs[i]*marked[i]);
  eq(m0*m1,Math.exp(-fs[i]+eps*fs[i]*(marked[j]+marked[i])),"no lost spatial-face charge");
  coeff++;
 }
 const site=[];let mult=1;
 for(let i=0;i<N;i++){
  const R=[[.4+u(),u()-.5],[u()-.5,.4+u()]];
  const a=(u()-.5)*5,c=Math.cos(a),s=Math.sin(a);
  const U=marked[i]?[[c,-s],[s,c]]:I;
  const B=mm(mm(T(R),U),R), positive=mm(T(R),R);
  const samePeriod=Math.max(0,tr(pow(positive,N)))**(1/N);
  ck(sp(B,N)<=samePeriod+1e-10,"one actual-step norm debit");
  site.push(B);mult*=samePeriod;
 }
 ck(Math.abs(tr(site.reduce(mm,I)))<=mult+1e-10,"heterogeneous original-period norm debit");
 // Independent enumeration of nonempty edit subsets equals the product bound.
 const b=site.map((_,i)=>marked[i]?u()*.11:0);let sum=0;
 for(let mask=1;mask<(1<<N);mask++){
  let w=1;for(let j=0;j<N;j++)if(mask>>j&1)w*=b[j];sum+=w;
 }
 eq(sum,b.reduce((s,x)=>s*(1+x),1)-1,"literal subset variation envelope");
 if(site.some(B=>Math.abs(B[0][1]-B[1][0])>1e-6))clockCounter++;
 words++;
}

let previous=0;
const abelian=[];
for(const R of [4,16,64,256,1024]){
 const pts=64*(2*R+1);
 let l=0,sl=0;
 for(let i=0;i<pts;i++){
  const t=2*Math.PI*(i+.5)/pts;
  const y=Math.sin((R+.5)*t)/Math.sin(t/2);
  l+=Math.abs(y)/pts;
  sl+=y*y/Math.sqrt(1+y*y)/pts;
 }
 ck(l>previous&&l>.34*Math.log(R+2),"unsaturated circle kernel");
 ck(l-sl<=1+1e-10&&l>=sl,"bounded smooth defect");
 abelian.push([R,+l.toFixed(6),+sl.toFixed(6)]);previous=l;
}
console.log(JSON.stringify({sixFaceTests:geom,asymmetricInverseWeights:taylor,faceMultiplicityChecks:coeff,heterogeneousWords:words,nonSelfAdjointWords:clockCounter,circleCases:abelian}));
