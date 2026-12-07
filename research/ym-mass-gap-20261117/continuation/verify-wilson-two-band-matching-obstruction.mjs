const bin=(n,k)=>k===0?1n:(BigInt(n)*bin(n-1,k-1))/BigInt(k);
const denom=k=>8n**BigInt(k)*Array.from({length:k},(_,i)=>BigInt(i+1)).reduce((x,y)=>x*y,1n);
function logn(n,max){const z=4n*BigInt(n+1)**2n,A=[1n],L=[0n];for(let k=1;k<=max;k++){A[k]=-A[k-1]*(z-BigInt(2*k-1)**2n);L[k]=A[k];for(let j=1;j<k;j++)L[k]-=bin(k-1,j-1)*L[j]*A[k-j];}return L}
let checks=0;const result=[];
for(let t=0;t<=20;t+=2){
 const a=[t,t+2,t+2,t+2],b=[t+1,t+3,t+1,t+1];
 const vals=[];for(let k=1;k<=5;k++){const c=b.reduce((r,n)=>r+logn(n,5)[k],0n)-a.reduce((r,n)=>r+logn(n,5)[k],0n);vals.push([c,denom(k)]);}
 if(vals[0][0]!==0n||vals[1][0]!==0n||vals[2][0]<=0n||vals[3][0]*denom(3)!==3n*vals[2][0]*denom(4))throw Error('through 4');
 result.push(vals.map(x=>x.map(String))); checks+=5;
}
const same=(i,j,k)=>BigInt(result[i][4][0])*BigInt(result[j][2][0])===BigInt(result[j][4][0])*BigInt(result[i][2][0]);
for(let i=0;i<result.length;i++)for(let j=i+1;j<result.length;j++){if(same(i,j))throw Error('different rates');checks++;}
for(let t=0;t<=20;t+=2)for(let max=0;max<=15;max++){
 const k=[t+2,t,t+2],k2=[t+2,t+2,t+2],r=[t+2,t+2,t+2,t+2];
 const b=[t+2,t+1,t+2],b2=[t+2,t+3,t+2],j=[t+2,t+1,t+1,t+2];
 for(const [h,l,v] of [[k,k2,r],[b,b2,j]])for(let c=0;c<=3;c++)for(const f of [h,l]){
  const m=f[c-1]??0,n=f[c]??0,z=v[c];
  if(m+n+z<2*Math.max(m,n,z)||(m+n+z)%2)throw Error('triangle');
  checks++;
 }
}
console.log(JSON.stringify({checks,result:result.slice(0,2)}));
