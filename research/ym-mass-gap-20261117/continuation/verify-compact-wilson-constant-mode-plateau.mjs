// Exact quaternion and normal-slice polynomial checks. No numerical fit.
let seed=37n, checks=0;
function draw(){seed=(48271n*seed)%2147483647n;return seed%15n-7n;}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const scale=(a,c)=>a.map(x=>x*c);
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
const mul=(a,b)=>[a[0]*b[0]-dot(a.slice(1),b.slice(1)),...add(add(scale(b.slice(1),a[0]),scale(a.slice(1),b[0])),cross(a.slice(1),b.slice(1)))];
const bar=a=>[a[0],...scale(a.slice(1),-1n)];
function eq(a,b){if(a!==b)throw Error(String(a)+' != '+String(b));checks++;}
function Q(M){let s=0n;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const c=cross(M[i],M[j]);s+=dot(c,c);}return s;}
for(let i=0;i<1200;i++){
 const A=Array.from({length:4},draw),B=Array.from({length:4},draw);
 const c=cross(A.slice(1),B.slice(1));
 eq(dot(A,A)*dot(B,B)-mul(mul(mul(A,B),bar(A)),bar(B))[0],2n*dot(c,c));
 const u=Array.from({length:3},draw),v=Array.from({length:4},draw);
 const w=cross(u,Array.from({length:3},draw)),z=cross(u,Array.from({length:3},draw));
 const b=[scale(w,v[1]),scale(w,-v[0]),scale(z,v[3]),scale(z,-v[2])];
 eq(dot(u,b[0]),0n);eq(dot(u,b[3]),0n);
 for(let j=0;j<3;j++)eq(b.reduce((s,x,k)=>s+x[j]*v[k],0n),0n);
 for(const e of [-3n,-1n,0n,1n,4n]){
   const M=b.map((x,j)=>add(scale(u,v[j]),scale(x,e)));
   eq(Q(M),e**2n*dot(u,u)*dot(v,v)*b.reduce((s,x)=>s+dot(x,x),0n)+e**4n*Q(b));
 }
}
console.log({checks,quaternionCases:1200,normalSlices:1200});
