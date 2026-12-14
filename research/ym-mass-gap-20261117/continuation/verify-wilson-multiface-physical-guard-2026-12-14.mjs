// Finite checks for the multi-face Wilson guard. Run with Node; no dependencies.
// The proof of the unbounded operators and of the physical guard is in the companion note.
function verify() {
  const need=(x,m)=>{if(!x)throw Error(m)};
  const L=4,V=L**3;
  const xyz=v=>[v%L,Math.floor(v/L)%L,Math.floor(v/L**2)];
  const vOf=v=>v[0]+L*(v[1]+L*v[2]);
  const adj=Array.from({length:V},(_,v)=>[0,1,2].flatMap(axis=>[-1,1].map(s=>{const w=xyz(v);w[axis]=(w[axis]+L+s)%L;return vOf(w)})));
  const ek=(v,w)=>v<w?v+":"+w:w+":"+v;
  const arcs=adj.flatMap((w,v)=>w.map(u=>[v,u])),N=arcs.length;
  const ids=new Map(arcs.map(([v,w],i)=>[v+":"+w,i]));
  const next=arcs.map(([v,w])=>adj[w].filter(u=>u!==v).map(u=>ids.get(w+":"+u)));
  // Exact-integer Karp DP starting at an arbitrary directed edge; verify strong connectivity.
  for(const transpose of [false,true]){
    const table=transpose?arcs.map((_,j)=>next.flatMap((ns,i)=>ns.includes(j)?[i]:[])):next;
    const seen=new Set([0]),queue=[0];
    for(const i of queue)for(const j of table[i])if(!seen.has(j)){seen.add(j);queue.push(j)}
    need(seen.size===N,"Karp graph not strongly connected");
  }
  const cmp=([a,b],[c,d])=>a*d-c*b;
  const gd=(a,b)=>b?gd(b,a%b):a;
  function maximumMean(J) {
    const wt=arcs.map(([v,w])=>+J.has(ek(v,w)));
    const dp=[Array(N).fill(-Infinity)];dp[0][0]=0;
    for(let k=1;k<=N;k++){
      const a=Array(N).fill(-Infinity);
      for(let i=0;i<N;i++)if(Number.isFinite(dp[k-1][i]))
        for(const j of next[i])a[j]=Math.max(a[j],dp[k-1][i]+wt[j]);
      dp.push(a);
    }
    let hi=[-1,1];
    for(let i=0;i<N;i++)if(Number.isFinite(dp[N][i])){
      let lo=[2,1];
      for(let k=0;k<N;k++)if(Number.isFinite(dp[k][i])){
        const t=[dp[N][i]-dp[k][i],N-k];if(cmp(t,lo)<0)lo=t;
      }
      if(cmp(lo,hi)>0)hi=lo;
    }
    const g=gd(hi[0],hi[1]),p=hi[0]/g,q=hi[1]/g;
    // Independent upper certificate: no increase after N-1 rounds of maximal-weight relaxation.
    const d=Array(N).fill(0);
    for(let k=0;k<N-1;k++)for(let i=0;i<N;i++)for(const j of next[i])d[j]=Math.max(d[j],d[i]+q*wt[j]-p);
    for(let i=0;i<N;i++)for(const j of next[i])need(d[j]>=d[i]+q*wt[j]-p,"positive cycle at claimed threshold");
    return [p,q];
  }
  const sq=[0,1,5,4];
  const edges=vs=>vs.map((v,i)=>ek(v,vs[(i+1)%vs.length]));
  const same=edges(sq);
  const qCases=[];
  for(let i=1;i<=4;i++){
    const J=new Set(same.slice(0,i));
    const q=maximumMean(J);
    need(q[0]*4===i*q[1],"square subpath maximum mean");
    need(same.filter(e=>J.has(e)).length===i,"explicit square lower witness");
    qCases.push(q.join("/"));
  }
  // Opposite-half transportation reconstructed by integral counting with doubled intervals.
  let localPairChecks=0;
  for(let t=0;t<240;t++){
    const labels=Array.from({length:6},(_,i)=>(t*(3+i)**2+(t+3*i)**2+7*i)%33);
    const S=labels.reduce((a,b)=>a+b,0);if(!S||2*Math.max(...labels)>S)continue;
    const a=labels.flatMap((n,i)=>Array(2*n).fill(i)),rows=Array(6).fill(0),cols=Array(6).fill(0);
    for(let k=0;k<2*S;k++){
      const i=a[k], j=a[(k+S)%(2*S)]; need(i!==j,"forbidden immediate reversal"); rows[i]++; cols[j]++;
    }
    need(labels.every((n,i)=>rows[i]===2*n&&cols[i]===2*n),"transport marginal");
    localPairChecks++;
  }
  const logfac=n=>{let a=0;for(let i=1;i<=n;i++)a+=Math.log(i);return a};
  function logI(n,b){
    const lead=n*Math.log(b/2)-logfac(n);let t=1,sum=1;
    for(let j=1;j<4000;j++){t*=(b*b/4)/(j*(n+j));sum+=t;if(t<sum*1e-17)break}
    return lead+Math.log(sum);
  }
  const c=(n,b)=>logI(1,b)-logI(n+1,b);
  // Many jointly occupied bounded forest components, actual plaquette-loop Gauss colors.
  const Jsets=[edges([0,1,5,4]).slice(0,3),edges([32,33,37,36]).slice(0,2),edges([16,17,21,20]).slice(0,1)];
  const J=new Set(Jsets.flat()),U=new Set();
  const outsiders=Jsets.map(edges=>new Set(edges.flatMap(e=>e.split(":").map(Number).flatMap(v=>adj[v].map(w=>ek(v,w)))).filter(e=>!J.has(e))));
  for(const O of outsiders)for(const e of O)U.add(e);
  need(J.size===6&&U.size<=10*J.size&&outsiders.reduce((n,O)=>n+O.size,0)>U.size,"neighbor overlap and bound");
  const loopList=[];
  for(let v=0;v<V;v++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
    const a=xyz(v), advance=(r,t)=>{const c=r.slice();c[t]=(c[t]+1)%L;return c};
    const b=advance(a,i),d=advance(a,j);loopList.push(edges([v,vOf(b),vOf(advance(b,j)),vOf(d)]));
  }
  let forestBudgets=0;
  for(let t=0;t<96;t++){
    const labels=new Map();
    for(const [i,loop] of loopList.entries()){
      const n=((17*i+13*t)**2+37*i+t)%77; if((i+t)%5!==0||!n)continue;
      for(const e of loop)labels.set(e,(labels.get(e)||0)+n);
    }
    const totals=group=>[...group].reduce((a,e)=>a+(labels.get(e)||0),0);
    need(6*totals(U)>=totals(J),"two-charge forest path bound");
    for(let i=0;i<Jsets.length;i++)need(Jsets[i].length*totals(outsiders[i])>=totals(Jsets[i]),"local no-reversal path bound");
    for(const b of [1,4,16,64,256]){
      const cost=g=>[...g].reduce((a,e)=>a+c(labels.get(e)||0,b),0);
      need(16*3**2*(4*3+6)*cost(U)+1e-8>=cost(J),"uniform forest padding cost");
      forestBudgets++;
    }
  }
  // At exactly half angle every even color loses the first endpoint coefficient.
  // Independently integrate the actual mark and verify the second endpoint, then
  // verify the predicted power growth with fixed branch label at critical alpha.
  const b=3, j0=60;
  function hard(n,theta){
    const m=n+1,N=48*m,dx=(Math.PI-theta)/N;
    const f=t=>Math.exp(-b*(1-Math.cos(t)))*Math.sin(t)*Math.sin(m*t);
    let acc=f(theta)+f(Math.PI);
    for(let i=1;i<N;i++)acc+=(i%2?4:2)*f(theta+i*dx);
    return (2/Math.PI)*acc*dx/(3*m);
  }
  const critical={};
  for(const k of [1,2,3]){
    const a=k/4,result=[];
    for(const n of [96,192,384,768,1536]){
      const mu=hard(n,Math.PI/2), muj=hard(n+j0,Math.PI/2);
      const estimate=(2/Math.PI)*b*Math.exp(-b)/(n+1)**3;
      need(Math.abs(Math.abs(mu)/estimate-1)<0.04,"second endpoint expansion");
      const scaled=Math.log(Math.abs(muj))+(k-1)*Math.log(Math.abs(mu))+(1-a)*(c(n+j0,b)-c(n,b))-3*a*c(j0,b);
      result.push(scaled);
    }
    const slope=(result.at(-1)-result.at(-2))/Math.log(2),expect=(1-a)*j0-3*k;
    need(Math.abs(slope-expect)<1.4,"critical branch-color growing power");
    critical[k]={slope,expect};
  }
  return {status:"PASS",directedArcs:N,squareThresholds:qCases,localPairChecks,forestBudgets,critical};
}

console.log(JSON.stringify(verify()));
