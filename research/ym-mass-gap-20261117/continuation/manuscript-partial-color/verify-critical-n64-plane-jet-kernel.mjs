// Exact modular proof for the second critical grading, n=64. Node or standalone.
const yes=(v,m)=>{if(!v)throw Error(m);};
function certify(prime,edgesOrder){
 const mod=x=>((x%prime)+prime)%prime,B=49, b=[1,B,B*B,B**3,0];
 const key=v=>v.reduce((s,x,i)=>s+x*b[i],0);
 const decode=(k,total)=>{const v=[];for(let i=0;i<4;i++){v.push(k%B);k=Math.floor(k/B);}v.push(total-v.reduce((s,x)=>s+x,0));return v;};
 const pairs=Array.from({length:5},(_,i)=>Array.from({length:4-i},(_,j)=>[i,i+j+1])).flat();
 yes(prime>48&&Array.from({length:Math.floor(Math.sqrt(prime))-1},(_,i)=>i+2).every(i=>prime%i),"prime");
 const mul=(P,Q)=>{const M=new Map;for(const [x,u] of P)for(const [y,v] of Q)M.set(x+y,mod((M.get(x+y)||0)+u*v));return M;};
 const I=new Map([[0,1]]);
 const matches=a=>!a.length?[[]]:a.slice(1).flatMap(j=>matches(a.slice(1).filter(k=>k!==j)).map(m=>[[a[0],j],...m]));
 const mm=matches([0,1,2,3,4,5]).map(E=>E.reduce((P,[i,j])=>j===5?P:mul(P,new Map([[b[i],-1],[b[j],1]])),I));
 const inv=x=>{let j=1;while(mod(j*x)!==1)j++;return j;};
 const basis=[],columnHeads=new Map;
 for(let i=0;i<mm.length;i++){
   const v=new Map(mm[i]);
   for(const k of [...new Set(mm.flatMap(m=>[...m.keys()]))].sort((x,y)=>x-y)){
     if(!v.get(k))continue;
     if(columnHeads.has(k)){
       const lead=v.get(k);
       for(const [j,x] of columnHeads.get(k))v.set(j,mod((v.get(j)||0)-lead*x));
     } else {
       const t=inv(v.get(k));for(const [j,x] of v)v.set(j,mod(t*x));
       columnHeads.set(k,v);basis.push(i);break;
     }
   }
 }
 yes(basis.length===5,"degree-one basis");
 const cols=[];
 for(let a=0;a<5;a++)for(let b=a;b<5;b++)for(let c=b;c<5;c++)for(let d=c;d<5;d++){
  const inds=[a,b,c,d].map(i=>basis[i]), P=inds.reduce((p,i)=>mul(p,mm[i]),I);
  cols.push([...P].filter(([,v])=>v).map(([j,x])=>[decode(j,8),x]));
 }
 yes(cols.length===70,"degree-four generators");
 const choose=[1,12,66,220,495,792,924,792,495,220,66,12,1];
 let dp=new Uint16Array(B**4),nx=new Uint16Array(B**4),act=[0];
 const seen=new Uint8Array(B**4);
 dp[0]=1;
 for(const edge of edgesOrder){
   const [i,j]=pairs[edge],off=choose.map((_,a)=>a*b[i]+(12-a)*b[j]),value=choose.map((v,a)=>mod((-1)**a*v)),next=[];
   nx.fill(0);seen.fill(0);
   for(const k of act){const x=dp[k];if(!x)continue;for(let a=0;a<=12;a++){
     const z=k+off[a];if(!seen[z]){seen[z]=1;next.push(z);}nx[z]=(nx[z]+x*value[a])%prime;
   }}
   [dp,nx]=[nx,dp];act=next;
 }
 let evaluated=0;
 for(const z of [[2,3,5,7,11],[13,17,19,23,29],[31,37,41,43,47],[3,3,8,41,59],[1,2,3,4,5]]) {
   const pow=z.map(x=>{const p=[1];for(let i=1;i<=48;i++)p.push(mod(x*p[i-1]));return p;});
   let lhs=0,rhs=1;
   for(const k of act){if(dp[k]){const a=decode(k,120);yes(a.every(x=>x>=0&&x<=48),"digit domain");
      lhs=(lhs+a.reduce((m,x,i)=>(m*pow[i][x])%prime,dp[k]))%prime;}}
   for(const [i,j] of pairs){for(let v=0;v<12;v++)rhs=mod(rhs*(z[j]-z[i]));}
   yes(lhs===rhs,"Vandermonde evaluation");evaluated++;
 }
 const rows=[];
 for(let i=18;i<=33;i++)for(let j=18;j<=33;j++)for(let k=18;k<=33;k++)for(let l=18;l<=33;l++){
    const v=[i,j,k,l,128-i-j-k-l];
    if(v.every(x=>x>8&&x<=64)&&pairs.every(([a,b])=>v[a]+v[b]>40&&v[a]+v[b]<56))rows.push(v);
 }
 rows.sort((v,w)=>v.reduce((s,x)=>s+(5*x-128)**2,0)-w.reduce((s,x)=>s+(5*x-128)**2,0)||key(v)-key(w));
 const pivots=new Map,witness=[];
 for(const row of rows){
   const v=cols.map(Q=>mod(Q.reduce((s,[gamma,c])=>{
     const a=row.map((x,i)=>x-gamma[i]);
     return a.every(x=>x>=0&&x<=48)?s+c*dp[key(a)]:s;
   },0)));
   for(let i=0;i<v.length;i++){
     if(!v[i])continue;
     if(pivots.has(i)){
       const old=pivots.get(i),a=v[i];for(let j=i;j<v.length;j++)v[j]=mod(v[j]-a*old[j]);
     } else {
       const a=inv(v[i]);for(let j=i;j<v.length;j++)v[j]=mod(a*v[j]);
       pivots.set(i,v);witness.push([row,i]);break;
     }
   }
   if(pivots.size===65)break;
 }
 yes(pivots.size===65,"critical size 64 rank");
 return {prime,basis,rank:pivots.size,regionRows:rows.length,dpStates:act.length,evaluated,witness};
}
const a=certify(1009,[0,1,2,3,4,5,6,7,8,9]);
const b=certify(1013,[9,3,1,7,0,6,5,2,4,8]);
console.log(JSON.stringify({a,b}));