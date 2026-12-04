import assert from 'node:assert/strict';
let exact=0;
const ok=x=>{assert.ok(x);exact++};
const eq=(a,b)=>{assert.equal(a,b);exact++};
for(let L=3;L<=7;L++)for(let M=4;M<=8;M++){
 const ids=new Map();
 const add=(x,j)=>x.map((v,i)=>(v+(j===i?1:0))%L);
 function vard(t,x,j,k){const id=[t,...x,j,k].join(':');if(!ids.has(id))ids.set(id,{t,x,j,k,c:0,h:0,kinc:0});return id;}
 const circle=(a,b,K)=>Math.min(Math.abs(a-b),K-Math.abs(a-b));
 const sp=(x,y)=>x.reduce((a,z,i)=>a+circle(z,y[i],L),0);
 function factor(S,m){
  eq(new Set(S).size,S.length);
  for(const v of S){const A=ids.get(v);m?A.h++:A.kinc++;A.c+=S.length-1;
   for(const w of S){const B=ids.get(w);ok(circle(A.t,B.t,M)<=1);ok(sp(A.x,B.x)<=2);}
  }
 }
 for(let t=0;t<M;t++)for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
  const o=[x,y,z],T=(t+1)%M;const E=(x,i,k)=>[vard(t,x,i,0),vard(T,x,i,0),...(k?[vard(t,x,i,1)]:[])];
  const H=(x)=>vard(0,x,-1,2);
  const seam=T===0;
  for(let i=0;i<3;i++) factor([...E(o,i,false),...(seam?[H(o),H(add(o,i))]:[])],false);
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const xi=add(o,i),xj=add(o,j);
   const S=[...E(o,i,true),...E(xi,j,true),...E(xj,i,true),...E(o,j,true),...(seam?[H(o),H(xi),H(xj),H(add(xi,j))]:[])];
   eq(S.length,seam?16:12);factor(S,true);
  }
 }
 for(const {k,h,kinc,c} of ids.values()){
  if(k===2){eq(kinc,6);eq(h,12);ok(c<=198);}
  if(k===1){eq(kinc,0);eq(h,4);ok(c<=60);}
  if(k===0){eq(kinc,2);eq(h,8);ok(c<=126);}
 }
}
ok(8n*(6n*3n*3n+12n*15n*2n)<4096n);
// Spectral term check: ordered/midpoint = (lambda_i/lambda_j)^(N/2).
for(let i=1n;i<=20n;i++)for(let j=1n;j<=20n;j++)for(let m=1n;m<=9n;m++){
 const limA=i>j?i:j, limB=i>j?j:i;
 const mid=(i*j)**m, ord=i**(2n*m);
 ok(ord*limB**m<=mid*limA**m);
 if(i>=j)eq(ord*limB**m,mid*limA**m);
}
console.log(exact+' exact seam incidence, graph distance and spectral-weight checks');
