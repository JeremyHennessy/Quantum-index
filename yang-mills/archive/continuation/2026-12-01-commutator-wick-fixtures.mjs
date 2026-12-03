// Integer Wick cross-pairing test of the three-color matrix determinant identity.
import assert from 'node:assert/strict';
const terms=[];
for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  terms.push([2,[[i,0],[i,0],[j,1],[j,1]]],[2,[[j,0],[j,0],[i,1],[i,1]]],
             [-4,[[i,0],[i,1],[j,0],[j,1]]]);
}
const perms=(x)=>x.length===0?[[]]:x.flatMap((v,i)=>perms(x.filter((_,j)=>i!==j)).map(y=>[v,...y]));
const order=perms([0,1,2,3]);
const covariance=M=>terms.reduce((S,[A,u])=>S+terms.reduce((T,[B,v])=>T+A*B*order.reduce((Q,p)=>Q+p.reduce((P,j,i)=>{
  const [c,x]=u[i],[d,y]=v[j];return c===d?P*M[x][y]:0;
},1),0),0),0);
let n=0;
for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++){
  assert.equal(covariance([[a,b],[c,d]]),144*(a*d-b*c)**2);n++;
}
assert.equal((120*(4/15))/8,4);
console.log(JSON.stringify({matrices:n,crossPairings:24}));
