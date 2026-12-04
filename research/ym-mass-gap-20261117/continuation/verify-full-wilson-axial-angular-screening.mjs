import assert from "node:assert/strict";
let n=0;
for(let v=2;v<=30;v++){
  const b=BigInt(v*v+1), c=BigInt(v*v-1), s=BigInt(2*v);
  for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++){
    // Compare quartets (A,A*,1,1) and (B,B*,B,B*).
    // 2B_real=1+A_real and B_im²=1−B_real² (no radical arithmetic).
    const X=BigInt(x),Y=BigInt(y),L=7n;
    const left=8n*((b*L-c*X)**2n+(s*Y)**2n+(b*L-b*X)**2n);
    const right=4n*((2n*b*L-(b+c)*X)**2n+(4n*b*b-(b+c)**2n)*Y*Y);
    assert.equal(left-right,4n*(b-c)**2n*(X*X-Y*Y));n++;
  }
}
function df(k){let p=1n;for(let j=k;j>0;j-=2)p*=BigInt(j);return p;}
function moment(a,b,c){
  if((a|b|c)&1)return 0n;
  return 105n*df(a-1)*df(b-1)*df(c-1)/df(a+b+c+1);
}
// Angular harmonic covariance for a uniform S² variable:
// E[(3 (p·U)²−|p|²)(3 (q·U)²−|q|²)] = (2/5)(3(p·q)²−|p|²|q|²).
for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++){
  const p=[BigInt(i),BigInt(j),BigInt(k)],q=[1n,-2n,3n];
  const norm=a=>a.reduce((x,y)=>x+y*y,0n);
  const dot=p.reduce((v,x,j)=>v+x*q[j],0n);
  const P=norm(p),Q=norm(q);
  let C=0n;
  for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){
    const m=[0,0,0];for(const z of [a,b,c,d])m[z]++;
    C+=9n*p[a]*p[b]*q[c]*q[d]*moment(...m);
  }
  C-=105n*P*Q;
  assert.equal(C,42n*(3n*dot*dot-P*Q));n++;
}
for(let N=3;N<=31;N++)for(let a=0;a<N;a++)for(let l=1;l<N;l++){
  const r2=Array.from({length:N},(_,i)=>BigInt((9*i*i+17*i+3*N)%23));
  let b=0n,v=0n;
  for(let j=0;j<l;j++)b+=r2[(a+j)%N]+r2[(a+j+1)%N];
  for(let j=0;j<=l;j++)v+=r2[(a+j)%N];
  assert(b<=2n*v);n++;
}
console.log(n+" exact checks");
