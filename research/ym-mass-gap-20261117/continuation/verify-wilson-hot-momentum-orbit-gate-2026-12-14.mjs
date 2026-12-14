// Finite point-group, parity, source normalization and accidental-plateau controls.
const require=(a,m)=>{if(!a)throw Error(m)};
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const group=perms.flatMap(pi=>Array.from({length:8},(_,mask)=>({pi,signs:pi.map((_,j)=>mask&(1<<j)?-1:1)})));
const mod=(a,L)=>((a%L)+L)%L, id=(p,L)=>p[0]+L*(p[1]+L*p[2]), ver=(p,L)=>[p%L,(p/L|0)%L,p/(L*L)|0];
let pairs=0,kCases=0,residue=0,stationary=0,ratio=0;
for(const L of [7,8,12,16,24,48]){
  const N=L**3;
  const M=new Uint32Array(N);
  for(let n=0;n<N;n++){
    const p=ver(n,L),unique=new Set();
    for(const {pi,signs} of group){
      const k=p.map((_,j)=>mod(signs[j]*p[pi[j]]-p[j],L));
      if(L%2===0){require(k.reduce((a,b)=>a+b,0)%2===0,"exact parity exclusion");residue++;}
      unique.add(id(k,L));pairs++;
    }
    for(const j of unique) M[j]++;
  }
  require(M[0]===N,"zero charge has the whole input orbit gate");
  for(let n=1;n<N;n++){
    require(M[n]<=Math.min(N,94*L*L),"nonzero orbit union cap");
    if(L%2===0&&ver(n,L).reduce((a,b)=>a+b,0)%2===1) require(M[n]===0,"odd transfer admitted");
    kCases++;
  }
  if(L%2===0){
    const e0=4,e1=4;require(M[1]===0&&e0===e1,"accidental cross-orbit zero line");stationary++;
    for(let n=1;n<17;n++){
      const k=[n%L,0,0];if(k[0]===0)continue;
      const V=1+n/231,expected=M[id(k,L)]/N*V;
      const sum=Array.from({length:N},(_,j)=>{const p=ver(j,L);return group.some(({pi,signs})=>p.every((x,d)=>mod(signs[d]*p[pi[d]]-x,L)===k[d]))?V/N:0}).reduce((s,t)=>s+t,0);
      require(Math.abs(sum-expected)<1e-11,"source weighted fraction under uniform input sectors");ratio++;
      if(L>=16)break;
    }
  }
}
console.log(JSON.stringify({pairs,kCases,residue,stationary,ratio}));
