// Exact integer numerator checks. Run: node verify-arbitrary-seam-color-masks.mjs
const I=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]];
const zero=I.map(row=>row.map(()=>0n));
const add=(A,B)=>A.map((row,i)=>row.map((x,j)=>x+B[i][j]));
const scale=(A,s)=>A.map(row=>row.map(x=>s*x));
const mul=(A,B)=>A.map(row=>[0,1,2].map(j=>row.reduce((s,x,k)=>s+x*B[k][j],0n)));
const tr=A=>A[0][0]+A[1][1]+A[2][2];
const prod=(seq)=>seq.reduce(mul,I);
const pow=(A,n)=>prod(Array(n).fill(A));
const outer=v=>v.map(x=>v.map(y=>x*y));
const assert=(c,s)=>{if(!c)throw new Error(s)};
const B=[[3n,1n,1n],[1n,3n,1n],[1n,1n,3n]];
const bases=[
 [[5n,0n,0n],[0n,5n,0n],[0n,0n,5n]],
 [[3n,4n,0n],[-4n,3n,0n],[0n,0n,5n]],
 [[5n,0n,0n],[0n,3n,4n],[0n,-4n,3n]],
 [[3n,0n,4n],[0n,5n,0n],[-4n,0n,3n]],
].map(b=>b.map(outer));
const levels=[[4,2,0],[1,4,2],[4,0,3],[3,1,4]];
const mask=(basis,coef,t)=>basis.reduce((s,m,j)=>coef[j]>=t?add(s,m):s,zero);
const layer=(basis,coef)=>basis.reduce((s,m,j)=>add(s,scale(m,BigInt(coef[j]))),zero);
const cyclic=(M,arcs)=>tr(prod(M.flatMap((X,i)=>[X,pow(B,2*arcs[i])])));
let averages=0,split=0,masks=0;
for(const P of bases)for(const c of levels)for(let t=1;t<=4;t++){
 const R=mask(P,c,t);assert(tr(mul(R,R))===25n*tr(R),'central subset is a projection');masks++;
}
for(let m=2;m<=4;m++)for(let s=0;s<24;s++){
 const arcs=Array.from({length:m},(_,j)=>1+(s+j*j+j)%3);
 if(arcs.reduce((a,b)=>a+b)%2)arcs[m-1]++;
 const P=arcs.map((_,j)=>bases[(s+j)%4]), c=arcs.map((_,j)=>levels[(s+2*j)%4]);
 const soft=P.map((p,j)=>layer(p,c[j]));
 let acc=0n;
 for(let k=0;k<4**m;k++){
  const R=P.map((p,j)=>mask(p,c[j],1+((k>>(2*j))&3)));
  acc+=cyclic(R,arcs);
 }
 assert(acc===cyclic(soft,arcs),'exact independent spectral layers');averages++;
 const H=P.map((p,j)=>mask(p,c[j],1+(s+j)%4));
 const cuts=H.map((p,i)=>prod([pow(B,arcs[(i+m-1)%m]),p,pow(B,arcs[i])]));
 assert(tr(prod(cuts))===cyclic(H,arcs),'unchanged original cycle under unequal arc splitting');split++;
}
const left=outer([1n,0n,0n]), right=outer([-3n,5n,0n]);
const mid=[[1n,0n,0n],[0n,1n,0n],[0n,0n,0n]];
const twiceSoft=[[2n,0n,0n],[0n,1n,0n],[0n,0n,0n]];
assert(tr(prod([left,B,mid,B,right,B,mid,B]))===0n,'exact reflected hard zero');
assert(tr(prod([left,B,twiceSoft,B,right,B,twiceSoft,B]))===144n,'positive full-support soft value');
const [X,Y,Z]=[[1n,0n,0n],[1n,2n,0n],[1n,-2n,0n]].map(outer);
assert(tr(prod([X,Y,Z]))===-3n,'negative unreflected cycle, denominator 25');
for(let J=0;J<32;J++){
 const j=J>>1;
 const coef=Array(2*j+1).fill(0);
 for(let x=0;x<=j;x++)for(let y=0;y<=j;y++)for(let n=Math.abs(x-y);n<=x+y;n+=2)coef[n]+=(x+1)*(y+1);
 const D=(n)=>(n+1)*(n+2)*(2*n+3)/6;
 assert(coef[0]===D(j) && coef.every((x,n)=>x>=0&&x<=(n+1)*D(j))&&2*j<=J,'SU2 dominated spectral layer');
}
console.log(JSON.stringify({masks,averages,split,characterCutoffs:32,signAndReflection:3,reflectedSoft:'36/(34*625)'}));
