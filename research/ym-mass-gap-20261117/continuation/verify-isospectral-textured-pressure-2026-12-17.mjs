import assert from "node:assert/strict";
const zero=n=>Array.from({length:n},()=>Array(n).fill(0n));
const mm=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((s,v,i)=>s+v*b[i][j],0n)));
const tr=a=>a.reduce((s,r,i)=>s+r[i],0n);
function pencil(a,b,c,x,y,short){
  const m=zero(3);m[1][1]=x*a*a;m[2][2]=x*c*c;
  if(short){m[0][1]=m[1][0]=y*a;m[1][2]=m[2][1]=y*b;}
  else m[0][2]=m[2][0]=y*c;
  return m;
}
let single=0,coupled=0,blocks=0;
for(let u=2n;u<=11n;u++)for(let v=1n;v<u;v++){
 const a=u*u-v*v,b=2n*u*v,c=u*u+v*v;
 for(let x=-3n;x<=3n;x++)for(let y=-4n;y<=4n;y++){
  const A=pencil(a,b,c,x,y,false),B=pencil(a,b,c,x,y,true);let P=A,Q=B;
  for(let n=1;n<=8;n++){assert.equal(tr(P),tr(Q));single++;P=mm(P,A);Q=mm(Q,B);}
 }
}
function sector(bits,t,short){
  const abc=[[3n,4n,5n],[5n,12n,13n],[8n,15n,17n]];
  const xa=[1n,2n,3n+t],ys=[2n+t,-1n,1n],act=[0,1,2].filter(i=>bits&(1<<i));
  const local=act.map(i=>pencil(...abc[i],xa[i],ys[i],short));
  const n=3**act.length,m=zero(n);
  // Distinct onsite closed cost and heterogeneous bond weights. Neither is a shared final partition factor.
  let scalar=0n;
  for(let i=0;i<3;i++) {
   let j=(i+1)%3;
   if(!(bits&(1<<i)))scalar+=2n*xa[i];
   if(Boolean(bits&(1<<i))!==Boolean(bits&(1<<j)))scalar+=xa[i]+xa[j];
  }
  for(let row=0;row<n;row++){
    m[row][row]=scalar;
    for(let k=0;k<act.length;k++){
     const stride=3**k, from=Math.floor(row/stride)%3;
     for(let to=0;to<3;to++)m[row][row+(to-from)*stride]+=local[k][from][to];
    }
  }
  return m;
}
for(let t=-2n;t<=3n;t++)for(let bits=0;bits<8;bits++){
 const A=sector(bits,t,false),B=sector(bits,t,true);let P=A,Q=B;
 for(let n=1;n<=A.length;n++){assert.equal(tr(P),tr(Q));coupled++;if(n<A.length){P=mm(P,A);Q=mm(Q,B);}}
 blocks++;
}
const log2=j=>BigInt(j.toString(2).length-1);
let allocation=0,dyadic=0;
for(let m=1n;m<=128n;m++){
 const base=4n*m+log2(m),volume=1n<<base;let used=0n;
 for(let j=1n;j<=m;j++){const count=1n<<(base-4n*j-log2(j));used+=count;assert.equal(count*(1n<<(4n*j+log2(j))),volume);allocation++;}
 assert(used<volume);
}
for(let k=0n;k<18n;k++) {
 const from=1n<<k,to=2n*from;let sum=0n;
 for(let j=from;j<to;j++){assert.equal(log2(j),k);sum++;dyadic++;}
 assert.equal(sum,1n<<k);
}
console.log(JSON.stringify({single,coupled,flag_blocks:blocks,allocation,dyadic}));
