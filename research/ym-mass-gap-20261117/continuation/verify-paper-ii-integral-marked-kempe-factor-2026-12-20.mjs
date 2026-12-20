import assert from 'node:assert/strict';
let checks=0,examples=0;
function ck(x){assert(x);checks++}
function test(H,p,r){
 const m=H.length,l=m-1;
 let cap=Array.from({length:2*l+2},()=>Array(2*l+2).fill(0)),S=2*l,T=S+1;
 for(let i=0;i<l;i++){
  cap[S][i]=p;cap[l+i][T]=p;
  for(let j=0;j<l;j++)cap[i][l+j]=H[i+1][j+1];
 }
 const init=cap.map(x=>x.slice());
 for(let A=0;A<2**l;A++)for(let B=0;B<2**l;B++){
  let aa=0,bb=0,e=0;
  for(let i=0;i<l;i++){
   if(B>>i&1)bb++;
   if(A>>i&1){aa++;for(let j=0;j<l;j++)if(!(B>>j&1))e+=H[i+1][j+1];}
  }
  ck(e>=p*(aa-bb));
  if(aa>bb)ck(e>=(p+r)*(aa-bb)-r);
 }
 let total=0;
 while(true){
  const pred=Array(cap.length).fill(-1),q=[S];pred[S]=S;
  for(let k=0;k<q.length&&pred[T]<0;k++)for(let j=0;j<cap.length;j++)if(pred[j]<0&&cap[q[k]][j]>0){pred[j]=q[k];q.push(j)}
  if(pred[T]<0)break;
  let amount=Infinity;for(let i=T;i!==S;i=pred[i])amount=Math.min(amount,cap[pred[i]][i]);
  for(let i=T;i!==S;i=pred[i]){cap[pred[i]][i]-=amount;cap[i][pred[i]]+=amount}
  total+=amount;
 }
 ck(total===p*l);
 const W=Array.from({length:l},(_,i)=>Array.from({length:l},(_,j)=>init[i][l+j]-cap[i][l+j]));
 for(let i=0;i<l;i++){
  ck(W[i].reduce((a,b)=>a+b,0)===p);ck(W.reduce((a,b)=>a+b[i],0)===p);
  for(let j=0;j<l;j++)ck(W[i][j]>=0&&W[i][j]<=H[i+1][j+1]);
 }
 examples++;
}
for(let r=0;r<=4;r++)for(let p=1;p<=5;p++){
 const d=[r,p+r,p+r],H=Array.from({length:3},()=>Array(3).fill(0));
 function rec(k,rs,cs){
  if(k===9){if(rs.every(x=>x===0)&&cs.every(x=>x===0))test(H,p,r);return;}
  const i=Math.floor(k/3),j=k%3;
  for(let a=0;a<=Math.min(rs[i],cs[j]);a++){
   H[i][j]=a;rs[i]-=a;cs[j]-=a;rec(k+1,rs,cs);rs[i]+=a;cs[j]+=a;
  }
 }
 rec(0,d.slice(),d.slice());
}
let seed=20261220;const next=()=>seed=(Math.imul(1664525,seed)+1013904223)>>>0;
for(let m=2;m<=7;m++)for(let t=0;t<32;t++){
 const p=1+t%7,r=t%5,d=Array.from({length:m},(_,j)=>j===0?r:p+r);
 const endpoints=d.flatMap((j,i)=>Array(j).fill(i)),other=endpoints.slice();
 for(let i=other.length-1;i>0;i--){const j=next()%(i+1);[other[i],other[j]]=[other[j],other[i]];}
 const H=Array.from({length:m},()=>Array(m).fill(0));
 endpoints.forEach((i,k)=>H[i][other[k]]++);test(H,p,r);
}
console.log(`${examples} graphs; ${checks} exact assertions`);
