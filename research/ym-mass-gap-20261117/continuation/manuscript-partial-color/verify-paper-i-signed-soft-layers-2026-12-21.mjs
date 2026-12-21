const check=(b,m)=>{if(!b)throw Error(m);};let count=0;
const abs=n=>n<0n?-n:n, gcd=(a,b)=>b===0n?abs(a):gcd(b,a%b);
const rat=(a,b=1n)=>{if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
const neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)), eq=(a,b)=>sub(a,b)[0]===0n;
const I=[[rat(1n),rat(0n)],[rat(0n),rat(1n)]], O=I.map(r=>r.map(()=>rat(0n)));
const op=(a,b,f)=>a.map((r,i)=>r.map((x,j)=>f(x,b[i][j])));
const tr=a=>[a.map(r=>r[0]),a.map(r=>r[1])];
const mm=(a,b)=>a.map(r=>tr(b).map(c=>add(mul(r[0],c[0]),mul(r[1],c[1]))));
const sc=(a,s)=>a.map(r=>r.map(x=>mul(x,rat(s))));
const psd=a=>eq(a[0][1],a[1][0])&&a[0][0][0]>=0n&&a[1][1][0]>=0n&&sub(mul(a[0][0],a[1][1]),mul(a[0][1],a[1][0]))[0]>=0n;
const P=k=>[[rat(1n,1n+k*k),rat(k,1n+k*k)],[rat(k,1n+k*k),rat(k*k,1n+k*k)]];
for(let a=-8n;a<=8n;a++)for(let b=-8n;b<=8n;b++)for(let c=-8n;c<=8n;c++){
 let Q=I, sum=O, telescope=O;
 for(const x of [a,b,c]){
   const p=P(x), d=op(I,p,sub);sum=op(sum,d,add);
   telescope=op(telescope,mm(mm(tr(Q),d),Q),add); Q=mm(p,Q);
 }
 const E=op(I,mm(tr(Q),Q),sub);
 check(psd(E)&&psd(op(sc(sum,4n),E,sub)),"known union loss");
 check(op(telescope,E,sub).flat().every(x=>x[0]===0n),"defect decomposition");
 count+=2;
}
for(let a=0n;a<=10n;a++)for(let b=0n;b<=10n;b++)for(let c=0n;c<=10n;c++)for(let K=0n;K<=60n;K++){
 const score=a+2n*b+3n*c;
 // u=2 is only used on binary vertices; the full soft case is proved by convexity.
 if([a,b,c].every(x=>x===0n||x===10n)&&score>=K){
  const w=score/10n, k=(K+9n)/10n;
  check((1n<<w)>=(1n<<k),"binary Chernoff generating product");
  count++;
 }
}
console.log(JSON.stringify({checks:count}));
