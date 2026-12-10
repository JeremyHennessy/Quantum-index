/* Original-period Wilson window algebra: exact positive finite-transfer comparator. */
let checks=0, windows=0, nontrivial=0;
function ok(v,label){if(!v)throw Error(label);checks++}
function m(f){return Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>BigInt(f(i,j))))}
const I=m((i,j)=>+(i===j)), tr=A=>A[0][0]+A[1][1]+A[2][2], t=A=>m((i,j)=>A[j][i]);
const mul=(A,B)=>m((i,j)=>A[i][0]*B[0][j]+A[i][1]*B[1][j]+A[i][2]*B[2][j]);
function pw(A,n){let X=I;while(n){if(n%2)X=mul(X,A);n=Math.floor(n/2);if(n)A=mul(A,A);}return X}
function prod(...ls){return ls.reduce(mul,I)}
function abs(x){return x<0n?-x:x}
for(let N=12;N<=96;N+=4)for(const w of [2,N/2]){
  let left=w/2,right=left+N/4,blank=N/2-w,p=N/w;
  ok(right<=N/2&&p%2===0&&blank>=0,"admissible tiling");
  ok(2*(N/4)+w+blank===N,"exact same period");
  const used=new Set();for(let k=0;k<p;k++){
    for(const dz of [-1,0]){const id=(N+k*w+dz)%N;ok(!used.has(id),"distinct normal force faces");used.add(id);}
  }
  for(let j=left+1;j<right;j++){
    const q=[j,2*right-j,j+N/2,2*right-j+N/2].map(x=>x%N);
    ok(new Set(q).size===4,"distinct alternating source copies");
  }
}
for(let seed=1;seed<=118;seed++){
  const N=12+4*(seed%6),f=N/4,w=seed%2===0?2:N/2,b=N/2-w,p=N/w,h=f-1;
  const D=m((i,j)=>1+(101*seed+31*i+73*j+61*i*j+37*i*seed+19*j*j*seed)%23);
  const A=mul(D,t(D)); // positive semidefinite and strictly positive kernel.
  const B=m((i,j)=>((29*seed+31*i+17*j+43*i*j+21*i*seed)%11-5)===0?0n:A[i][j]*BigInt((29*seed+31*i+17*j+43*i*j+21*i*seed)%11-5));
  const L=seed%f,R=h-L,K=prod(pw(A,L),B,pw(A,R));
  const T=pw(A,w),W=m((i,j)=>T[i][j]*BigInt((11*seed+7*i+13*j+9*i*j+seed*j)%7-3));
  const Z=tr(pw(A,N)), q=tr(pw(mul(K,t(K)),2)), g=tr(pw(mul(W,t(W)),p/2));
  const S=tr(prod(W,K,pw(A,b),t(K)));
  ok(abs(S)**BigInt(N)<=q**BigInt(N/2)*g**BigInt(w)*Z**BigInt(b),"one-period trace Holder");
  ok(g<=3n**BigInt(p)*Z,"signed replica absolute envelope");
  const U=tr(prod(pw(mul(t(B),B),2),pw(A,4*h)));
  const V=tr(prod(pw(mul(B,t(B)),2),pw(A,4*h)));
  ok(q<= (U>V?U:V),"four-source endpoint padding");
  if(S!==0n&&b>0)nontrivial++;
  windows++;
}
console.log(JSON.stringify({checks,windows,nonzeroThinForceTraces:nontrivial,arithmetic:"exact bigint",nativeSimulation:false}));
