// Node 18+. Quaternion corner defect, periodic exact preferred weight and trace budgets.
const I=[1,0,0,0],A=[0,1,0,0],B=[0,0,1,0];const cj=x=>[x[0],-x[1],-x[2],-x[3]];
const m=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const ok=(v,s)=>{if(!v)throw Error(s)};
let faces=0,pairs=0,par=0;
for(let W=2;W<=18;W++)for(let H=2;H<=21;H++){
 const ex=x=> x===W-1?A:I, ey=y=>y===H-1?B:I;
 let count=0;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const P=m(m(m(ex(x),ey(y)),cj(ex(x))),cj(ey(y)));
  const neg=x===W-1&&y===H-1;
  ok(P[0]===(neg?-1:1)&&P.slice(1).every(e=>e===0),"corner holonomy");
  if(P[0]===-1)count++;
  faces++;
 }
 ok(count===1,"odd preferred parity");pairs++;
}
for(let n=3;n<=12;n++)for(let D=2n;D<=8n;D++){
 let a=0n,b=0n;
 for(let s=0;s<(1<<n);s++){
  let k=0;for(let j=0;j<n;j++)k+=(s>>j)&1;
  if(k%2) b+=D**BigInt(n-k);else a+=D**BigInt(n-k);
 }
 ok(2n*b===(D+1n)**BigInt(n)-(D-1n)**BigInt(n),"odd binomial");
 ok(2n*a===(D+1n)**BigInt(n)+(D-1n)**BigInt(n),"even binomial");
 ok(b<=BigInt(n)*(D+1n)**BigInt(n-1),"odd suppression");
 par++;
}
console.log(`${faces} exact quaternion faces across ${pairs} rectangles; ${par} rational parity sums passed`);
