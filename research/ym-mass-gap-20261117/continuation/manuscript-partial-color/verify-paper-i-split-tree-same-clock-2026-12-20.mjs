// Exact squared Wigner 6j from the general doubled-label Racah sum.
const fact=[1n];for(let i=1;i<=450;i++)fact.push(BigInt(i)*fact[i-1]);
let checks=0;function ok(x){if(!x)throw Error("check "+checks);checks++}
const half=x=>{ok(x%2===0);return x/2};
function delta(a,b,c){const l=half(a+b-c),m=half(a-b+c),n=half(-a+b+c);ok(Math.min(l,m,n)>=0);return [fact[l]*fact[m]*fact[n],fact[half(a+b+c)+1]]}
function square6(a,b,c,d,e,f){
 const tops=[half(a+b+c),half(a+e+f),half(d+b+f),half(d+e+c)];
 const bots=[half(a+b+d+e),half(a+c+d+f),half(b+c+e+f)];
 let w=0n,q=1n;
 for(let z=Math.max(...tops);z<=Math.min(...bots);z++){
   let den=1n;for(const t of tops)den*=fact[z-t];for(const b of bots)den*=fact[b-z];
   w=w*den+q*(z%2?-1n:1n)*fact[z+1];q*=den;
 }
 let num=w*w,den=q*q;
 for(const abc of [[a,b,c],[a,e,f],[d,b,f],[d,e,c]]){const [x,y]=delta(...abc);num*=x;den*=y}
 return [num,den];
}
for(let n=0;n<=96;n++){
 const d=BigInt(n+1), d2=d*d;
 let p=0n, best=0n;
 for(let j=0;j<=n;j++){
  const [a,b]=square6(n,n,2*j,n,n,0);
  ok(a*d2===b);
  const m=BigInt(2*j+1);
  ok((a*m*d2)%b===0n);
  p+=a*m*d2/b;if(m>best)best=m;
 }
 ok(p===d2);
 ok(best===BigInt(2*n+1));
 for(let r=1;r<=n+1;r++){let a=0n;for(let j=n-r+1;j<=n;j++)a+=BigInt(2*j+1);ok(a===BigInt(r)*(2n*d-BigInt(r)));ok(d2-a===(d-BigInt(r))**2n);}

 if(n>=3){ok(2n*best<=d2);ok(d2-best===BigInt(n)*BigInt(n));}
}
// pmax is 5/9 at n=2; the first polygon regime is n=3.
console.log(JSON.stringify({checks,maxN:96}));
