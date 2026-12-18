import {strict as assert} from 'node:assert';
let checks=0;const ck=b=>{assert.ok(b);checks++};
const ab=x=>x<0n?-x:x;
const U=(j,x)=>{let a=0n,b=1n;for(let k=0;k<j;k++)[a,b]=[b,2n*x*b-a];return b;};
const T=(j,x)=>j===0?1n:x*U(j-1,x)-(j===1?0n:U(j-2,x));
for(let x=-6n;x<=6n;x++)for(let d=1;d<=38;d++){
 const r=k=>BigInt((k*k+3*k)%11-5);
 let e=[r(0),x*r(0)+r(1)];
 for(let k=2;k<=d;k++)e[k]=2n*x*e[k-1]-e[k-2]+r(k);
 let exact=T(d,x)*r(0);for(let k=1;k<=d;k++)exact+=U(d-k,x)*r(k);
 ck(exact===e[d]);
 const S=ab(x)>1n?ab(x):1n;
 let M=T(d,S)*ab(r(0));for(let k=1;k<=d;k++)M+=U(d-k,S)*ab(r(k));
 ck(ab(e[d])<=M);
}
// Compare independent incidence and dot counts for nonsymmetric weights.
const edges=[[0,1],[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4]];
for(let s=0;s<4096;s++){
 const weights=edges.map((_,i)=>1+((s*(i+11)^(s>>2))%13));
 const rho=(i,j)=>edges.reduce((tot,[u,v],k)=>tot+weights[k]*Number((Number(u===i)-Number(u===j))!==(Number(v===i)-Number(v===j))),0);
 const rhs=weights[5]+weights[6]+weights[7];
 ck(rho(0,1)-rho(0,5)===rhs);ck(rhs>0);
}
console.log(checks+' exact checks passed');
