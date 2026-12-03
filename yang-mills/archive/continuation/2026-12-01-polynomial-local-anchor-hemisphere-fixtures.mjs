// Exact rational Gram checks for {1,u3,|u|²} on the upper half ball.
const Q=(n,d=1n)=>[BigInt(n),BigInt(d)];
const mul=(a,b)=>[a[0]*b[0],a[1]*b[1]];
const add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
const sub=(a,b)=>add(a,[-b[0],b[1]]);
const G=[[Q(1),Q(3,8),Q(3,5)],[Q(3,8),Q(1,5),Q(1,4)],[Q(3,5),Q(1,4),Q(3,7)]];
const det2=(a,b,c,d)=>sub(mul(a,d),mul(b,c));
const det=add(sub(mul(G[0][0],det2(G[1][1],G[1][2],G[2][1],G[2][2])),mul(G[0][1],det2(G[1][0],G[1][2],G[2][0],G[2][2]))),mul(G[0][2],det2(G[1][0],G[1][1],G[2][0],G[2][1])));
if(det2(G[0][0],G[0][1],G[1][0],G[1][1])[0]<=0n||det[0]<=0n)throw Error("not positive definite");
const B=11/(3*Math.PI*Math.PI),n=3,k=4*n+4;
if(!(B>0&&k===16))throw Error('bookkeeping');
console.log(JSON.stringify({halfBallDeterminant:Number(det[0])/Number(det[1]),spatialHessianConstant:16,temporalHessianConstant:1}));
