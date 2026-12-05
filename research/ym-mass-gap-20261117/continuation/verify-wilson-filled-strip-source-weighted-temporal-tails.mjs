import assert from 'node:assert/strict';
const Q=[[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
const mult=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=x=>[x[0],-x[1],-x[2],-x[3]];
const m=(...a)=>a.reduce(mult,Q[0]);let rng=19001, split=0,flat=0,cycles=0;
const pick=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return Q[rng>>>29];};
for(let k=0;k<16000;k++){
 const [X,Y,bL,bR,dL,dR,cL,cR]=Array.from({length:8},pick);
 const B=m(bL,inv(bR)),D=m(dL,inv(dR)),C=m(cL,inv(cR));
 assert.equal(m(X,B,inv(Y),inv(D))[0],m(inv(dL),X,bL,inv(m(inv(dR),Y,bR)))[0]);
 assert.equal(m(B,inv(C))[0],m(inv(cL),bL,inv(m(inv(cR),bR)))[0]);split+=2;
}
for(let q=3;q<=36;q++)for(const H of Q)for(let j=0;j<q;j++){
 const B=j===q-1?H:Q[0],D=B;
 assert.equal(m(Q[0],B,inv(Q[0]),inv(D))[0],1);flat++;
}
const ids=Array.from({length:9},(_,k)=>[Math.floor(k/3),k%3]),cos=x=>Math.cos(2*Math.PI*x/3);
const product=(a,b)=>a.map(row=>b[0].map((_,j)=>row.reduce((z,v,k)=>z+v*b[k][j],0)));
const tr=a=>a.reduce((z,r,i)=>z+r[i],0), pow=(a,q)=>q===1?a:product(pow(a,q-1),a);
for(const b of [0.2,0.75,1.3,2.2,3.8])for(const delta of [0.1,0.25,0.5]){
 const temp=(x,y)=>Math.exp(b*(cos(y-x)-1)),sp=(x,y,B,D)=>Math.exp(b*(cos(x+B-y-D)-1));
 const K=ids.map(([x0,x1])=>ids.map(([y0,y1])=>ids.reduce((z,[b0,b1])=>z+ids.reduce((w,[d0,d1])=>w+sp(x0,y0,b0,d0)*sp(x1,y1,b1,d1)*temp(b0,b1)*temp(d0,d1)/81,0),0)));
 const nu=ids.map(([x0,x1])=>temp(x0,x1)/9),mark=ids.map(([x0,x1])=>Math.exp(delta*b*(1-cos(x1-x0))));
 const A=K.map((r,i)=>r.map((v,j)=>v*nu[j])),B=A.map((r,i)=>r.map((v,j)=>v*mark[j]));
 for(let q=3;q<=9;q++){
  const Z=tr(pow(A,q)),W=tr(pow(B,q));
  for(const J of [[0],[0,1],[0,q-1],[0,1,q-1],Array.from({length:q},(_,i)=>i)]){
   const mats=Array.from({length:q},(_,i)=>J.includes(i)?B:A), ratio=tr(mats.reduce(product))/Z;
   assert.ok(ratio <= (W/Z)**(J.length/q)+1e-12);cycles++;
  }
 }
}
console.log({split,flat,cycles});
