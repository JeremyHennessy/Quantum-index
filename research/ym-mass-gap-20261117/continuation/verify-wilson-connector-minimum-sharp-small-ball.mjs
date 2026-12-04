// Exact quaternion-orbit arithmetic (run with Node.js; no dependencies).
const ck=(x,name)=>{if(!x)throw Error(name)};
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const adj=([a,b,c,d])=>[a,-b,-c,-d],sub=(a,b)=>a.map((v,j)=>v-b[j]),sq=a=>a.reduce((s,v)=>s+v*v,0n);
const Q=[[0n,1n,0n,0n],[0n,0n,1n,0n],[0n,0n,0n,1n]],O=[2n,0n,0n,0n];
const triplets=[
 [[0n,2n,0n,0n],[0n,0n,2n,0n],[0n,0n,0n,2n]],
 [[1n,1n,1n,1n],[1n,1n,-1n,1n],[1n,-1n,1n,1n]],
 [[2n,0n,0n,0n],[1n,1n,-1n,1n],[0n,0n,0n,2n]]
];
let checks=0,handed=0;
for(let x=-8n;x<=8n;x++)for(let y=-8n;y<=8n;y++)for(let z=-8n;z<=8n;z++){
 const v=x*x+y*y+z*z,d=v+1n,u=[1n-v,2n*x,2n*y,2n*z],iv=[0n,u[1],u[2],u[3]];
 ck(sq(u)===d*d,"rational sphere");
 for (const T of triplets){
  let orbit=0n,comm=0n;
  for(const A of T){
   orbit+=sq(sub(mul(mul(adj(u),A),u),A.map(x=>x*d*d)));
   comm+=sq(sub(mul(A,iv),mul(iv,A)));
   for(const B of [...T,O]){
    const e1=sq(sub(mul(A,u),mul(u,B)))*d*d;
    const e2=sq(sub(mul(mul(adj(u),A),u),B.map(x=>x*d*d)));
    ck(e1===e2,"Rayleigh equals conjugate mismatch");checks++;
   }
  }
  ck(orbit===comm*d*d,"orbit displacement by commutator");
 }
 const A=Q.map(x=>x.map(z=>2n*z)), B=[A[0],A[1],A[2].map(z=>-z)];
 ck(A.reduce((s,v,j)=>s+sq(sub(mul(v,u),mul(u,B[j]))),0n)===16n*d*d+32n*u[3]*u[3],"degenerate best fit with positive cost");
 handed++;
}
console.log({checks,handed});
