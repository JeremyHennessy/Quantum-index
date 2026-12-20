// Fock-basis spectral pairing and independent cubic momentum quadrature.
import assert from 'node:assert/strict';
let checks=0;
const ok=(x)=>{assert.ok(x);checks++;};
const close=(x,y,e=3e-13)=>ok(Math.abs(x-y)<=e*Math.max(1,Math.abs(x),Math.abs(y)));
const f=(b,e)=>1/(1+Math.exp(b*e));
const w=(b,D,q)=>Math.sinh(b*q/2)/(Math.cosh(b*D)+Math.cosh(b*q/2));
const count=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
for(const b of [.125,.5,1,2,4,8,16]) for(let l=-50;l<=50;l++){
  const d=l/53, energies=[4+d,4-d,-1.25], sums=Array.from({length:8},(_,n)=>energies.reduce((a,e,i)=>a+((n>>i)&1)*e,0));
  const weights=sums.map(e=>Math.exp(-b*e)), Z=weights.reduce((a,x)=>a+x,0);
  for(const [i,j] of [[0,1],[0,2]]){
    let result=0, rows=0;
    const low=energies[i]<=energies[j]?i:j, high=low===i?j:i;
    for(let s=0;s<8;s++) if(((s>>low)&1)&&!((s>>high)&1)){
      const u=s^(1<<i)^(1<<j);
      close(sums[u]-sums[s],energies[high]-energies[low]);
      const a=(-1)**count(s&((1<<low)-1)), v=s^(1<<low);
      const c=(-1)**count(v&((1<<high)-1));
      ok((v^(1<<high))===u&&Math.abs(a*c)===1&&count(u)===count(s));
      result+=(weights[s]-weights[u])/Z;
      rows++;
    }
    ok(rows===2);
    close(result,f(b,energies[low])-f(b,energies[high]));
    if(i===0&&j===1) close(result,w(b,4,2*Math.abs(d)));
    else ok(energies[high]-energies[low]>4);
  }
}
for(const b of [.1,1,10,100]) for(let j=1;j<70;j++){
  const q=.4/(b+1)*j/70;
  const denom=Math.cosh(b*4)+Math.cosh(b*q/2);
  const ratio=(Math.sinh(b*q/2)/(b*q/2))*Math.exp(b*4)/(2*denom);
  ok(ratio>=.24&&ratio<=1.02);
}
const eps=[1/8,1/16,1/32,1/64,1/128], K=256;
const arc=x=>Math.acos(Math.max(-1,Math.min(1,x)));
const mid=[.1127016653792583,.5,.8872983346207417], wt=[5/18,4/9,5/18];
const out=[];
for(const r of eps){
  let volume=0, response=0, inverse=0;
  for(let i=0;i<K;i++) for(let j=0;j<K;j++){
    const u=Math.cos(Math.PI*(i+.5)/K)+Math.cos(Math.PI*(j+.5)/K);
    for(const sign of [-1,1]){
      const lo=sign>0?r/2:-r, hi=sign>0?r:-r/2;
      const a=arc(hi-u), c=arc(lo-u);
      ok(c>=a);
      const dp=(c-a)/(Math.PI*K*K);
      volume+=dp;
      if(!dp) continue;
      for(let k=0;k<3;k++){
        const q=2*Math.abs(u+Math.cos(a+(c-a)*mid[k]));
        ok(q>=r-1e-14&&q<=2*r+1e-14);
        const z=dp*wt[k]*w(2,4,q);
        response+=z;inverse+=z/q**5;
      }
    }
  }
  ok(volume/r>.2&&volume/r<.4);
  out.push([r,volume/r,response/r**2,inverse*r**3]);
}
for(let i=1;i<out.length;i++)for(let j=1;j<4;j++)ok(Math.abs(out[i][j]/out[0][j]-1)<.06);
console.log(JSON.stringify({checks,columns:["r","geometric shell/r","Gibbs weight/r^2","inverse fifth times r^3"],rows:out}));
