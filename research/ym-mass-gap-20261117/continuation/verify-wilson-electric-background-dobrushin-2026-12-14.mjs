// Three independent tests for the electric-background finite-density argument.
// Exact beta=6/5 window: lower bound exp(a/b) via 0,...,18.
const ck=(x,s)=>{if(!x)throw Error(s)};
const pow=(a,k)=>a**BigInt(k), fact=n=>{let r=1n;for(let i=2;i<=n;i++)r*=BigInt(i);return r;};
function expGt(a,b,c){
 a=BigInt(a);b=BigInt(b);const n=18,D=pow(b,n)*fact(n);
 let N=0n;for(let i=0;i<=n;i++)N+=pow(a,i)*pow(b,n-i)*fact(n)/fact(i);
 return N>BigInt(c)*D;
}
ck(expGt(18,5,36)&&expGt(48,5,11250)&&expGt(42,5,1800),"rational electric heat bound");
ck(16000n<9n*1800n&&9n*1000n*1000n<11250n*999n&&8n*1009n<9000n,"geometric tail and u<1/8");
// Direct character sum versus Poisson images: numerical comparator only.
const pi=Math.PI;
function images(beta,a,b){
 let s=0;for(let m=-8;m<=8;m++)s+=Math.exp(-((a-b-2*pi*m)**2)/(4*beta))-Math.exp(-((a+b-2*pi*m)**2)/(4*beta));
 return Math.exp(beta)*Math.sqrt(pi/beta)*s/(4*Math.sin(a)*Math.sin(b));
}
function chars(beta,a,b){
 let s=0;for(let k=1;k<=140;k++)s+=Math.exp(-beta*(k*k-1))*Math.sin(k*a)*Math.sin(k*b);
 return s/(Math.sin(a)*Math.sin(b));
}
let kernel=0;for(const beta of [0.03,0.07,0.25,1.2])for(const a of [0.38,0.81,1.5,2.34])for(const b of [0.43,1.25,1.94,2.68]){
 const x=images(beta,a,b),y=chars(beta,a,b);ck(Math.abs(x-y)<1e-11*Math.max(1,Math.abs(x)),"Poisson kernel comparison");kernel++;
}
function conditional(beta,b){
 const N=2400,P=[];
 for(let i=0;i<N;i++){
  const theta=(i+0.5)*pi/N,y=images(beta,theta,pi/3),z=images(beta,theta,b);
  P[i]=y>0&&z>0?2*Math.log(Math.sin(theta))+5*Math.log(y)+Math.log(z):-Infinity;
 }
 const top=Math.max(...P),a=P.map(p=>Math.exp(p-top)),s=a.reduce((x,y)=>x+y,0);return a.map(v=>v/s);
}
const tv=[0.04,0.01,0.0025,0.000625].map(beta=>{
 const a=conditional(beta,pi/3),b=conditional(beta,2*pi/3);
 return a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0)/2;
});
ck(tv.every((v,i)=>!i||v>tv[i-1])&&tv.at(-1)>0.9999,"one-site low-beta control not observed");
// Exact twisted finite Z2 hit-link normalization, for noncommuting insertions.
// No coefficient is used as evidence for compact SU(2) convergence.
const verts=new Map,edges=new Map,ev=[];
const vi=(x,y)=>{const key=x+","+y;if(!verts.has(key))verts.set(key,verts.size);return verts.get(key);};
const ei=(a,b)=>{const key=[a,b].sort((a,b)=>a-b).join(":");if(!edges.has(key)){edges.set(key,edges.size);ev.push([a,b]);}return edges.get(key);};
const faces=[[0,0],[1,0],[3,1]].map(([x,y])=>{
 const a=vi(x,y),b=vi(x+1,y),c=vi(x+1,y+1),d=vi(x,y+1);return [ei(a,b),ei(b,c),ei(c,d),ei(d,a)];
});
const bit=xs=>xs.reduce((s,j)=>s|(1<<j),0),pop=x=>{let k=0;for(;x;x&=x-1)k++;return k};
const P=faces.map(f=>({s:bit(f),flip:bit(f),phase:0})),D=faces.map(f=>({s:1<<f[0],flip:0,phase:1<<f[0]}));
const vm=m=>ev.reduce((s,e,i)=>(m>>i&1)?s|bit(e):s,0),all=(1<<ev.length)-1,beta=8;
function tr(mask,word,gaps,negative){
 let ans=0n;
 for(let s=mask;;s=(s-1)&mask){
  let a=s,e=gaps[0]*pop(s),p=pop(s&negative);
  for(let j=0;j<word.length;j++){const w=word[j];p+=pop(a&w.phase);a^=w.flip;e+=gaps[j+1]*pop(a);}
  if(a===s)ans+=(p&1?-1n:1n)*(1n<<BigInt(beta*pop(mask)-e));
  if(!s)break;
 }
 return ans;
}
function comps(word){
 const A=[];
 for(const w of word){let m=w.s;
  for(let j=A.length-1;j>=0;j--)if(vm(m)&vm(A[j])){m|=A[j];A.splice(j,1);}
  A.push(m);
 }return A;
}
function free(mask,neg){let a=1n;for(let i=0;i<ev.length;i++)if(mask>>i&1)a*=((1n<<BigInt(beta))+(neg>>i&1?-1n:1n));return a;}
let normChecks=0,connected=0;
for(const C of [0,3,9,37,255])for(const a of [0,1])for(const b of [1,2])for(const variant of [0,1,2]){
 const w=[P[a],P[b],P[a],P[b]];
 if(variant===1)w.splice(1,0,D[a]);if(variant===2){w.splice(1,0,D[a]);w.splice(4,0,D[b]);}
 const gaps=Array.from({length:w.length+1},(_,i)=>i<beta?1:0);gaps[gaps.length-1]+=beta-gaps.reduce((s,x)=>s+x,0);
 const neg=bit(ev.flatMap(([i,j],e)=>((C>>i)^(C>>j))&1?[e]:[]));
 const A=comps(w),busy=A.reduce((s,m)=>s|m,0);
 let T=1n,den=1n;
 for(const m of A){T*=tr(m,w.map(o=>o.s&m?o:{s:0,flip:0,phase:0}),gaps,neg);den*=free(m,neg);}
 ck(den>0n&&tr(all,w,gaps,neg)*den===T*free(all,neg),"all-link versus normalized hit components");
 normChecks++;if(A.length===1)connected++;
}
console.log({exactBeta:"6/5",radialKernelControls:kernel,roughTv:tv.map(x=>Number(x.toFixed(7))),exactNormalizedTwistedWords:normChecks,connected});
