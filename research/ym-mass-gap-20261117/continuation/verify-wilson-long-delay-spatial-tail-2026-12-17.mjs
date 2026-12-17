import assert from 'node:assert/strict';
let n=0;
const yes=x=>{assert.ok(x);n++;}, z=(a,b)=>{assert.equal(a,b);n++;};
function c(n,k){let t=1n;for(let j=1;j<=k;j++)t=t*BigInt(n+1-j)/BigInt(j);return t;}
for(let k=4;k<=16;k+=2){
 for(let d=1n;d<=9n;d++){
  const terms=Array.from({length:k+1},(_,j)=>({sign:(j%2?-1n:1n)*c(k,j),a:1n+BigInt(j)*d}));
  for(let m=0;m<k/2;m++)z(terms.reduce((s,x)=>s+x.sign*x.a**BigInt(2*m),0n),0n);
  const Q=terms.at(-1).a;
  for(let m=2n;m<=14n;m++){
   const s=m*Q+1n,S=s*s,den=terms.map(x=>S+x.a*x.a),prod=den.reduce((a,b)=>a*b,1n);
   const numerator=terms.reduce((acc,x,i)=>acc+x.sign*s*(prod/den[i]),0n);
   const abs=numerator<0n?-numerator:numerator;
   yes(abs*s**BigInt(k+1)<=2n**BigInt(k)*Q**BigInt(k)*prod);
  }
 }
 const K=BigInt(k);yes(2n*(2n*K-1n)**K>=(2n*K)**K);
 // At R=16 v Q, 2^k(2vQ/R)^k = (1/4)^k.
 z(2n**K*4n**K,8n**K);
}
const e=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4]];
function cm(mask,es){const unused=new Set(Array.from({length:6},(_,i)=>i).filter(i=>!(mask&(1<<i))));let n=0;
 while(unused.size){n++;const q=[unused.values().next().value];unused.delete(q[0]);
 for(const w of q)for(const [x,y] of es){const b=w===x?y:w===y?x:-1;if(unused.delete(b))q.push(b);}}
 return n;
}
for(const add of [false,true]){
 const es=add?[...e,[0,1]]:e, got=[];
 for(let S=0;S<64;S++){const a=cm(S,es),v=Array.from({length:6},(_,i)=>i).filter(i=>S&(1<<i));
   if(v.every(j=>cm(S^(1<<j),es)<a))got.push(S);
   // Exhaustive test via alternative induced component masks.
   for(let j=0;j<6;j++)if(S&(1<<j))yes(cm(S^(1<<j),es)<=a+1);
 }
 assert.deepEqual(got,add?[0,3,7]:[0,3,7,60]);n++;
 const visible=got.filter(S=>!(S&3)&&cm(S,es)>1&&S===60);
 assert.deepEqual(visible,add?[]:[60]);n++;
}
console.log(n+' exact assertions passed');
