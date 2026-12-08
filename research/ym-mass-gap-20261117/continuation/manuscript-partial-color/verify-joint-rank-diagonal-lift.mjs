// Independent exact checks for diagonal support and lift equations.
const ck=(x,m)=>{if(!x)throw Error(m)};
let slots=0,corners=0,syzygies=0;
for(let q=1;q<=24;q++)for(let a=q+2;a<=2*q+5;a++)for(let c=q+1;c<=2*q+5;c++){
 const m=a+c-2*q-2,pX=a-q-1,pY=c-q;
 let basis=0,monomials=0;
 for(let i=0;i<=q+1;i++){
   if(i>=pX&&q+1-i>=pY)monomials++;
   if([i,i+1].every(x=>x>=pX&&q+1-x>=pY)){basis++;slots++}
 }
 ck(basis===Math.max(q-m,0)&&basis===Math.max(monomials-1,0),"diagonal kernel");corners++;
}
for(let q=1;q<=6;q++)for(let m=1;m<=q;m++)for(let A=-3n;A<=3n;A++)for(let b=-3n;b<=3n;b++){
 const alpha=A+(A+1n)*b,gamma=b*((A-1n)+A*b),D=alpha+gamma;
 for(let X=-2n;X<=2n;X++)for(let Y=-2n;Y<=2n;Y++){
  const H=alpha*X+gamma*Y,Q=X**BigInt(q);
  for(let k=0;k<=m;k++){
   const g=D**BigInt(m-k)*H**BigInt(k)*Q;
   const c=(X-Y)*g,h0=D*g,h1=H*g;
   ck(D*c===(X-Y)*h0,"diagonal");
   ck(alpha*c===h1-Y*h0&&-gamma*c===h1-X*h0,"lift");
   if(k<m)ck(h1===D*D**BigInt(m-k-1)*H**BigInt(k+1)*Q,"next stage");
   syzygies++;
  }
 }
}
console.log({corners,slots,syzygies});
