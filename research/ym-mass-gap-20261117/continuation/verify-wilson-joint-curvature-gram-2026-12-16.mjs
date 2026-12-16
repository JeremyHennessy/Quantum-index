function tests(){
let n=0;
function ck(x){if(!x)throw Error("fixture "+n);++n}
const tr=a=>a[0].map((_,j)=>a.map(r=>r[j]));
const mm=(a,b)=>a.map(r=>tr(b).map(c=>r.reduce((s,x,j)=>s+x*c[j],0)));
const fn=a=>a.flat().reduce((s,x)=>s+x*x,0), sum=a=>a.reduce((s,x)=>s+x,0);
for(let N of [2,4,8,16,32,64]){
 const O=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>{
  let v=i&j,k=0;while(v){k^=v&1;v>>=1}return k?-1:1;
 }));
 const ot=tr(O);
 for(let t=1;t<=16;t++){
  const E=O.map((r,i)=>r.map((_,j)=>i===j?(i%7+1)*t:0));
  const B=O.map((r,i)=>r.map((_,j)=>(Math.min(i,j)*5+Math.max(i,j)*7+t)%11-5));
  const G=mm(mm(O,E),ot).map(r=>r.map(x=>x/N));
  const M=mm(mm(O,B),ot).map(r=>r.map(x=>x/N));
  ck(fn(B)===fn(M));
  const tr0=sum(mm(mm(M,M),G).map((r,i)=>r[i]));
  const tr1=sum(B.flatMap((r,i)=>r.map((x,j)=>x*x*(E[i][i]+E[j][j])/2)));
  ck(tr0===tr1);
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){
   ck(G[i][j]===G[j][i]);ck(M[i][j]===M[j][i]);
  }
 }
}
for(let a=1;a<=60;a++)for(let b=1;b<a;b++){
 // u=(x_+ + x_-)/sqrt 2 and v=(x_+ - x_-)/sqrt 2.
 // With Var(x_+)=a and Var(x_-)=b, the centered squares have
 // squared norms 2a² and 2b² and cross moment zero.
 const w=[2*a*a,2*b*b];
 const common=[1,0], contrast=[0,-2/b];
 const inner=sum(common.map((x,i)=>x*contrast[i]*w[i]));
 ck(inner===0);
 ck(common[0]*common[0]*w[0]===2*a*a);
 ck((a+b)-2*((a-b)/2)===2*b);
 ck((a+b)+2*((a-b)/2)===2*a);
}
return n;
}

console.log(tests()+" fixture assertions passed");
