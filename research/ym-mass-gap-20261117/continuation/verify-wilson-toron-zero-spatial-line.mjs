// Exact angular/projection algebra and independent finite-circle numerical checks.
const ok=(c,m)=>{if(!c)throw Error(m)}, near=(a,b,m)=>ok(Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(a),Math.abs(b)),m);
const counts={angularGrams:0,projectionSymbols:0,circleChecks:0,primitiveNullChecks:0,collinearVertices:0,continuumChecks:0};
const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i],0);
const det3=A=>A[0][0]*(A[1][1]*A[2][2]-A[1][2]*A[2][1])-A[0][1]*(A[1][0]*A[2][2]-A[1][2]*A[2][0])+A[0][2]*(A[1][0]*A[2][1]-A[1][1]*A[2][0]);
const faces=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
for(let j=0;j<4;j++)for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)for(let z=-3;z<=3;z++){
 const b=[x,y,z];b.splice(j,0,1);const r=dot(b,b),inds=[0,1,2,3].filter(k=>k!==j);
 const map=inds.map(k=>faces.map(([i,h])=>b[i]*(h===k)-b[h]*(i===k)));
 const gram=map.map(v=>map.map(w=>dot(v,w)));
 ok(det3(gram)===r*r,"one perpendicular-color harmonic Gram");
 ok(gram.every((row,i)=>row.every((v,l)=>v===(i===l?r:0)-b[inds[i]]*b[inds[l]])),"rank-one Gram");
 counts.angularGrams++;
}
const rho=x=>2-2*Math.cos(x);
const fG=(l,N,j)=>Array.from({length:N},(_,n)=>Math.cos(2*Math.PI*n*j/N)/(l+rho(2*Math.PI*n/N))).reduce((a,b)=>a+b,0)/N;
const closed=(l,N,j)=>{const e=2*Math.asinh(Math.sqrt(l)/2);return (Math.exp(-e*j)+Math.exp(-e*(N-j)))/(2*Math.sinh(e)*(-Math.expm1(-N*e)));};
for(const L of [[5,6,7],[6,6,6],[6,8,10],[11,9,8]])for(const m of [[1,0,0],[0,1,2],[1,2,3],[-1,1,0]])for(const N of [5,8,11,16,32]){
 const ds=m.map((x,i)=>rho(2*Math.PI*x/L[i])), l=ds.reduce((a,b)=>a+b,0),Vs=L.reduce((a,b)=>a*b,1),V=N*Vs;
 for(let j=1;j<N;j++){
  const diag=Array(6).fill(0);let zero=0;
  for(let n=0;n<N;n++){
   const th=2*Math.PI*n/N, c=Math.cos(th*j)/N, d=[rho(th),...ds];
   const t=faces.map(([x,y])=>(d[x]+d[y])/(l+d[0]));
   near(t.reduce((a,b)=>a+b,0),3,"trace of exact curl projection");
   near(t.slice(0,3).reduce((a,b)=>a+b,0),3-2*l/(l+d[0]),"electric trace");counts.projectionSymbols++;
   for(let i=0;i<6;i++)diag[i]+=c*t[i];
   if(n!==0)zero+=c;
  }
  near(zero,-1/N,"ordinary zero-spatial electric block loses exactly one mode");
  near(diag.reduce((a,b)=>a+b,0)/V,0,"harmonic cross contact");
  const fromDirect=3*zero/Vs*diag.slice(0,3).reduce((a,b)=>a+b,0);
  near(fromDirect,6*l*closed(l,N,j)/V,"complete one-zero-spatial line");
  near(fG(l,N,j),closed(l,N,j),"original-period discrete Green function");
  counts.circleChecks++;
 }
}
// The strict triangle test is exact integer arithmetic, no equality tolerances.
for(let i=-12;i<=12;i++)for(let j=-10;j<=10;j++)for(let l=-10;l<=10;l++){
 const p=[i,j,l],q=[1-i,-j,-l], pp=dot(p,p),qq=dot(q,q),pq=dot(p,q);
 if(pp===0||qq===0)continue;
 if(pp*qq===pq*pq){ok(j===0&&l===0,"triangle equality collinear");ok(pq<0,"primitive k has no co-oriented nonzero summands");}
 counts.primitiveNullChecks++;
}
const md=(x,y)=>x[0]*y[0]-x.slice(1).reduce((s,v,i)=>s+v*y[i+1],0);
for(let u=1;u<=8;u++)for(let v=1;v<=8;v++)for(const s of [-1,1]){
 const p=[u,s*u,0,0],q=[v,s*v,0,0];
 for(let e=2;e<=3;e++)for(let f=2;f<=3;f++){
  const eps=[0,0,Number(e===2),Number(e===3)],eta=[0,0,Number(f===2),Number(f===3)];
  ok(2*(md(p,q)*md(eps,eta)-md(p,eta)*md(q,eps))===0,"Maxwell scalar collinear vertex");counts.collinearVertices++;
 }
}
for(const [B,L] of [[4,3],[6,5],[7,4]])for(const n of [100,200,400]){
 const a=1/n,N=B*n,Lx=L*n,t=B/4,j=Math.round(t/a),p=2*Math.PI/L,V4=B*L**3,Vlat=N*Lx**3;
 const l=rho(a*p),e=2*Math.asinh(Math.sqrt(l)/2), exact=6*l*closed(l,N,j)/(Vlat*a**5);
 const con=3*p/V4*(Math.exp(-p*j*a)+Math.exp(-p*(B-j*a)))/(-Math.expm1(-B*p));
 ok(e/a<p&&exact>0,"exact-mesh line lies below continuum light cone");
 ok(Math.abs(exact/con-1)<20*a*a,"scaled line converges with fixed physical endpoints");counts.continuumChecks++;
}
console.log(JSON.stringify(counts));
