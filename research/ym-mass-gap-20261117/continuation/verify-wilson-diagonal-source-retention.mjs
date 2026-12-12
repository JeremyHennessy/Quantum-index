// Independent algebra and original plaquette geometry for the diagonal Wilson bridge proof.
const ok=(b,s)=>{if(!b)throw Error(s)};
const negQ=([a,b,c,d])=>[a,-b,-c,-d];
const prod=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const exp=(t,[a,b,c])=>{let n=Math.hypot(a,b,c),s=Math.sin(t)/n;return [Math.cos(t),s*a,s*b,s*c]};
const E=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
let invariance=0,parity=0,score=0,formFactors=0;
for(let j=1;j<=35;j++){
 const A=exp(j/19,[j%7+1,4,2]),B=exp(j/15,[1,j%11+1,2]),t=j/38,V=exp(t,[1,2,3]),inv=negQ(V),I=[1,0,0,0];
 for(let k=0;k<3;k++){
  const X=E[k],lv=prod(prod(negQ(V),X),V);
  const shifted=prod(exp(0.7,X.slice(1)),V);
  const r=prod(prod(negQ(shifted),X),shifted);
  ok(Math.hypot(...r.map((a,i)=>a-lv[i]))<2e-15,"zero Ito contraction along the actual rotation axis");invariance++;
  for(const direction of [1,-1]){
   const mk=v=>prod(prod(A,direction===1?prod(X,v):prod(negQ(v),X).map(x=>-x)),B)[0];
   const wp=v=>prod(prod(A,direction===1?v:negQ(v)),B)[0];
   for(const F of [mk,wp]){
    ok(Math.abs((F(V)+F(inv))/2-Math.cos(t)*F(I))<5e-16,"actual quaternion even-part identity");
    ok(Math.abs((F(V)-F(inv))/2)<=Math.sin(t)+1e-15,"actual quaternion odd-part loss");parity++;
   }
  }
 }
}
// Finite symmetric signed bridge surrogates; the even/odd decomposition must track both terms.
// A centered even quadratic grows like rho^{-1}; its odd part grows like rho^{-1/2}.
for(const rho of [1e-2,1e-4,1e-6,1e-8])for(const b of [1e-5,4e-4,0.007])for(let k=0;k<=4;k++){
 const s=Math.sqrt(rho),eps=2*b;
 const terms=[[-1,1],[1,1],[-1,3],[1,3]].map(([x,a])=>{
  const L=x*a/s+0.2*a, mean=(1+9)/2/rho+0.04*(1+9)/2;
  const Q=L*L-mean,M1=b*(0.4+x*s*a/5);
  let P=1;for(let j=0;j<k;j++)P*= b*(0.7+j*0.07+x*s*a/5+rho*a*a/6);
  return {q:Q*P, mixed:(2*L*M1+M1*M1-b/5)*P};
 });
 const total=terms.reduce((a,x)=>a+x.q+x.mixed,0)/4;
 ok(Math.abs(total)<=40*(k?1+b:b)*eps**k,"centered signed parity budget, no inverse rho");
 score++;
}
for(const L of [6,11,20,60]){
 const at=x=>(x+L)%L;const xyz=[0,0,0],faces=[];
 for(let d=0;d<3;d++)for(let e=d+1;e<3;e++)for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let k=0;k<L;k++){
  const q=[i,j,k],p=q.map((v,a)=>a===d?at(v+1):v),r=q.map((v,a)=>a===e?at(v+1):v);
  const ed=[[q,d],[p,e],[r,d],[q,e]];
  if(ed.some(([z,dir])=>dir===0&&z.every((v,a)=>v===xyz[a])))faces.push(q);
 }
 ok(faces.length===4,"four original touching plaquettes");
 for(const [k1,k2,k3] of [[1,0,0],[0,1,0],[1,1,1],[3,2,1]]){
  const P=[k1,k2,k3].map(x=>2*Math.PI*x/L);
  const t=faces.reduce(([a,b],q)=>{let x=q.reduce((z,v,i)=>z+v*P[i],0);return [a+Math.cos(x),b+Math.sin(x)];},[0,0]);
  ok(Math.abs(t[0]-2-Math.cos(P[1])-Math.cos(P[2]))<8e-15&&Math.abs(t[1]+Math.sin(P[1])+Math.sin(P[2]))<8e-15,"actual Fourier pattern");
  formFactors++;
 }
}
const diagonal=[];
for(const rho of [0.01,0.003,0.001,0.0001]){
 let Z=0,M=0;
 for(let n=0;n<=Math.ceil(15/Math.sqrt(rho));n++){const E=n*(n+2)/2,w=(n+1)**2*Math.exp(-rho*E);Z+=w;M+=w*E;}
 ok(Math.abs(rho*M/Z-(1.5-rho/2))<1e-12,"true compact free diagonal electric contact");diagonal.push(rho*M/Z);
}
console.log(JSON.stringify({invariance,parity,score,formFactors,diagonal}));
