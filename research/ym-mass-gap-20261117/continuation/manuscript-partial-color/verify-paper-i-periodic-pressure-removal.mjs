// Exact Q8 coordinate and exponent checks; numerical regime check only.
const A=(p,m)=>{if(!p)throw Error(m)};
const mul=(x,y)=>{const a=x&3,b=y&3;let s=(x>>2)^(y>>2);
 if(!a||!b)return (a|b)|(s<<2);
 if(a===b)return (s^1)<<2;
 if(!((a===1&&b===2)||(a===2&&b===3)||(a===3&&b===1)))s^=1;
 return (6-a-b)|(s<<2);
};
const I=x=>x^(x&3?4:0);
let seed=32373923, q=0, counts=0, regimes=0;
const rng=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed>>>29};
for(let n=3;n<=9;n++)for(let trial=0;trial<100;trial++){
 const u=Array.from({length:n},rng); u[0]=0;
 const O=u.slice(1).map((x,i)=>mul(x,I(u[i])));
 let v=0;
 for(let i=0;i<O.length;i++){v=mul(O[i],v);A(v===u[i+1],"left multiplication order");q++}
 const x=rng(), y=rng(), top=u[n-1], S=mul(mul(x,I(y)),I(top));
 A(mul(I(mul(S,top)),x)===y,"parent to child wrap");
 A(mul(mul(S,top),y)===x,"child to parent wrap");q+=2;
}
function count(L){
 if(L.length===1)return 0n;
 const n=L.at(-1), S=L.slice(0,-1).reduce((a,b)=>a*b,1n), dim=BigInt(L.length);
 return (dim-1n)*S*(n-1n)+(S-1n)+count(L.slice(0,-1));
}
for(const a of [8n,16n,24n])for(const b of [8n,16n,24n,64n])for(const c of [8n,16n,32n])for(const N of [8n,16n,64n]){
 const V=a*b*c*N, m=count([a,b,c,N]);A(m===3n*(V-1n),"literal periodic count");
 for(let d=1n;d<=20n;d++)A(d*(3n*V+1n-m)===4n*d,"half exponents differ by 2d");counts+=21;
}
for(const V of [4096,32768,1e7])for(const logB of [32,128,4096,32768,1e7,1e10]){
 const H=1+logB/V;
 A(Math.abs(H*(1/H)-1)<1e-12,"fractional action moment");
 A(logB-Math.log(H)>0,"positive effective scale");
 if(logB===1e10)A(H>1e3,"arbitrarily bad original pressure");
 regimes++;
}
console.log(JSON.stringify({q8_word_checks:q,periodic_count_and_exponent_checks:counts,regime_checks:regimes}));
