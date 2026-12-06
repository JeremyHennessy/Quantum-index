// Exact finite-field support for node-local triple-cut directness.
// Characteristic-zero proof is in ALL-TEN-TRIPLE-NODE-JET-DIRECTNESS-2026-12-06.md.
const P=1009, mod=x=>((x%P)+P)%P;
let checks=0;
const ck=(x,m)=>{checks++;if(!x)throw Error(m);};
const pow=(x,n)=>{let a=1;for(x=mod(x);n;n>>=1,x=mod(x*x))if(n&1)a=mod(a*x);return a;};
const inv=x=>{if(!mod(x))throw Error("zero inverse");return pow(x,P-2);};
const omega=Array.from({length:P},(_,i)=>i).find(i=>i!==1&&pow(i,3)===1);
const dot=(a,b)=>a.reduce((s,x,i)=>mod(s+x*b[i]),0);
const proj=(v,p)=>v.map((x,i)=>mod(x-dot(v,p)*inv(6)*p[i]));
const quad=(p,v)=>dot(p,v.map(x=>mod(x*x)));
const split=(p,w)=>{
  const [a,b]=w.filter((_,i)=>p[i]===1),[c,d]=w.filter((_,i)=>p[i]===-1);
  return [mod(a-omega*b),mod(a-omega*omega*b),mod(c-omega*d),mod(c-omega*omega*d)];
};
const pol=(p,v,w)=>dot(p,v.map((x,i)=>mod(x*w[i])));
const mixes=Array.from({length:32},(_,i)=>2*i+1).filter(i=>i.toString(2).split("1").length===4);
let gridPairs=0;
for(const mask of mixes){
  const p=Array.from({length:6},(_,i)=>mask>>i&1?1:-1);
  const pos=[0,1,2,3,4,5].filter(i=>p[i]===1),neg=[0,1,2,3,4,5].filter(i=>p[i]===-1);
  const first=new Set(),second=new Set(),cells=new Set();
  for(const i of pos)for(const j of neg){
    const q=p.map((x,l)=>l===i||l===j?-x:x),w=proj(q,p);
    const [a,d,b,c]=split(p,w);
    ck(a&&b&&c&&d&&mod(a*d-b*c)===0&&quad(p,w)===0,"rank-one grid");
    ck(dot(p,w)===0&&mod(w.reduce((s,x)=>s+x,0))===0,"transverse");
    const r=mod(c*inv(a)),s=mod(b*inv(a));
    first.add(r);second.add(s);cells.add(r+","+s);gridPairs++;
    // Independently evaluate polarization on a basis of the four-dimensional chart.
    for(const block of [pos,neg])for(let k=0;k<2;k++){
      const z=Array(6).fill(0);z[block[k]]=1;z[block[2]]=-1;
      const [aa,dd,bb,cc]=split(p,z);
      ck(mod(a*dd+d*aa-b*cc-c*bb)===pol(p,w,z),"det polar");
      ck(pol(p,w,z)===mod(-2*(z[i]+z[j])),"linear term");
    }
    // In the local chart at p, the nonzero projection kernel direction is w,
    // and the nondegenerate tangent equation really depends on it.
    ck(w.some(v=>mod(v)!==0),"nonzero projection kernel");
    for(const t of [0,1,97]) {
      const y=proj(q.map((v,l)=>mod(v+t*p[l])),p);
      ck(y.every((v,l)=>v===w[l]),"quotient representative");
    }
  }
  ck(first.size===3&&second.size===3&&cells.size===9,"Cartesian grid");
}
const rank=cols=>{
  const rows=new Map();
  for(const col of cols){
    const a=col.slice();
    for(let i=0;i<a.length;i++){
      if(!a[i])continue;
      const r=rows.get(i);
      if(!r){const s=inv(a[i]);rows.set(i,a.map(x=>mod(x*s)));break;}
      const c=a[i];for(let j=i;j<a.length;j++)a[j]=mod(a[j]-c*r[j]);
    }
  }
  return rows.size;
};
let binom=[[1]];
for(let n=1;n<=34;n++)binom.push(Array.from({length:n+1},(_,i)=>mod((binom[n-1][i]??0)+(binom[n-1][i-1]??0))));
let binaryRanks=0;
for(let b=1;b<=34;b++)for(let ell=0;ell<=18;ell++){
  const cols=[];
  for(const r of [0,1,omega])for(let j=0;j<=ell;j++){
    const col=Array(b+ell+1).fill(0);
    for(let i=0;i<=b;i++)col[i+j]=mod(binom[b][i]*pow(r,i));
    cols.push(col);
  }
  ck(rank(cols)===Math.min(b+ell+1,3*(ell+1)),"binary Hermite rank");binaryRanks++;
}
// Grid obstruction is sharp as a surface assertion at k=3r, m=2r:
// the product of all six ruling equations to power r has those degrees/orders.
for(let n=25;n<=10000;n++){
  let k=Math.floor(n/4);if((k+n)%2)k--;
  const b=(n-k)/2,m=Math.floor(b/2);
  ck(3*m>2*k,"quarter-cutoff inclusion");
  const d=k+1, single=(d*(d+1)*(d+2))/6;
  ck(10*single<=((n+1)**3+n+1)/2,"ambient dimension");
}
console.log(JSON.stringify({status:"PASS",checks,gridPairs,binaryRanks,quarterGrades:9976}));
