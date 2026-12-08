const ck=(p,m)=>{if(!p)throw Error(m)};
const w=x=>x===0n?4n:1n;
const z=[-1n,0n,1n];
let cases=0,points=0;
for(const [a,b] of [[35n,1n],[6n,5n],[13n,3n],[10n,-3n],[7n,0n]]){
 const d=a*a-b*b;
 // x=a sqrt(3) U, y=b sqrt(3) U +sqrt(3d) V; odd radical terms sum to zero.
 let m1=0n,m2=0n,s1=0n,s2=0n,s12=0n,den=0n;
 for(const u of z)for(const v of z)for(const t of z)for(const j of z)for(const k of z)for(const l of z){
  const W=w(u)*w(v)*w(t)*w(j)*w(k)*w(l),X=3n*a*a*(u*u+v*v+t*t),B=3n*(b*b*(u*u+v*v+t*t)+d*(j*j+k*k+l*l)),C=6n*b*(u*j+v*k+t*l);
  den+=W;m1+=W*X;m2+=W*B;s1+=W*X*X;s2+=W*(B*B+d*C*C);s12+=W*X*B;points++;
 }
 ck(s12*den-m1*m2===6n*a*a*b*b*den*den,"cross Wick");
 ck(s1*den-m1*m1===6n*a**4n*den*den&&s2*den-m2*m2===6n*a**4n*den*den,"two marginal Wick");
 cases++;
}
ck(35n*35n-1n===1224n,"precision determinant");
ck(1224n/6n===204n,"scaled inverse");
console.log({cases,points});
