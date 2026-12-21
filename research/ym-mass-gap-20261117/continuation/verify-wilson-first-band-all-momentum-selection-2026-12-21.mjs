// Run with Node.js. Exact Laurent coefficients, finite torus reflection phases,
// integer characteristic discriminants; floating-point used only for the trend check.
function main(){
let count=0;
const ck=(p)=>{if(!p)throw new Error("assertion "+count); count++;};
const R=[0,1,2], v=(j,a)=>R.map(i=>i===j?a:0), add=(x,y)=>R.map(i=>x[i]+y[i]), sub=(x,y)=>R.map(i=>x[i]-y[i]), key=x=>x.join(",");
function edges(j){
 const [r,s]=R.filter(i=>i!==j);
 return [[r,v(s,1)],[r,v(s,-1)],[s,v(r,1)],[s,v(r,-1)]];
}
for(const i of R) for(const j of R){
 const actual=new Map, gram=new Map;
 function inc(m,x){m.set(key(x),1+(m.get(key(x))||0));}
 for(const [a,x] of edges(i))for(const [b,y] of edges(j))if(a===b) inc(actual,sub(x,y));
 for(const a of R)if(a!==i&&a!==j)for(const s of [-1,1])for(const t of [-1,1])
  inc(gram,add(v(3-a-i,s),v(3-a-j,t)));
 ck(actual.size===gram.size);
 for(const [k,n] of actual)ck(gram.get(k)===n);
 ck((actual.get("0,0,0")||0)===(i===j?4:0));
}
for(const L of [6,8,10,12])for(const i of R)for(const j of R)for(let x=0;x<L;x++){
 const half=+(i!==j), center=2*x+half;
 const reflectedBase=((-x-half)%L+L)%L;
 const reflected=2*reflectedBase+half;
 ck((center+reflected)%(2*L)===0);
 ck((reflected-center)%4===0 ? !half : !!half);
}
const mm=(a,b)=>R.map(i=>R.map(j=>R.reduce((s,k)=>s+a[i][k]*b[k][j],0)));
for(let a=0;a<=32;a++)for(let b=0;b<=32;b++)for(let c=0;c<=32;c++){
 const M=[[0,c,b],[c,0,a],[b,a,0]], N=mm(M,M), M3=mm(M,N);
 const S=a*a+b*b+c*c, p=a*b*c;
 for(const i of R)for(const j of R)ck(M3[i][j]===S*M[i][j]+(i===j?2*p:0));
 ck((S**3===27*p*p)===(a===b&&b===c));
 if(p===0) for(const j of R)if([a,b,c][j]===0){
  const sig=R.map(i=>i===j?1:-1);
  for(const i of R)for(const k of R)ck((sig[i]-sig[k])*N[i][k]===0);
  if(S>0)ck(N[j][j]===S);
 }
 if(p>0 && a===b && b===c) for(const i of R)for(const j of R)
  ck(N[i][j]===(i===j?2*a*a:a*a));
}
let prev=Infinity;
for(const L of [6,8,16,32,64,128,256,512,1024]){
 const c=2*Math.sin(Math.PI/L), gap=c*Math.sqrt(c*c+32)/84;
 ck(gap>0&&gap<prev); prev=gap;
 ck(Math.abs(L*gap/(2*Math.PI*Math.sqrt(32)/84)-1)<1/L);
}
return count;
}
console.log(main()+" checks");
