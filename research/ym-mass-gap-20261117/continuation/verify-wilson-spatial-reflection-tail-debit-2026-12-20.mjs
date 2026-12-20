// Exact rational two-port reflection forms with a tunable high-momentum atom.
let checks=0;
const ck=p=>{if(!p)throw Error('rational assertion '+checks);checks++;};
const cm=([a,b],[c,d])=>[a*c-b*d,a*d+b*c];
function cp(u,n){let v=[1n,0n];while(n){if(n&1)v=cm(v,u);u=cm(u,u);n>>=1;}return v;}
for(let r=1;r<=99;r++){
 const d=2*r-1,s=BigInt(64*r), a=s*s-1n,b=2n*s,c=s*s+1n,u=[a,b];
 ck(a*a+b*b===c*c);
 const cd=cp(u,d)[0], cr=cp(u,2*r+d)[0];
 ck(2n*cr>c**BigInt(2*r+d));
 const Dmax=c**BigInt(2*r+2*d);
 const direct=cp(u,2*r)[0]*c**BigInt(2*d)-2n*cr*c**BigInt(d)+cp(u,2*r+2*d)[0];
 ck(direct===-2n*(c**BigInt(d)-cd)*cr);
 ck(direct<0n);
 // With low mass one, the π atom contributes +4 per unit mass for odd d.
 // Compare half, equal, and double the critical tail using denominator 8 Dmax.
 ck(8n*direct+4n*(-direct)<0n);
 ck(8n*direct+4n*(-2n*direct)===0n);
 ck(8n*direct+4n*(-4n*direct)>0n);
 ck(Dmax>0n);
}
console.log(JSON.stringify({checks,exactSeparations:99}));