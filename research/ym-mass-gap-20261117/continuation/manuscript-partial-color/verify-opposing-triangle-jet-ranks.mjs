
let checks=0;
function ok(t){if(!t)throw Error("failed check "+(checks+1));checks++}
function C(n,k){if(k>n)return 0n;let b=1n;for(let j=1;j<=k;j++)b=b*BigInt(n-j+1)/BigInt(j);return b}
function fall(n,k){let v=1n;for(let j=0;j<k;j++)v*=BigInt(n-j);return v}
function pairs(d){return Array.from({length:d+1},(_,i)=>[i,d-i])}
const P=65521;
function pow(x,k){let y=1;while(k){if(k%2)y=y*x%P;x=x*x%P;k=Math.floor(k/2)}return y}
for(const [q,a,c] of [...Array.from({length:13},(_,i)=>[i,341*i+4,160*i+3]),[10,3410,1600],[15,5115,2400],[6,8,8],[7,11,10],[8,51,10]]){
 const Q=q+1;
 // Use falling-factorial scaling, which clears all binomial denominators.
 const M=fall(a,Q)*fall(c,Q+1), s=i=>i%2?-1n:1n;
 const tips=pairs(Q), points=[];
 for(let d=0;d<=q;d++)for(const [i,j] of pairs(d))points.push([i,j],[a-i,c-j]);
 const fg=i=>s(i)*C(Q,i)*M/(C(a,i)*C(c,Q-i));
 const gg=i=>s(i)*C(Q,i)*M/(C(a,i)*C(c,Q+1-i));
 const top=tips.map(([i,j])=>s(i)*M/(fall(a,i)*fall(c,j+1)));
 for(let i=0;i<Q;i++)ok(BigInt((i+1)*(a-i))*C(Q,i+1)*top[i+1]===BigInt((i-Q)*(c-Q+i))*C(Q,i)*top[i]);
 for(const [u,v] of points){
   let f=0n,g=0n;
   for(const [i,j] of tips){f+=fg(i)*C(u,i)*C(v,j);g+=gg(i)*C(u,i)*C(v,j+1)}
   ok(f===0n);ok(g===0n);
 }
 const basis=[];
 for(let d=0;d<=2*q+1;d++){
  for(const [i,j] of pairs(d)){
   const v=points.map(([u,w])=>Number(C(u,i)*C(w,j)%BigInt(P)));
   for(const [k,r] of basis){let t=v[k];if(t)for(let l=k;l<v.length;l++)v[l]=(v[l]+(P-t)*r[l])%P}
   const k=v.findIndex(x=>x!==0);if(k<0)continue;let z=pow(v[k],P-2);
   for(let l=k;l<v.length;l++)v[l]=v[l]*z%P;
   basis.push([k,v]);
  }
  const full=k=>k<0?0:(k+1)*(k+2)/2;
  ok(basis.length===full(d)-full(d-Q)-full(d-Q-1));
 }
}
console.log("PASS "+checks+" exact formula, vanishing and modular interpolation assertions");
