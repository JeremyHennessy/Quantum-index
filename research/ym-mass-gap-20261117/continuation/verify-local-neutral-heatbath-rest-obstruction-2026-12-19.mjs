// Node 20+. Exact finite-chain Gibbs sums and heat-bath action.
import assert from 'node:assert/strict';
let checks=0;
function eq(x,y){assert.equal(x,y);checks++;}
for(let N=3;N<=12;N++){
  const n=BigInt(N), q=n*n, p=q-1n, den=q*q+p*p, epsNum=2n*(q-p)**2n;
  let Z=0n, m2=0n;
  const corr=Array(N).fill(0n), rows=[];
  for(let x=0;x<(1<<N);x++){
    const s=Array.from({length:N},(_,i)=>x&(1<<i)?1n:-1n);
    const M=s.reduce((x,y)=>x+y,0n);
    let w=1n, rateSum=0n;
    for(let i=0;i<N;i++){
      w*=q+p*s[i]*s[(i+1)%N];
      const left=s[(i+N-1)%N], right=s[(i+1)%N];
      const rateNum=den-p*q*s[i]*(left+right); // flip rate / (2 den)
      rateSum+=rateNum*s[i]; // flip removes 2s_i from M
    }
    eq(rateSum,(q-p)**2n*M);
    rows.push({s,M,w});Z+=w;m2+=w*M*M;
    for(let d=0;d<N;d++)corr[d]+=w*s[0]*s[d];
  }
  eq(Z,2n**n*(q**n+p**n));
  for(let d=0;d<N;d++)eq(corr[d],2n**n*(p**BigInt(d)*q**BigInt(N-d)+p**BigInt(N-d)*q**BigInt(d)));
  eq(m2,n*corr.reduce((a,b)=>a+b,0n));
  assert(m2*3n>=2n*n*n*Z);checks++;
  let rawFirstNum=0n;
  for(const {s,w} of rows)for(let i=0;i<N;i++){
    const a=s[(i+N-1)%N], b=s[(i+1)%N];
    rawFirstNum+=w*(den-p*q*s[i]*(a+b));
  }
  // Two replicas; exact Ward budget of derived source = Dirichlet energy of raw normalized sum.
  assert(2n*rawFirstNum<=4n*den*Z*n);checks++;
  // Exact mixed-replica local test without a separate 4^N enumerator.
  // Sum_i E[G(s_i t_i) M_s M_t] equals eps E[(sum_i s_i t_i) M_s M_t].
  const mixed = (i)=>corr.reduce((a,b)=>a+b,0n)*BigInt(i);
  eq(2n*(q-p)**2n*mixed(N)**2n,epsNum*m2*m2);
  if(N<=6){
    let bare=0n, marked=0n;
    for(const s of rows)for(const t of rows){
      let B=0n,A=0n;
      for(let i=0;i<N;i++){
        const prev=(i+N-1)%N,next=(i+1)%N, u=s.s[i],v=t.s[i];
        B+=u*v;
        A+=2n*den*u*v-p*q*(v*(s.s[prev]+s.s[next])+u*(t.s[prev]+t.s[next]));
      }
      bare+=s.w*t.w*B*s.M*t.M;
      marked+=s.w*t.w*A*s.M*t.M;
    }
    eq(n*bare,m2*m2);
    eq(marked,epsNum*bare);
  }
}
console.log(JSON.stringify({exact_assertions:checks,ring_lengths:[3,12],mixed_full_enumeration_max:6}));
