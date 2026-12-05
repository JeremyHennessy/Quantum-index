// Node or standalone JS. Exact modular characteristic-zero lower-rank certificate.
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
function certify(prime,split){
  check(prime>28&&Array.from({length:Math.floor(Math.sqrt(prime))-1},(_,i)=>i+2).every(i=>prime%i),"prime");
  const mod=x=>((x%prime)+prime)%prime, B=67, b=[1,B,B**2,B**3,0], key=v=>v.reduce((a,x,i)=>a+x*b[i],0);
  const add=(M,k,v)=>M.set(k,mod((M.get(k)||0)+v));
  const mul=(M,N)=>{const Q=new Map;for(const [a,x] of M)for(const [c,y] of N)add(Q,a+c,x*y);return Q;};
  const pairs=Array.from({length:5},(_,i)=>Array.from({length:4-i},(_,j)=>[i,i+j+1])).flat();
  const diff=(i,j)=>new Map([[b[i],-1],[b[j],1]]);
  const matches=a=>!a.length?[[]]:a.slice(1).flatMap(j=>matches(a.slice(1).filter(k=>k!==j)).map(m=>[[a[0],j],...m]));
  const M=matches([0,1,2,3,4,5]).map(m=>m.reduce((P,[i,j])=>j===5?P:mul(P,diff(i,j)),new Map([[0,1]])));
  const P=M.flatMap((w,i)=>M.slice(i).map(v=>mul(w,v)));
  const choose=[1,6,15,20,15,6,1];
  const edges=split.map(i=>pairs[i]);
  const block=E=>E.reduce((A,[i,j])=>mul(A,new Map(choose.map((c,k)=>[k*b[i]+(6-k)*b[j],(-1)**k*c]))),new Map([[0,1]]));
  let left=block(edges.slice(0,5)),right=block(edges.slice(5));
  if(right.size<left.size)[left,right]=[right,left];
  const memo=new Map;
  const delta=t=>{if(!memo.has(t)){let v=0; for(const [a,x] of left) v=(v+x*(right.get(t-a)||0))%prime; memo.set(t,v);}return memo.get(t);};
  const rows=[];
  for(let i=9;i<=17;i++)for(let j=9;j<=17;j++)for(let k=9;k<=17;k++)for(let l=9;l<=17;l++){
    const v=[i,j,k,l,64-i-j-k-l];
    if(v.every(x=>x>4&&x<=32)&&pairs.every(([a,d])=>v[a]+v[d]>20&&v[a]+v[d]<28))rows.push(v);
  }
  rows.sort((v,w)=>v.reduce((s,x)=>s+(5*x-64)**2,0)-w.reduce((s,x)=>s+(5*x-64)**2,0)||key(v)-key(w));
  const pivots=new Map,witness=[];
  for(const v of rows){
    const k=key(v), row=P.map(M=>mod([...M].reduce((s,[j,w])=>s+w*delta(k-j),0)));
    for(let j=0;j<row.length;j++){
      if(!row[j])continue;
      if(pivots.has(j)){const old=pivots.get(j), x=row[j];for(let c=j;c<row.length;c++)row[c]=mod(row[c]-x*old[c]);}
      else {
        let inv=1;while(mod(inv*row[j])!==1)inv++;
        for(let c=j;c<row.length;c++)row[c]=mod(inv*row[c]);
        pivots.set(j,row);witness.push([v,j]);break;
      }
    }
    if(pivots.size===15)break;
  }
  check(pivots.size===15,"critical coefficient rank");
  return {prime,rank:pivots.size,blockSizes:[left.size,right.size],regionRows:rows.length,coefficientQueries:memo.size,witness};
}
const a=certify(1009,[0,1,2,3,4,5,6,7,8,9]);
const b=certify(1013,[0,2,4,6,8,1,3,5,7,9]);
console.log(JSON.stringify({a,b}));
