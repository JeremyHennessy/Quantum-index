// Exact arithmetic for signed class contrasts on two independently Haar-distributed SU(2) holonomies.
const ok=(p,s)=>{if(!p)throw Error(s);};
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a||1n;};
const rat=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d;}const g=gcd(n,d);return[n/g,d/g];};
const plus=(x,y)=>rat(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const times=(x,y)=>rat(x[0]*y[0],x[1]*y[1]);
const neg=x=>[-x[0],x[1]];
const ge=(x,y)=>x[0]*y[1]>=x[1]*y[0];
const eq=(x,y)=>ge(x,y)&&ge(y,x);
const zero=rat(0);
function choose(n,k){let x=1n;for(let j=1;j<=k;j++)x=x*BigInt(n+1-j)/BigInt(j);return x;}
const moment=k=>rat(choose(2*k,k)/BigInt(k+1),4n**BigInt(k));
const mm=k=>k%2?zero:moment(k/2);
const stored=new Map();
function beta(p,q){
  const k=p+","+q;if(stored.has(k))return stored.get(k);
  let n=1n,d=1n;for(let i=0;i<p;i++)n*=BigInt(2*i+1);
  for(let i=0;i<q;i++)n*=BigInt(2*i+3);
  for(let i=0;i<p+q;i++)d*=BigInt(4+2*i);
  const value=rat(n,d);stored.set(k,value);return value;
}
let moments=0;
for(let p=0;p<=30;p++)for(let q=0;q<=30-p;q++){
  let s=zero;
  for(let j=0;j<=q;j++)s=plus(s,times(moment(p+j),rat(choose(q,j)*(j%2?-1n:1n))));
  ok(eq(s,beta(p,q)),"independent beta and Catalan moments");moments++;
}
const Gram=[];
for(let a=0;a<=15;a++){Gram[a]=[];
  for(let b=0;b<=15;b++){
    let v=zero;
    for(let j=1;j<=a;j+=2)for(let k=1;k<=b;k+=2)
      v=plus(v,times(rat(choose(a,j)*choose(b,k),j+k+1),beta(a+b-j-k,j+k)));
    Gram[a][b]=v;
  }
}
let finite=0,evalBounds=0,squarePush=0;
let rng=229322;const pick=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return(rng>>>8)%23-11;};
for(let J=1;J<=15;J++)for(let sample=0;sample<36;sample++){
  const c=Array.from({length:J+1},()=>BigInt(pick()));if(c[J]===0n)c[J]=1n;
  let D=0;for(let l=1;l<=J;l+=2)D+=2*l+1;
  const m=c.reduce((base,x,i)=>plus(base,times(rat(x),mm(i))),zero);
  let v=zero,h=zero;
  for(let i=0;i<=J;i++)for(let j=0;j<=J;j++){
    v=plus(v,times(rat(c[i]*c[j]),Gram[i][j]));
    h=plus(h,times(rat(c[i]*c[j]),mm(i+j)));
  }
  h=plus(h,neg(times(m,m)));
  ok(h[0]>0n&&ge(v,times(rat(1,16*D),h)),"all-signed lower comparison");finite++;
  const C=c.reduce((a,b)=>a+b,0n),e=[C,...Array(J).fill(0n)];
  for(let i=0;i<=J;i++)for(let j=0;j<=i;j++)e[j]-=c[i]*choose(i,j)*2n**BigInt(j)*((i-j)%2?-1n:1n);
  let endpoint=zero;
  for(let i=0;i<=J;i++)for(let j=0;j<=J;j++)endpoint=plus(endpoint,times(rat(e[i]*e[j]),moment(i+j)));
  ok(ge(v,times(rat(1,4*D),endpoint)),"odd zonal evaluation bound");evalBounds++;
  ok(ge(endpoint,times(rat(1,4),plus(h,times(plus(rat(C),neg(m)),plus(rat(C),neg(m)))))),"square pushforward lower");squarePush++;
}
ok(eq(Gram[1][1],rat(5,24)),"exact fundamental variance");
const G=[];
for(let j=0;j<4;j++)for(const s of [-2,2])G.push(Array.from({length:4},(_,k)=>k===j?s:0));
for(let m=0;m<16;m++)G.push(Array.from({length:4},(_,k)=>m>>k&1?1:-1));
const inv=q=>[q[0],-q[1],-q[2],-q[3]];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w].map(t=>t/2);
let words=0,S=0,SS=0,L=0,R=0,LR=0,LL=0,RR=0;
for(const A of G)for(const B of G){
  const b=mul(mul(A,B),inv(A)), l=mul(b,inv(B))[0],r=mul(b,B)[0];
  const s=l-r;S+=s;SS+=s*s;L+=l;R+=r;LR+=l*r;LL+=l*l;RR+=r*r;
  ok(l+r===B[0]**2,"exact quaternion parity split");words++;
}
ok(S===0&&eq(rat(SS,16*words),rat(5,24)),"exact shared contrast");
ok(eq(rat(L,2*words),rat(1,4))&&eq(rat(R,2*words),rat(1,4)),"means");
ok(eq(plus(rat(LR,4*words),rat(-1,16)),rat(-7,48)),"negative orientation covariance");
ok(eq(plus(rat(LL,4*words),rat(-1,16)),rat(13,48))&&LL===RR,"individual orientation variance");
console.log(JSON.stringify({moments,words,finite,evalBounds,squarePush,fundamentalAssertions:5}));
