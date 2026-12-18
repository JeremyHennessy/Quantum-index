// Exact two-ended exponents, tail-budget inequalities and indicator counting.
let n=0; const ck=x=>{if(!x)throw Error('fixture'); n++};
for(let M=1n;M<=10n;M++){
 const top=1n<<M;
 for(let b=0n;b<top;b++){
  let k=0n,z=b;while(z){k+=z&1n;z>>=1n}
  let choose=1n;
  for(let m=1n;m<=M;m++){
   choose=m<=k?choose*(k-m+1n)/m:0n;
   ck((k>=m?1n:0n)<=choose);
  }
 }
}
for(let r=4n;r<=180n;r+=4n)for(let w=0n;w<=r/4n;w++)for(let x=0n;x<=r/2n;x++){
 const y=x+w;ck(y<=3n*r/4n);ck(2n*((x-r)+(y-r))<=-3n*r/2n);
}
for(let r=8n;r<=300n;r+=8n)for(let B=1n;B<=30n;B++){
 const C=B*r/8n; ck(-B*r/4n+C<=-B*r/8n);
}
console.log(n+' exact indicator, two-ended and hot-tail checks');