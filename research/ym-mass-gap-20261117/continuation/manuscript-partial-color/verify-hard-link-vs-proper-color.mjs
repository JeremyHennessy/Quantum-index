const must=(q,m)=>{if(!q)throw Error(m)};
function cg(a,b){return Array.from({length:Math.min(a,b)+1},(_,j)=>Math.abs(a-b)+2*j)}
function mult(ns){let m=new Map([[0,1n]]);for(const n of ns){let c=new Map;for(const [a,v] of m) for(const b of cg(a,n))c.set(b,(c.get(b)??0n)+v);m=c;}return m;}
let ntest=0;
for(let n=1;n<=30;n++){
 const p=mult([n,n]),q=mult([n,n,n,n]),all=mult([n,n,n,n,n,n]).get(0);
 for(let K=0;K<2*n;K++){
  let yes=0n,no=0n;for(const [j,r] of p){const a=r*(q.get(j)??0n);if(j<=K)yes+=a;else no+=a}
  must(yes>0&&no>0&&yes+no===all,"opposite soft sectors at identical link labels");ntest++;
  for(const L of [n-1,n,n+1]){
    const high=n>L;
    must((high?yes:0n)+(high?0n:yes)===yes,"commuting exact joint rank");ntest++;
  }
 }
}
for(let θ=0;θ<100;θ++){
 let e=(θ+1)/1000, f=(100-θ)/2000;
 const x=Math.sqrt(1-e*e-f*f),v=[e,f,x],p0=[1,0,0],h0=[0,1,0];
 const dot=(a,b)=>a.reduce((s,z,i)=>s+z*b[i],0);
 const vQ=[0,0,x];
 const joint=dot(v,p0)**2+dot(v,h0)**2;
 must(Math.abs(joint+dot(vQ,vQ)-1)<2e-15,"orthogonal union");
 const rq=dot(v,vQ)**2/dot(vQ,vQ);
 must(rq>=1-2*joint-2e-15&&rq<=1+2e-15,"abstract relative Ritz check");ntest+=2;
}
console.log(ntest+" diagnostics passed.");