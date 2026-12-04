// Exact centered matched-period tests and numerical scalar imaginary-power symbol checks.
const chk=(x,s)=>{if(!x)throw Error(s);};let path=0,quartic=0,symbol=0;
const T=[[3n,1n],[1n,2n]],tr=m=>m[0][0]+m[1][1],mm=(a,b)=>a.map(r=>[0,1].map(j=>r[0]*b[0][j]+r[1]*b[1][j]));
const id=[[1n,0n],[0n,1n]], p=(a,j)=>{let m=id;for(let k=0;k<j;k++)m=mm(m,a);return m;};
const sum=a=>a.reduce((x,y)=>x+y,0n);
for(let L=4;L<=8;L+=2)for(let r=0;r<75;r++){
 const N=2*L, W=[BigInt(r%13-6),BigInt(r%17-8)],tn=p(T,N),z=tr(tn),C=W[0]*tn[0][0]+W[1]*tn[1][1],m=r%5+1,Fmax=BigInt(m);
 function packet(n,mark){
  const d=[];for(let x=0;x<2;x++)for(let y=0;y<2;y++){
   let A=0n,H=0n,D=0n,Y=0n;
   for(let s=0;s<(1<<(n-1));s++){
    const eta=[x,...Array.from({length:n-1},(_,i)=>(s>>i)&1),y];
    let t=1n;for(let k=0;k<n;k++)t*=T[eta[k]][eta[k+1]];
    const v=mark?BigInt(((s+x+3*y+r)%(2*m+1))-m):0n;
    const sc=z*(W[x]+W[y]+2n*sum(eta.slice(1,-1).map(k=>W[k])))-2n*BigInt(n)*C;
    A+=t;H+=v*t;D+=v*sc*t;Y+=v*v*sc*sc*t;
   }
   chk(D*D<=A*Y,"bridge Jensen in exact integer weights");
   d.push({A,H,D,Y});
  }
  return d;
 }
 const a=packet(L,true), b=packet(N/4,true), A=packet(L,false);
 chk(sum(A.map(q=>q.A*q.A))===z,"same matched period partition");
 chk(sum(a.map(q=>q.D*q.D))<=sum(a.map(q=>q.A*q.Y)),"normalized path derivative budget");path++;
 const W4=[[b[0].H,b[1].H],[b[2].H,b[3].H]],Wt=[[b[0].H,b[2].H],[b[1].H,b[3].H]];
 chk(tr(p(mm(Wt,W4),2))<=Fmax**4n*z,"four signed packets in original period");quartic++;
}
for(const y of [-20,-4,-.25,0,.5,3,10])for(let j=0;j<=1000;j++){
 const s=(j-500)*.125;const q=s===0?[0,y]:[(Math.cos(y*s)-1)/Math.tanh(s/2)/2,Math.sin(y*s)/Math.tanh(s/2)/2];
 const ex=s===0?[0,y]:(()=>{const k=Math.sign(s)/2+Math.sign(s)/Math.expm1(Math.abs(s));return[k*(Math.cos(y*s)-1),k*Math.sin(y*s)];})();
 chk(Math.hypot(q[0]-ex[0],q[1]-ex[1])<=1e-10,"symbol decomposition");symbol++;
}
console.log(JSON.stringify({path,quartic,symbol}));

