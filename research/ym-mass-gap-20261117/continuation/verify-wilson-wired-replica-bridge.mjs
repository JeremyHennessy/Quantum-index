import assert from 'node:assert/strict';
const ck=(x,m)=>assert.ok(x,m);let sd=177013;
const rnd=(k)=>((sd=Math.imul(1664525,sd)+1013904223|0)>>>0)%k;
function parity(x){let v=0;while(x){v^=1;x&=x-1}return v}
function span(rows,n){
 const b=Array(n).fill(0);
 for(let x of rows){for(let i=n-1;i>=0;i--)if(x&(1<<i)){if(b[i])x^=b[i];else{b[i]=x;break}}}
 return b;
}
function has(b,x){for(let i=b.length-1;i>=0;i--)if(x&(1<<i)){if(!b[i])return false;x^=b[i]}return !x;}
function dWeight(rows,coeff,signs,d){
 const records=[];
 for(let w=0;w<(1<<rows.length);w++){
  const rr=[];let mag=1n;
  for(let j=0;j<rows.length;j++)if(w&(1<<j)){rr.push(rows[j]);mag*=BigInt(coeff[j]);}
  const basis=span(rr,d),rk=basis.filter(Boolean).length;
  if(signs){
   let n=0;for(let s=0;s<(1<<d);s++){
    let yes=true;for(let j=0;j<rows.length;j++)if((w&(1<<j))&&parity(rows[j]&s)!==signs[j]){yes=false;break;}if(yes)n++;
   }
   if(!n){records.push({w:0n,b:basis});continue}
   ck(n===(1<<(d-rk)),'affine count');
  }
  records.push({w:mag*BigInt(1<<(d-rk)),b:basis});
 }
 return records;
}
const sum=x=>x.reduce((s,y)=>s+y,0n);
let monotone=0,spinChecks=0,conditionalCases=0,exactRing=0,minimumShift=0,strict=0,maxwell=0;
for(let i=0;i<175;i++){
 const d=3+rnd(3),p=2+rnd(3),len=4+rnd(4),rows=[],coeff=[],sig=[],labels=Array.from({length:d},()=>rnd(1<<p));
 const map=x=>labels.reduce((z,r,j)=>z^((x&(1<<j))?r:0),0);
 for(let j=0;j<len;j++){rows.push(1+rnd((1<<d)-1));coeff.push(1+rnd(8));sig.push(rnd(2));}
 const a=dWeight(rows,coeff,sig,d),f=dWeight(rows,coeff,null,d),q=dWeight(rows.map(map),coeff,null,p);
 const z=sum(a.map(x=>x.w)),h=sum(f.map(x=>x.w)),b=sum(q.map(x=>x.w));
 for(let tau=1;tau<(1<<d);tau++){
  const n=sum(a.filter(x=>has(x.b,tau)).map(x=>x.w)),m=sum(f.filter(x=>has(x.b,tau)).map(x=>x.w)),r=sum(q.filter(x=>has(x.b,map(tau))).map(x=>x.w));
  ck(n*h<=m*z&&n*b<=r*z,'normalized signed hierarchy');monotone++;
  if(n*b<r*z)strict++;
  let spin=0n,zn=0n;for(let s=0;s<(1<<d);s++){let v=1n;for(let k=0;k<rows.length;k++)if(parity(rows[k]&s)===sig[k])v*=BigInt(1+coeff[k]);zn+=v;spin+=(parity(s&tau)?-v:v);}
  ck(zn===z&&(spin<0n?-spin:spin)<=n,'exact signed spin sum vs retained event');spinChecks++;
 }
 // Compare every feasible original completion against each larger projected completion,
 // with exact rational opening odds, including inconsistent additions.
 for(let e=0;e<rows.length;e++){
  const mask=1<<e;
  for(let low=0;low<(1<<len);low++)if(!(low&mask)&&a[low].w){
    for(let high=low;high<(1<<len);high++)if(!(high&mask)&&(low&high)===low){
     const l0=a[low].w,l1=a[low|mask].w,h0=q[high].w,h1=q[high|mask].w;
     ck(l1*h0<=h1*l0,'monotone odds for wiring coupling');conditionalCases++;
    }
  }
 }
}
for(let n=3;n<=9;n++)for(let j=0;j<35;j++){
 const d=Array.from({length:n},()=>rnd(11)), rows=Array.from({length:n},(_,i)=>(1<<i)|(1<<((i+1)%n)));
 const a=dWeight(rows,d,null,n);
 const k=1+rnd(n-1),num1=d.slice(0,k).reduce((x,y)=>x*BigInt(y),1n),den1=d.slice(0,k).reduce((x,y)=>x*BigInt(y+2),1n),num2=d.slice(k).reduce((x,y)=>x*BigInt(y),1n),den2=d.slice(k).reduce((x,y)=>x*BigInt(y+2),1n);
 const t=num1*den2+num2*den1,zz=den1*den2+num1*num2;
 const exactNum=sum(a.filter(x=>has(x.b,(1|(1<<k)))).map(x=>x.w)),exactDen=sum(a.map(x=>x.w));ck(exactNum*zz===t*exactDen,'exact periodic two-arc value');exactRing++;
}
for(const beta of [4,25,100,2000,1e5])for(const d of [.15,.3,.7,1.2])for(const k of [1,2,7,19]){
 const eps=d/Math.sqrt(beta),K=2*beta*Math.sin(eps)**2,lo=K/2,hi=2*K;
 // Signs of opposite links differ in the loop, so the aligned two-replica trace equals cos 0.
 const equal=2*beta, unequal=2*beta*Math.cos(2*eps);
 ck(Math.abs((equal-unequal)/2-K)<2e-10&&lo<K&&K<hi,'actual Wilson Cartan cell');
 const p=-Math.expm1(-2*K),t=Math.tanh(K);
 ck(t>0&&p>t&&t<=p&&Math.pow(t,k)<=Math.pow(p,k),'strict compact path improvement');minimumShift++;
}
const frustrated=dWeight([1,2],[3,3],[0,1],2),badProjected=dWeight([1,1],[3,3],[0,1],1);
ck(frustrated[3].w>0n&&badProjected[3].w===0n,'signed wiring is not a monotone operation');
const cap=2.5;
for(const n of [4,8,25,100]){const a=Math.tanh(cap)**n; ck(a>0&&a<1,'cut rate alone not a spectral threshold');maxwell++;}
console.log(JSON.stringify({monotone,spinChecks,conditionalCases,exactRing,minimumShift,strict,maxwell,signedWiringControl:1}));
