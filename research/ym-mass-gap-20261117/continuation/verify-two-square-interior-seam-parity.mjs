// Independent Gaussian OU path check; the compact proof does not use numerical eigenvalues.
let n=0;
function check(x,label){if(!x)throw Error(label);n++}
const rho=v=>1+v/2-Math.sqrt(v*(v+4))/2;
const x=rho(3),y=rho(5);
function inverse(P){
 const A=P.map((r,i)=>[...r,...r.map((_,j)=>+(i===j))]);
 for(let i=0;i<4;i++){
  const t=A[i][i]; if(t<=0)throw Error("not SPD");
  for(let j=0;j<8;j++)A[i][j]/=t;
  for(let k=0;k<4;k++)if(k!==i){const q=A[k][i];for(let j=0;j<8;j++)A[k][j]-=q*A[i][j]}
 }
 return A.map(r=>r.slice(4))
}
function cov(l,a,b){
 const q=x**l,r=y**l,Q=1/(1-q*q),R=1/(1-r*r);
 const C=inverse([[Q,-a,-q*Q,0],[-a,R,0,-r*R],[-q*Q,0,Q,-b],[0,-r*R,-b,R]]);
 return 3*(C[0][2]*C[1][3]+C[0][3]*C[1][2])
}
function close(v,w,t){return Math.abs(v/w-1)<t}
for(let i=1;i<=32;i++){
 const a=i/128;
 for(let l=1;l<=65;l++){
  check(close(cov(l,0,0),3*(x*y)**l,2e-14),"unperturbed");
  check(close(cov(l,a,a),cov(l,-a,-a),2e-14),"simultaneous signs");
  check(close(cov(l,0,a),cov(l,0,-a),2e-14),"one seam sign immaterial");
  if(l>=55){
   const exp=6*a*a*x**(2*l)/(1-a*a)**4;
   check(close(cov(l,a,a),exp,2e-4),"equal signs slow");
   check(close(cov(l,a,-a),-exp,2e-4),"opposed signs slow");
   check(close(cov(l,0,a),3*(x*y)**l*(1+a*a)/(1-a*a)**2,3e-14),"one seam no slow channel");
  }
 }
}
// Direct Gaussian overlap <even,F odd> numerator with independent standard coordinates.
for(let d=1;d<=32;d++){
 let e=0;
 for(let i=0;i<d;i++)for(let j=0;j<d;j++)e+=(i===j?3:1)-1;
 check(e===2*d,"exact centered Wick contraction");
}
console.log({checks:n,x,y,even:x*x,odd:x*y});
