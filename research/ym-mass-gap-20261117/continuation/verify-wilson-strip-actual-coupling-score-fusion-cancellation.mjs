import assert from 'node:assert/strict';
let checks=0;
const eq=(a,b)=>{assert.equal(a,b);checks++};
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((v,x,i)=>v+x*B[i][j],0)));
const comm=(A,B)=>{const X=mul(A,B),Y=mul(B,A);return X.map((r,i)=>r.map((x,j)=>x-Y[i][j]));};
// Most relevant resonant block, in integer multiples of the common denominator.
for(let t=-20;t<=20;t++)for(let s=-20;s<=20;s++){
 const L=[[0,1],[1,0]], F=[[2,0],[0,0]], M=[[t,s],[s,t]];
 eq(comm(L,M).flat().reduce((x,y)=>x+y*y,0),0);
 eq(comm(L,F).flat().reduce((x,y)=>x+y*y,0),8);
}
// Exact one-failure probability in integer numerators for four arbitrary link multipliers.
for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)for(let c=0;c<=10;c++)for(let d=0;d<=10;d++){
 const r=[a,b,c,d],tail=10000-a*b*c*d;
 const one=r.reduce((s,x,i)=>s+(10-x)*r.reduce((t,y,j)=>t*(i===j?1:y),1),0);
 let enumerated=0;
 for(let mask=1;mask<16;mask++)enumerated+=r.reduce((t,y,j)=>t*(mask>>j&1?10-y:y),1);
 eq(enumerated,tail);eq(one<=tail,true);
}
for(let n=0;n<40;n++){
 const c=n*(n+2);
 eq(3*Array.from({length:n+1},(_,j)=>(n-2*j)**2).reduce((x,y)=>x+y,0),(n+1)*c);
 eq(2*Array.from({length:n},(_,i)=>2*(1+i)+1).reduce((x,y)=>x+y,0),2*c);
}
console.log(checks+' exact checks');
