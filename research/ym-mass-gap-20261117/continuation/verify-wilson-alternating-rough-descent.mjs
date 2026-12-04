// Rational period-two Bloch certificate and exact quaternion Wilson Hessian algebra.
const ck=(x,m)=>{if(!x)throw Error(m);};let bloch=0,alternating=0,plaquette=0;
for(let j=0n;j<=64n;j++){
 const p=j,q=192n,C=q*q-p*p,S=2n*p*q,D=p*p+q*q;
 ck(C*D>=S*S,"small angle");
 for(let z=-90n;z<=90n;z++){
  const E=90n,A=z,L=E*D+C*(E-A);
  ck(L*L>=E*E*D*D+(E*E-A*A)*S*S,"exact lowest-block bound");
  if(A===E)ck(L*L===E*E*D*D+(E*E-A*A)*S*S,"lowest attained");
  bloch++;
 }
}
const H=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const add=(a,b)=>a.map((x,i)=>x+b[i]),neg=a=>a.map(x=>-x),times=(a,j)=>a.map(x=>x*j),zero=[0n,0n,0n,0n],sq=a=>a.reduce((s,i)=>s+i*i,0n);
let state=195;const r=(n)=>((state=(Math.imul(state,1664525)+1013904223)>>>0)%n);
for(let m=0;m<1800;m++){
 const Z=Array.from({length:4},()=>[0n,0n,BigInt(r(21)-10),BigInt(r(21)-10)]);
 const A=Z.reduce(add,zero),Q=Z.map(x=>H(x,x)).reduce(add,zero);
 let pairs=zero,comm=zero;
 for(let j=0;j<4;j++)for(let k=j+1;k<4;k++){
  const ab=H(Z[j],Z[k]),ba=H(Z[k],Z[j]);pairs=add(pairs,ab);comm=add(comm,add(ab,neg(ba)));
 }
 const f=[3n,4n,0n,0n], Hess=-H(add(Q,times(pairs,2n)),f)[0];
 ck(Hess===3n*sq(A)-H(comm,f)[0],"ordered second derivative");
 ck(Hess>=-12n*Z.reduce((z,x)=>z+sq(x),0n),"magnetic lower envelope");plaquette++;
}
for(let n=2;n<=100;n+=2)for(let s=0;s<n;s++){
 const w=j=>(j%2===0?1:-1),f=w(s)-w((s+1)%n);
 ck(f===2*w(s)&&f+w((s+1)%n)-w((s+2)%n)===0,"alternating flux and vanishing two-cell average");alternating++;
}
console.log(JSON.stringify({bloch,plaquette,alternating}));

