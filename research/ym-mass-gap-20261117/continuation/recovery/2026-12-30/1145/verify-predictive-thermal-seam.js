// Exact rational probability fixture by integer path weights (4-state Markov comparator).
const P=Array.from({length:4},(_,x)=>Array.from({length:4},(_,y)=>x===y?2:((x-y+4)%4===2?0:1)));
let checks=0,assert=x=>{if(!x)throw Error("fail "+checks);checks++};
const W=(x,y)=>P[x].reduce((s,p,z)=>s+p*P[z][y],0),even=(x,y)=>P[x].reduce((s,p,z)=>s+(z%2===0?p*P[z][y]:0),0);
for(let x=0;x<4;x++)for(let y=0;y<4;y++){assert(P[x][y]===P[(x+2)%4][(y+2)%4]);assert(W(x,y)===W((x+2)%4,(y+2)%4));}
assert(W(0,0)===6&&W(0,2)===2&&even(0,0)===4&&even(0,2)===0);
let tot=0,one=0,two=0,both=0;
for(let g of [0,2])for(let x=0;x<4;x++)for(let y=0;y<4;y++){
 const v=P[0][x]*P[x][g]*P[g][y]*P[y][0];
 tot+=v;if(x%2===0)one+=v;if(y%2===0)two+=v;if(x%2===0&&y%2===0)both+=v;
}
assert(tot===40&&one===24&&two===24&&both===16);assert(25*(both*tot-one*two)===tot*tot);
let tested=0;
// for arbitrary observation error kernels on quotient states (integer likelihood weights),
// test the expected-TV mixture inequality and covariance residual bound in rational algebra.
for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)for(let p=0;p<=10;p++){
 let joint=[[p*a,p*(10-a)],[(10-p)*b,(10-p)*(10-b)]];
 let err=0,expectedNum=0,expectedDen=1;
 for(let j=0;j<2;j++){
  let n=joint[0][j]+joint[1][j];if(!n)continue;
  // MAP reconstruction; expected TV from true state to posterior equals 2p0p1, <= 2 min(p0,p1).
  let l=2*joint[0][j]*joint[1][j],r=2*Math.min(joint[0][j],joint[1][j])*n;
  assert(l<=r);err+=Math.min(joint[0][j],joint[1][j]);
  // conditional Bernoulli variance bound by mean-square decoder loss
  assert(joint[0][j]*joint[1][j]<=Math.min(joint[0][j],joint[1][j])*n);
 }
 tested++;
}
console.log(JSON.stringify({checks,tested,thermal:{total:tot,first:one,second:two,joint:both,covariance:"1/25"},scope:"exact finite Markov quotient and thermal two-arc relative-seam counterexample"}));
