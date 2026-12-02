import assert from 'node:assert/strict';

// Exact finite-field certificate for the native positive d-bond TC vector derivative.
// All integer arithmetic before modular reduction fits within JS safe integers.
const P=1000003;
for(let n=2;n*n<=P;n++)assert.ok(P%n!==0);
const field={
  add:(a,b)=>(a+b)%P, sub:(a,b)=>(a-b+P)%P, mul:(a,b)=>(a*b)%P,
  n:a=>(a%P+P)%P,
  div:(a,b)=>{if(!b)throw Error("non-invertible denominator");let x=b,y=P-2,v=1;
    while(y){if(y%2)v=v*x%P;x=x*x%P;y=Math.floor(y/2);}return a*v%P;}
};
const reals={add:(a,b)=>a+b,sub:(a,b)=>a-b,mul:(a,b)=>a*b,n:a=>a,div:(a,b)=>a/b};
function calc(L,J,H,A) {
  const {add,sub,mul,n,div}=A, N=2*H+1, Ninv=div(1,N);
  const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  const vals=range(-H,H), f=x=>div(n(x*x),2);
  const mean=(xs,func)=>mul(xs.reduce((s,x)=>add(s,func(x)),0),Ninv);
  const fb=mean(vals,f);
  let rolls=new Map([[0,1]]);
  for(let k=0;k<J;k++){const more=new Map();
    for(const [z,v] of rolls)for(const q of range(-(L-1)/2,(L-1)/2))
      more.set(z+q,add(more.get(z+q)||0,mul(v,div(1,L))));
    rolls=more;
  }
  const W=[...rolls], S=Math.max(...rolls.keys()), 
    wmean=fn=>W.reduce((z,[x,w])=>add(z,mul(w,fn(x))),0),
    W2=wmean(x=>rolls.get(x)), m=mul(n(L),wmean(f));
  const sgn=(x,y,e)=> x<=e && e<y?1:y<=e && e<x?-1:0;
  const choose=[1,3,3,1];
  let total=0;
  for(const e of range(-S,S+L-1))for(const g of range(-S,S)){
    // Basis descriptors [mask of transverse predecessors, coefficient]. Bits:
    // 1 = distinguished c; 2,4 = spare coordinates. For each spare before d,
    // the factor is 1/N; for each spare after d, it is delta_(e_i,roll_i).
    const raw=[];
    for(const p of [0,L]){
      const centers=range(p-H,p+H);
      const jC=(x)=>mean(centers,y=>n(sgn(x,y,e)));
      const CY=mean(centers,y=>mul(n(y),jC(y)));
      const C0=mean(centers,jC);
      const data=new Map();
      for(const [zd] of W)for(const [zc] of W){
        const x=p+zd, fx=f(zc), fg=f(g), u=mul(div(n(x-p),2),add(fx,fb));
        const j0=jC(x), j1=mean(centers,y=>mul(n(y),n(sgn(x,y,e))));
        const AA=mul(fg,sub(mul(n(2*e-x),j0),j1));
        const BFac=div(sub(j1,mul(n(p),j0)),2);
        const CFac=div(sub(mul(n(x),C0),CY),2);
        const karr=[],larr=[];
        for(let mask=0;mask<8;mask++){
          const size=(mask&1)+((mask>>1)&1)+((mask>>2)&1);
          const q=div(1,4*choose[size]), before=!!(mask&1);
          const gate=before?Ninv:zc===g?1:0;
          const k=sub(0,mul(gate,j0));
          const B=mul(gate,mul(BFac,add(before?fg:fb,fb)));
          const C=mul(power(Ninv,3,mul),mul(CFac,add(fx,before?fb:fg)));
          const cc=add(sub(sub(0,mul(gate,AA)),B),C);
          // C already includes all spare factors, unlike the other terms.
          karr.push(mul(q,k));
          larr[mask]=mul(q,add(sub(cc,C),mul(k,u)));
          if(mask===0)larr[8]=0;
          larr[8]=add(larr[8],mul(q,C));
        }
        data.set(zd+","+zc,{karr,larr,u});
      }
      raw.push(data);
    }
    // B's two spare transverse axes both impose equality of slot and roll;
    // their independent marginal collision weight is W2. Sum slot coordinates
    // after multiplying by B, so only its support needs to be iterated.
    const spare=(mask,shared)=>{
      if(mask===8)return 1;
      let z=1;
      for(const bit of [2,4])z=mul(z,mask&bit?Ninv:shared?1:W2);
      return z;
    };
    let bk=0,bl=0;
    const K=Array(9).fill(0),M=Array(9).fill(0);
    for(const [zd,wd] of W)for(const [zc,wc] of W){
      const w=mul(wd,wc), X=raw[0].get(zd+","+zc),Y=raw[1].get(zd+","+zc);
      const on=+(zc===g&&zd<=e&&e<zd+L);
      const vl=on?mul(2,add(X.u,mul(n(e-zd),f(zc)))):0;
      if(on){bk=add(bk,w);bl=add(bl,mul(w,vl));}
      for(let mask=0;mask<=8;mask++){
        const kk=mask===8?0:add(X.karr[mask],Y.karr[mask]);
        const ll=add(add(X.larr[mask],Y.larr[mask]),mask===8?0:mul(mul(2,m),Y.karr[mask]));
        K[mask]=add(K[mask],mul(w,kk));
        M[mask]=add(M[mask],mul(w,ll));
        if(on)total=add(total,mul(mul(w,spare(mask,true)),sub(mul(kk,vl),ll)));
      }
    }
    for(let mask=0;mask<=8;mask++)
      total=sub(total,mul(spare(mask,false),sub(mul(K[mask],bl),mul(M[mask],bk))));
  }
  return mul(2,total);
}
function power(x,k,mul){let a=1;while(k--)a=mul(a,x);return a;}

// Independent direct enumeration for a reduced unpadded tiny patch only.
// Enumerate all four coordinates and all 24 axis orders, preserving each
// positive d-slot on each path. This fixture does not substitute for H=21.
function directTiny(H){
  const L=3,Pts=[];
  for(let i=-H;i<=H;i++)for(let j=-H;j<=H;j++)
    for(let k=-H;k<=H;k++)for(let l=-H;l<=H;l++) Pts.push([i,j,k,l]);
  const orders=(xs)=>xs.length?xs.flatMap(i=>orders(xs.filter(j=>i!==j)).map(r=>[i,...r])):[[]];
  const perms=orders([0,1,2,3]), N=Pts.length;
  const f=x=>x*x/2, sites=[0,L], entry=[];
  const edges=[];
  for(let i=-1;i<4;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++)
    for(let l=-1;l<=1;l++)edges.push([i,j,k,l]);
  const ei=new Map(edges.map((x,i)=>[x.toString(),i])), E=edges.length;
  const zero=()=>new Float64Array(E);
  for(const base of sites){
    const X=Pts.map(x=>[x[0]+base,...x.slice(1)]);
    const u=X.map(x=>-X.reduce((s,y)=>s+(y[0]-x[0])*(f(x[1])+f(y[1]))/2,0)/N);
    const J=X.map(zero), C=X.map(zero);
    for(let i=0;i<N;i++)for(let j=0;j<N;j++)for(const order of perms){
      const x=X[i],y=X[j],z=x.slice();
      for(const mu of order){
        if(mu!==0){z[mu]=y[mu];continue;}
        const sign=Math.sign(y[0]-x[0]), F=f(z[1]);
        while(z[0]!==y[0]){
          const e=z[0]-(sign<0?1:0);
          const k=ei.get([e,...z.slice(1)].toString());
          if(k!==undefined){J[i][k]-=sign/(N*24);
          C[i][k]-=sign*(F*(2*e-x[0]-y[0])+u[j])/(N*24);}
          z[0]+=sign;
        }
      }
    }
    const A=X.map(zero);
    for(let i=0;i<N;i++)for(let j=0;j<N;j++){
      const x=X[i],y=X[j], S=(y[0]-x[0])*(f(x[1])+f(y[1]))/2;
      for(let e=0;e<E;e++)A[i][e]+=J[j][e]*S/N;
    }
    const cm=zero();
    for(let i=0;i<N;i++)for(let e=0;e<E;e++)cm[e]+=(A[i][e]+C[i][e])/N;
    const La=X.map(zero);
    for(let i=0;i<N;i++)for(let e=0;e<E;e++)La[i][e]=C[i][e]+A[i][e]-cm[e]+J[i][e]*u[i];
    entry.push({u,J,La});
  }
  const roll=Pts.map((z,i)=>z.every(q=>Math.abs(q)<=1)?i:-1).filter(i=>i>=0), R=roll.length;
  const m=L*roll.reduce((x,i)=>x+f(Pts[i][1]),0)/R;
  let result=0;
  for(let e=0;e<E;e++){
    let kB=0,lB=0,ks=0,ls=0,joint=0;
    const q=edges[e];
    for(const i of roll){
      const z=Pts[i];
      const x=entry[0],y=entry[1];
      const b=+(q.slice(1).every((a,k)=>a===z[k+1])&&z[0]<=q[0]&&q[0]<z[0]+L);
      const b1=b*2*(x.u[i]+(q[0]-z[0])*f(z[1]));
      const k=x.J[i][e]+y.J[i][e], l=x.La[i][e]+y.La[i][e]+2*m*y.J[i][e];
      kB+=b/R;lB+=b1/R;ks+=k/R;ls+=l/R;joint+=(k*b1-l*b)/R;
    }
    result+=2*(joint-ks*lB+ls*kB);
  }
  return result;
}
const brute=directTiny(2), reduced=calc(3,1,2,reals);
assert.ok(Math.abs(brute-reduced)<1e-10);
const nativeExact=calc(3,4,21,field), nativeApprox=calc(3,4,21,reals);
assert.equal(nativeExact,376969);
assert.ok(Math.abs(nativeApprox-1230.4358835254804)<1e-8);
console.log({brute,reduced,nativeExact,nativeApprox});
