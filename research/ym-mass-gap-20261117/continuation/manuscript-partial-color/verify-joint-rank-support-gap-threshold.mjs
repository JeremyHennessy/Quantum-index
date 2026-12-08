// Independent integer checks of the degree threshold and final two-coordinate caps.
const C=(n,k)=>{let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r;};
let cases=0,identities=0,slots=0;
for(let q=1;q<=28;q++)for(let da=0;da<=9;da++)for(let dc=0;dc<=9;dc++){
 const a=q+2+da,c=q+1+dc,m=a+c-2*q-2;
 const ok=[];for(let x=0;x<=q+1;x++)if(x+m<=a-1&&q+1-x+m<=c)ok.push(x);
 if(ok.length!==Math.max(q-m+1,0)||ok.some(x=>x<a-q-1||q+1-x<c-q))throw Error("caps");
 cases++;slots+=ok.length;
}
for(let m=1;m<=20;m++)for(let A=-3n;A<=4n;A++)for(let b=-4n;b<=4n;b++){
 const alpha=A+(A+1n)*b,gamma=b*((A-1n)+A*b),D=A*(1n+b)**2n,M=BigInt(m);
 if(alpha+gamma!==D)throw Error("D");
 for(const [X,Y] of [[1n,3n],[2n,-1n],[-4n,5n]]){
  const H=alpha*X+gamma*Y;
  let hp=0n;for(let i=0;i<=m;i++)hp+=C(m,i)*(alpha*X)**BigInt(i)*(gamma*Y)**BigInt(m-i);
  if(hp!==H**M|| (A===0n && H!==b*(X-Y)) || (b===-1n && H!==Y-X))throw Error("H");
  for(let i=1;i<=m;i++){
   const before=b*D**BigInt(m-i+1)*H**BigInt(i-1);
   const after=b*D**BigInt(m-i)*H**BigInt(i);
   if(D*after!==H*before)throw Error("bridge recurrence");
   identities++;
  }
 }
}
console.log({cases,slots,identities});
