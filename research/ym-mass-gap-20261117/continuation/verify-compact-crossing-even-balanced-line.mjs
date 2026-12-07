// Exact rational checks of two independent Gaussian marked-kernel calculations.
const check=(b,m)=>{if(!b)throw Error(m)};
const Q=(n,d=1n)=>[BigInt(n),BigInt(d)];
const plus=([n,d],[a,b])=>[n*b+a*d,d*b];
const neg=([n,d])=>[-n,d];
const minus=(x,y)=>plus(x,neg(y));
const mul=([n,d],[a,b])=>[n*a,d*b];
const inv=([n,d])=>[d,n];
const div=(x,y)=>mul(x,inv(y));
const eq=([n,d],[a,b])=>n*b===a*d;
const one=Q(1),two=Q(2),four=Q(4);
let count=0;
for(let n=2;n<=160;n++){
  for(let j=1;j<n;j++){
    const q=Q(j,n), ratio=div(minus(one,q),plus(one,q)), z=div(mul(minus(one,q),minus(one,q)),q);
    // Divide all scores by the common signed color factor -sqrt(3/2)*v.
    const spatial=div(plus(q,inv(q)),two);
    const kinetic=div(mul(minus(one,q),minus(one,q)),mul(q,z));
    const physicalSplit=minus(spatial,kinetic);
    // An independent calculation via d(log vacuum width)/dθ and 2sinh ε.
    const derivativeSpatial=div(plus(z,two),two);
    const derivativeKinetic=one;
    const derivativeSplit=div(z,two);
    check(eq(spatial,derivativeSpatial)&&eq(kinetic,derivativeKinetic)&&eq(physicalSplit,derivativeSplit),'marked matrix entries');
    check(eq(div(physicalSplit,spatial),div(z,plus(z,two))),'uniform profile ratio');
    check(eq(mul(ratio,ratio),div(z,plus(z,four))),'vacuum variance');
    count++;
  }
}
console.log(JSON.stringify({rationalParameters:count,exactIdentitiesPerParameter:5}));
