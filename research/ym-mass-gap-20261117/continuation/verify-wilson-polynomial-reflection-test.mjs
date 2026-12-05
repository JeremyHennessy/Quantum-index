// Diagnostics only; analytic Laurent proof is in the companion note.
import assert from 'node:assert/strict';
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n));
const scale=(a,q)=>a.map(x=>q*x);
const T=[[1n],[0n,1n]];for(let i=2;i<=30;i++)T.push(add([0n,...scale(T[i-1],2n)],scale(T[i-2],-1n)));
let analytic=0, examples=0, tail=0;
for(let D=1;D<=30;D++)for(let seed=1;seed<=8;seed++){
  let P=[];for(let j=0;j<=D;j++)P=add(P,scale(T[j],BigInt((j+1)*seed+j*j)*((-1n)**BigInt(j))));
  const d=D+1, fact=Array.from({length:d},(_,i)=>BigInt(i+1)).reduce((a,b)=>a*b,1n);
  const L=[0n,...P.map((v,i)=>v*(fact/BigInt(i+1)))];
  assert.equal(L[d]<0n,D%2===1);
  if(D%2===0){
    assert.ok(L[d-1]<0n);
    for(const centeredShiftNumerator of [0n,-1n,-8n,-16n,-100n]){
      // Substitute y=(z+z^-1+centeredShiftNumerator)/18 and clear 18^d.
      assert.ok(18n*L[d-1]+BigInt(d)*L[d]*centeredShiftNumerator<0n);analytic++;
    }
  }
  analytic++;
}
const q=[theta=>Math.exp(0.2*Math.cos(theta)-0.1*Math.cos(2*theta)),
         theta=>Math.exp(0.2*Math.cos(theta)-0.1*Math.cos(2*theta)+0.05*Math.cos(3*theta))];
for(const [i,f] of q.entries()){
  const n=2, N=4096;
  let dft=0;for(let j=0;j<N;j++){const th=2*Math.PI*j/N;dft+=f(th)*Math.cos(n*th)/N;}
  assert.ok(dft< -0.01,'negative eigenmode example '+i);examples++;
}
for(let il=0;il<=60;il++){
  const lambda=il/4;
  for(let k=Math.ceil(2*lambda)+1;k<=Math.ceil(2*lambda)+20;k++){
    let p=Math.exp(-lambda);for(let j=1;j<=k+1;j++)p*=lambda/j;
    let s=p;for(let j=k+2;j<=k+160;j++){p*=lambda/j;s+=p;}
    assert.ok(s<=Math.exp((Math.E-1)*lambda-(k+1))*(1+1e-12));tail++;
  }
}
console.log({analytic,examples,tail});
