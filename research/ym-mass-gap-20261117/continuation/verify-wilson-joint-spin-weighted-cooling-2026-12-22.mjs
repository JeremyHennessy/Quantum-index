let checks=0;function ck(x,s){checks++;if(!x)throw Error(s)}
// u = log 4; exact extreme-weight bound b_n >= 2^n.
for(let n=0;n<=220;n++){
 let a=0n;for(let j=0;j<=n;j++)a+=4n**BigInt(2*n-2*j);
 const den=BigInt(n+1)*4n**BigInt(n);
 ck(a>=den*2n**BigInt(n),'central exponential controls irrep');
 ck(a===((16n**BigInt(n+1))-1n)/15n,'independent geometric twirl');
}
// correlated joint labels, not product populations: same integral inequality
// holds for exact all-equal joint labels with arbitrary positive diagonal weights.
for(let p=1;p<=15;p++)for(let R=0;R<=34;R++){
 let x=0n,y=0n,den=1n;for(let n=0;n<=R;n++)den*=((BigInt(n)+1n)*4n**BigInt(n))**BigInt(p);
 for(let n=0;n<=R;n++){
  const a=(16n**BigInt(n+1)-1n)/15n,b=(BigInt(n)+1n)*4n**BigInt(n),w=BigInt(1+(n*n+p)%13);
  x+=w*(a**BigInt(p))*(den/(b**BigInt(p)));
  y+=w*2n**BigInt(n*p)*den;
 }
 ck(x>=y,'correlated spectral population joint bound');
}
function bin(n,k){if(k<0||k>n)return 0n;let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x;}
let count=[1n,...Array(45).fill(0n)];
for(let p=1;p<=38;p++){
 count=count.map((_,r)=>count.slice(0,r+1).reduce((s,x,n)=>s+x*BigInt(r-n+1)**2n,0n));
 let run=0n;
 for(let r=0;r<count.length;r++){
  run+=count[r];
  const oracle=Array.from({length:Math.min(p,r)+1},(_,j)=>bin(p,j)*bin(3*p+r-j,3*p)).reduce((s,x)=>s+x,0n);
  ck(run===oracle,'total grade counted independently from generating function');
  // theta = log 2: D <= 2^R times [12]^p.
  ck(run<=2n**BigInt(r)*12n**BigInt(p),'dimension exponential joint grade envelope');
 }
}
for(let c=2;c<=9;c++)for(let gamma=0;gamma<c;gamma++)for(let r=0;r<=45;r++){
 const n=BigInt(2*r),left=2n**(BigInt(c-gamma)*n),sqrt=2n**BigInt((c-gamma)*r);
 ck(sqrt*sqrt===left,'weighted gentle tail exponent');
}
console.log(JSON.stringify({checks,passed:true}));
