
function dot(x,y){return x.reduce((s,v,i)=>s+v*y[i],0)}
function matvec(A,x){return A.map(r=>dot(r,x))}
function eig(A){let n=A.length,M=A.map(r=>r.slice()),V=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
for(let it=0;it<1000;it++){let p=0,q=1,m=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(M[i][j])>m){m=Math.abs(M[i][j]);p=i;q=j}if(m<1e-16)break;
let th=.5*Math.atan2(2*M[p][q],M[q][q]-M[p][p]),c=Math.cos(th),s=Math.sin(th),app=M[p][p],aqq=M[q][q],apq=M[p][q];
for(let k=0;k<n;k++)if(k!==p&&k!==q){let x=M[k][p],y=M[k][q];M[k][p]=M[p][k]=c*x-s*y;M[k][q]=M[q][k]=s*x+c*y}
M[p][p]=c*c*app-2*s*c*apq+s*s*aqq;M[q][q]=s*s*app+2*s*c*apq+c*c*aqq;M[p][q]=M[q][p]=0;
for(let k=0;k<n;k++){let x=V[k][p],y=V[k][q];V[k][p]=c*x-s*y;V[k][q]=s*x+c*y}
}
return Array.from({length:n},(_,i)=>({e:M[i][i],v:V.map(r=>r[i])})).sort((a,b)=>a.e-b.e)}
function ground(t,v){let R=Math.hypot(t,v),r=[t,v+R],norm=Math.hypot(...r);return r.map(x=>x/norm)}
const A={t:1,v:Math.sqrt(3),c:6},B={t:2,v:Math.sqrt(28)/3,c:17/3},V=[A.c+A.v,A.c-A.v,B.c+B.v,B.c-B.v],ga=ground(A.t,A.v),gb=ground(B.t,B.v),normal=Math.hypot(ga[0],gb[0]),phi=[...ga.map(x=>x*gb[0]/normal),...gb.map(x=>x*ga[0]/normal)],mu=phi.map(x=>x*x);
const s=.5,tc=1,Tc=1;let checks=0;function ck(x){if(!x)throw Error("fail "+checks);checks++}
for(let q of [32,64,128,256,512,1024,2048]){
 const a=1/q,eps=a**3,H=[[A.t+V[0]+eps,-A.t,-eps,0],[-A.t,A.t+V[1],0,0],[-eps,0,B.t+V[2]+eps,-B.t],[0,0,-B.t,B.t+V[3]]];
 let D=H.map((r,i)=>r.map((x,j)=>x-5*(i===j))),ED=eig(D);ck(Math.abs(ED[0].e)<1e-12);ck(Math.abs(dot(phi,phi)-1)<1e-12);ck(Math.max(...matvec(D,phi).map(Math.abs))<1e-12);
 let Hs=H.map((r,i)=>r.map((x,j)=>x+s*V[i]*(i===j))),ES=eig(Hs),gs=ES[0].v;if(dot(gs,phi)<0)gs=gs.map(x=>-x);
 let Z=dot(gs,phi),r=gs.map(x=>x/Z),vEv=dot(V,mu),F=V.map((x,i)=>(x-vEv)*phi[i]),t=tc/a,T=Tc/a;
 function ev(v,fn){return Array(4).fill(0).map((_,i)=>ED.reduce((z,e,k)=>z+(k===0?fn(0):fn(e.e))*dot(e.v,v)*e.v[i],0))}
 let ht=ev(r,l=>Math.exp(-t*l)),dh=ev(r,l=>l*Math.exp(-t*l));
 let h=ht.map((x,i)=>x/phi[i]),U=dh.map((x,i)=>-x/(s*ht[i])),mean=dot(mu,U),varU=dot(mu,U.map(x=>(x-mean)**2)),Fn=ev(F,l=>Math.exp(-t*l)),varF=dot(Fn,Fn);
 let slab=Array(4).fill(0).map((_,i)=>ES.reduce((z,e)=>z+Math.exp(-T*(e.e-ES[0].e))*dot(e.v,phi)*e.v[i],0)),slabZ=dot(slab,phi);slab=slab.map(x=>x/slabZ);let sh=ev(slab,l=>Math.exp(-t*l));
 let offset=s*mean,edge=eps*phi[0]*phi[2]*(h[2]/h[0]+h[0]/h[2]-2);ck(offset+1e-12>=edge);ck(varF>=0);ck(h.every(x=>x>0));
 console.log(q,"gap/a³",ED[1].e/eps,"hA/a²",h[0]/(a*a),"offset/a",offset/a,"original var/a^6",varF/(a**6),"probe var/a²",varU/(a*a),"slab/ground hA",sh[0]/ht[0]);
}
console.log("PASS",checks,"graph checks; numeric illustration only; exact analytic perturbation proof")
