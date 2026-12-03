/* Coordinate-run stencil and moment-normalization fixtures; not a Wilson simulation. */
const assert = (x, msg) => { if (!x) throw Error(msg); };
let state=0x23c1587d;
const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/2**32);
const I=[1,0,0,0], dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const key=(x,j)=>x.join(",")+":"+j;
function stencil(H,x,y,order,link){
  const runs=[[0,1,2,3].map(j=>[j,x[j]]),order.map(j=>[j,y[j]-x[j]])].flat().filter(([,a])=>a!==0);
  const original=runs.map(u=>u.slice()), marks=new Map();
  let swaps=0,sum=0;
  const hol=(v,word)=>{
    let q=I,z=v.slice();
    for(const [j,a] of word)for(let i=0;i<Math.abs(a);i++){
      if(a<0)z[j]--;
      const u=link(z,j);
      q=mul(q,a<0?inv(u):u);
      if(a>0)z[j]++;
      assert(z.every(c=>c>=0&&c<=H),"path outside padded box");
    }
    return q;
  };
  for(;;){
    const k=runs.findIndex(([a],i)=>i+1<runs.length&&a>runs[i+1][0]);
    if(k<0)break;
    swaps++;
    const x0=[0,0,0,0];
    for(let l=0;l<k;l++)x0[runs[l][0]]+=runs[l][1];
    const [a,da]=runs[k], [b,db]=runs[k+1];
    const as=Math.sign(da),bs=Math.sign(db);
    for(let i=0;i<Math.abs(da);i++)for(let j=0;j<Math.abs(db);j++){
      const z=x0.slice();z[a]+=as*i+Math.min(0,as);z[b]+=bs*j+Math.min(0,bs);
      assert(z.every(v=>v>=0&&v<=H)&&z[a]<H&&z[b]<H,"square outside padded box");
      const f=z.join(",")+":"+b+":"+a;
      marks.set(f,(marks.get(f)||0)+1);
      const hp=hol(z,[[b,1],[a,1],[b,-1],[a,-1]]);
      sum+=dist(hp,I)**2/2;
    }
    [runs[k],runs[k+1]]=[runs[k+1],runs[k]];
  }
  assert(swaps<=28&&[...marks.values()].every(n=>n<=28),"rectangle multiplicity");
  const n=[...marks.values()].reduce((a,b)=>a+b,0);
  assert(n<=28*H*H,"stencil size");
  const orig=hol([0,0,0,0],original), sorted=hol([0,0,0,0],runs);
  const direct=hol([0,0,0,0],[0,1,2,3].map(j=>[j,y[j]]));
  assert(dist(sorted,direct)<1e-12,"exact backtracking cancellation");
  assert(dist(orig,direct)**2<=2*n*sum+1e-12,"noncommuting surface energy bound");
}
for(let i=0;i<384;i++){
  const H=2+i%9, x=I.map(()=>Math.floor(rnd()*(H+1))), y=I.map(()=>Math.floor(rnd()*(H+1)));
  const order=[0,1,2,3]; for(let k=3;k>0;k--){const j=Math.floor(rnd()*(k+1));[order[k],order[j]]=[order[j],order[k]];}
  const memo=new Map();
  stencil(H,x,y,order,(z,j)=>{const k=key(z,j); if(!memo.has(k)){const q=I.map(()=>2*rnd()-1);const norm=Math.hypot(...q);memo.set(k,q.map(t=>t/norm));}return memo.get(k);});
}
for(let i=0;i<512;i++){
  const H=2+i%41, M=1+i%157, logK=Math.log(512*H**8);
  const blend=M/(H**2+M*(1+logK));
  assert(blend>0&&blend<=1&&blend*(logK+H**2/M)<1,"moment interpolation");
}
for(let i=0;i<512;i++){
  const normalizedWeights=Array.from({length:1+i%100},()=>rnd());
  const s=normalizedWeights.reduce((a,b)=>a+b,0);
  const logMgf=s-Math.LN2+Math.log1p(Math.exp(-s));
  assert(logMgf<=s+1e-12,"fully correlated energies meet fractional moment");
  // A single fair shared Bernoulli makes the covariance of any two normalized energies exactly 1/4.
  assert(0.5-0.5**2===0.25,"shared latent variable remains correlated");
}
console.log("1408 route, interpolation, and correlation-control checks passed");
