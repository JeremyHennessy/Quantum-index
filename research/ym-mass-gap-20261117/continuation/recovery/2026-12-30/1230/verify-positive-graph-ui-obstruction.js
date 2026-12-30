// Positive 3-state T+V signed source comparator, numerical eigencheck of analytic perturbation.
function jac(A){A=A.map(x=>x.slice());let V=[[1,0,0],[0,1,0],[0,0,1]];
 for(let n=0;n<80;n++){let p=0,q=1;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(Math.abs(A[i][j])>Math.abs(A[p][q])){p=i;q=j}
  if(Math.abs(A[p][q])<1e-16)break;
  let th=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(th),s=Math.sin(th);
  for(let i=0;i<3;i++){let x=A[i][p],y=A[i][q];A[i][p]=c*x-s*y;A[i][q]=s*x+c*y}
  for(let j=0;j<3;j++){let x=A[p][j],y=A[q][j];A[p][j]=c*x-s*y;A[q][j]=s*x+c*y}
  for(let i=0;i<3;i++){let x=V[i][p],y=V[i][q];V[i][p]=c*x-s*y;V[i][q]=s*x+c*y}
 }
 return [0,1,2].sort((p,q)=>A[p][p]-A[q][q]).map(i=>({e:A[i][i],v:V.map(row=>row[i])}))
}
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);let out=[],checks=0;
for(let a of [.05,.02,.01,.005,.001,.0005,.0001,.00001]){
 let eta=a*a,H=[[.5-a+eta,-eta,0],[-eta,1+eta,-1],[0,-1,2.5]],eig=jac(H),phi=eig[0].v;if(phi[0]<0)phi=phi.map(x=>-x);
 let v=[.5-a,0,1.5],EV=dot(phi.map(x=>x*x),v),b=a**(-2.5)/Math.sqrt(Math.round(a**-3)),u=phi.map((x,i)=>2*b*(v[i]-EV)*x),coeff=eig.map(e=>dot(e.v,u));
 for(let i=0;i<3;i++){let e=eig[i];for(let j=0;j<3;j++){let rhs=dot(H[j],e.v);if(Math.abs(rhs-e.e*e.v[j])>1e-10)throw Error("eigen");checks++}}
 const t=1,f=phi.map((x,i)=>eig.slice(1).reduce((s,e,j)=>s+e.v[i]*coeff[j+1]*Math.exp(-t*(e.e-eig[0].e)/a),0)/x);
 let m2=dot(phi.map(x=>x*x),f.map(x=>x*x)),m4=dot(phi.map(x=>x*x),f.map(x=>x**4));
 out.push({a,gapPhys:(eig[1].e-eig[0].e)/a,softMass:coeff[1]**2,rareProb:phi[1]**2+phi[2]**2,rareProbOvera2:(phi[1]**2+phi[2]**2)/(a*a),m2,m4timesa2:m4*a*a,rareAmpTimesa:a*f[1]});
}
console.log(JSON.stringify({checks,out,limit:{softMass:16/125,rareProbOvera2:.8,m2:(16/125)*Math.exp(-2),m4timesa2:(.4**4)*.8*Math.exp(-4)},scope:"3-state graph exact signed source eigenvalue/rare smoothed moments numerical check; analytic perturbation establishes limits"}));
