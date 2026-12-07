let n=0;
function eq(x,y){if(x!==y)throw Error(x+' != '+y);n++}
const planes=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)planes.push([i,j]);
const index=(i,j)=>planes.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
const seen=new Set();
for(let mu=0;mu<4;mu++){
 const dirs=[0,1,2,3].filter(i=>i!==mu);
 for(let v=0;v<3;v++)for(let w=v+1;w<3;w++){
   const k=[index(mu,dirs[v]),index(mu,dirs[w])].sort((a,b)=>a-b).join(',');
   eq(seen.has(k),false);seen.add(k);
 }
}
eq(seen.size,12);
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
const norm=x=>x.reduce((t,u)=>t+u*u,0n);
for(let a=-15n;a<=15n;a++)for(let b=-15n;b<=15n;b++){
 const F=[[a,b,1n],[b,a,2n],[a+b,a-b,3n]];
 const p=[a,b,a-b,2n*a,b-a,2n*b];let res=0n, want=0n;
 for(let i=0;i<6;i++)for(let j=0;j<i;j++){
  const v=Math.floor(i/2),w=Math.floor(j/2);
  res+=2n*(p[i]+p[j])*norm(cross(F[v],F[w]));
 }
 for(let i=0;i<3;i++)for(let j=0;j<i;j++)want+=4n*(p[2*i]+p[2*i+1]+p[2*j]+p[2*j+1])*norm(cross(F[i],F[j]));
 eq(res,want);
}
// k and -k give independent pure electric/magnetic directions by sums/differences.
const I=[[1n,0n,0n],[0n,1n,0n],[0n,0n,1n]];
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]);
for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
 const B=cross(I[i],I[j]),u=[...I[j],...B],v=[...I[j],...B.map(a=>-a)];
 for(let k=0;k<6;k++){eq(add(u,v)[k],k<3?2n*I[j][k]:0n);eq(sub(u,v)[k],k<3?0n:2n*B[k-3]);}
}
console.log(n+' exact axis, signed pair and transverse span assertions passed');
