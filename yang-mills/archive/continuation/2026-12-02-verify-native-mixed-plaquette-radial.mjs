import assert from 'node:assert/strict';

const Prime=1000003;
for(let d=2;d*d<=Prime;d++)assert.ok(Prime%d!==0);
const field=(()=>{
  const P=Prime, inv=new Map();
  function div(a,b){
    b=(b%P+P)%P;
    if(!b)throw Error("zero denominator");
    if(!inv.has(b)){let x=b,y=P-2,v=1;while(y){if(y%2)v=v*x%P;x=x*x%P;y=Math.floor(y/2);}inv.set(b,v);}
    return a*inv.get(b)%P;
  }
  return {add:(a,b)=>(a+b)%P,sub:(a,b)=>(a-b+P)%P,mul:(a,b)=>(a*b)%P,n:a=>(a%P+P)%P,div};
})();
const reals={add:(a,b)=>a+b,sub:(a,b)=>a-b,mul:(a,b)=>a*b,n:x=>x,div:(a,b)=>a/b};
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
function result(L,J,H,A){
  const {add,sub,mul,n,div}=A, N=2*H+1, NI=div(1,N);
  const mean=(xs,fn)=>mul(xs.reduce((acc,x)=>add(acc,fn(x)),0),NI);
  const f=x=>div(mul(n(2*x-L),n(2*x-L)),8);
  let rolls=new Map([[0,1]]);
  for(let k=0;k<J;k++){
    const next=new Map();
    for(const [z,v] of rolls)for(const q of range(-(L-1)/2,(L-1)/2))
      next.set(z+q,add(next.get(z+q)||0,div(v,L)));
    rolls=next;
  }
  const W=[...rolls], S=Math.max(...rolls.keys());
  const wavg=fn=>W.reduce((acc,[z,w])=>add(acc,mul(w,fn(z))),0);
  const W2=wavg(z=>rolls.get(z));
  const pp=[[0,0],[L,0],[L,L],[0,L]];
  const fb=pp.map(p=>mean(range(p[1]-H,p[1]+H),f));
  const us=(i,z)=>div(mul(n(z[0]),add(f(pp[i][1]+z[1]),fb[i])),2);
  const zz=W.flatMap(([x,wx])=>W.map(([y,wy])=>({z:[x,y],w:mul(wx,wy)})));
  let prefix=0;
  const bonds=[[0,1,0,1],[1,2,1,1],[3,2,0,-1],[0,3,1,-1]].map(([i,j,ax,sgn])=>{
    const RR=zz.map(({z})=>add(sub(us(i,z),us(j,z)),ax===0?mul(n(L),f(pp[i][1]+z[1])):0));
    const M=zz.reduce((acc,{w},k)=>add(acc,mul(w,RR[k])),0);
    const result={i,j,ax,sgn,M,q:RR.map(x=>sub(x,M)),eta:sgn>0?prefix:sub(prefix,M)};
    prefix=sgn>0?add(prefix,M):sub(prefix,M);
    return result;
  });
  const signs=(x,y,e)=>x<=e&&e<y?1:y<=e&&e<x?-1:0;
  const choose=[1,3,3,1];
  const qmask=range(0,7).map(m=>div(1,4*choose[(m&1)+((m>>1)&1)+((m>>2)&1)]));
  const spare=range(0,7).map(m=>mul(m&2?NI:W2,m&4?NI:W2));
  const I3=mul(NI,mul(NI,NI));
  let total=0, slots=0;
  for(const mu of [0,1]) for(const e0 of range(-S,L+S))for(const e1 of range(-S,L+S)){
    const e=[e0,e1];
    let B0=0,B1=0;
    for(const b of bonds)if(b.ax===mu)for(const [k,{z,w}] of zz.entries()){
      const start=pp[b.i].map((v,a)=>v+z[a]);
      if(start[1-mu]!==e[1-mu]||!(start[mu]<=e[mu]&&e[mu]<start[mu]+L))continue;
      const pref=mu===0?mul(n(e0-start[0]),f(start[1])):0;
      const dw=mul(n(b.sgn),w);
      B0=add(B0,dw);
      B1=add(B1,mul(dw,sub(mul(2,add(add(us(b.i,z),pref),b.eta)),b.q[k])));
    }
    if(B0===0&&B1===0)continue;
    slots++;
    const frame=pp.map((p,i)=>{
      const line=range(p[mu]-H,p[mu]+H);
      const jC=x=>mean(line,y=>n(signs(x,y,e[mu])));
      const F=y=>mu===0?n(y):f(y);
      const C0=mean(line,jC), C1=mean(line,y=>mul(jC(y),F(y)));
      return zz.map(({z})=>{
        const x=p.map((v,a)=>v+z[a]), fx=f(x[1]), fe=f(e1);
        const j0=jC(x[mu]), j1=mean(line,y=>mul(n(signs(x[mu],y,e[mu])),F(y)));
        const k=[],l=[],u=us(i,z);
        for(let mask=0;mask<8;mask++){
          const before=!!(mask&1), nu=1-mu, gate=before?NI:x[nu]===e[nu]?1:0;
          const km=sub(0,mul(gate,j0));
          let AT,BT,CT;
          if(mu===0){
            AT=mul(gate,mul(fe,sub(mul(n(2*e0-x[0]),j0),j1)));
            BT=div(mul(mul(gate,sub(j1,mul(n(p[0]),j0))),add(before?fe:fb[i],fb[i])),2);
            CT=div(mul(I3,mul(sub(mul(n(x[0]),C0),C1),add(fx,before?fb[i]:fe))),2);
          }else{
            AT=mul(gate,before?mul(mul(n(e0-x[0]),fx),j0):sub(0,mul(n(p[0]-x[0]),j1)));
            BT=before?div(mul(mul(gate,n(e0-p[0])),add(j1,mul(fb[i],j0))),2):0;
            CT=div(mul(I3,mul(n(x[0]-(before?p[0]:e0)),add(mul(fx,C0),C1))),2);
          }
          k[mask]=mul(qmask[mask],km);
          l[mask]=mul(qmask[mask],add(sub(sub(0,AT),BT),mul(km,u)));
          l[8]=add(l[8]||0,mul(qmask[mask],CT));
        }
        return {k,l};
      });
    });
    let A1=0,A2=0,Az=0;
    for(const b of bonds){
      // subtract roll means by centering q and q² over independent copies.
      const q2=zz.reduce((s,{w},k)=>add(s,mul(w,mul(b.q[k],b.q[k]))),0);
      for(const [k,{w}] of zz.entries()){
        const x=frame[b.i][k], y=frame[b.j][k], q=b.q[k], sw=mul(n(b.sgn),w);
        for(let mask=0;mask<=8;mask++){
          const S=mask===8?1:spare[mask], X=x.k[mask]??0, Y=y.k[mask]??0;
          const L_=add(x.l[mask],y.l[mask]);
          const d=mul(sw,S);
          const a1=sub(0,mul(q,add(X,Y)));
          const az=div(mul(sub(q2,mul(q,q)),sub(X,Y)),2);
          const a2=add(az,sub(mul(q,add(L_,mul(mul(2,b.M),Y))),mul(mul(2,b.eta),a1)));
          A1=add(A1,mul(d,a1));A2=add(A2,mul(d,a2));Az=add(Az,mul(d,az));
        }
      }
    }
    // Color trace: two transverse unit colors, one Cartan color.
    total=sub(total,add(mul(add(mul(2,A2),Az),B0),mul(2,mul(A1,B1))));
  }
  return {total,slots,prefix};
}
for(const [L,J,H,expected] of [[3,1,2,980810],[3,4,21,319599]]){
  const r=result(L,J,H,reals), m=result(L,J,H,field);
  assert.ok(Math.abs(r.prefix)<1e-10);assert.equal(m.prefix,0);assert.equal(m.total,expected);
  console.log({L,J,H,r,m});
}

// Independent exact-quaternion evaluation of the radial algebra, with coherent
// Cartan bond means that cancel around a loop. Synthetic offsets validate the
// derivative algebra only, not the native path computation above.
const qm=([s,x,y,z],[a,b,c,d])=>[
 s*a-x*b-y*c-z*d, s*b+x*a+y*d-z*c,
 s*c+y*a+z*b-x*d, s*d+z*a+x*c-y*b];
const conj=([s,x,y,z])=>[s,-x,-y,-z];
const mult=(v,k)=>v.map(x=>x*k);
const plus=(v,u)=>v.map((x,i)=>x+u[i]);
const dot=(v,u)=>v.reduce((s,x,i)=>s+x*u[i],0);
const Jac=([s,x,y,z])=>[0,-y,x,0];
const exp=t=>[Math.cos(t),0,0,Math.sin(t)];
const adj=(t,u)=>qm(qm(exp(t),u),exp(-t));
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length;
const avg=a=>mult(a.reduce(plus,[0,0,0,0]),1/a.length);
let algebra=0;
for(let seed=1;seed<25;seed++){
  const signs=[1,1,-1,-1], Z=[0,1,2,3];
  const B=signs.map((s,i)=>{
    const R=Z.map(z=>Math.sin((seed+1)*(z+1))*0.7+0.3*(i%2));
    const a=Z.map(z=>Math.cos((z+1)*(i+3)*seed));
    const b=Z.map(z=>Math.sin((z+2)*(i+2)*seed));
    const c=Z.map(z=>Math.cos((z+2)*(i+5)*seed));
    const d=Z.map(z=>Math.sin((z+3)*(i+2)*seed));
    return {R, x:a.map(x=>x-mean(a)),y:b.map(x=>x-mean(b)),
      lx:c.map(x=>x-mean(c)),ly:d.map(x=>x-mean(d)),
      U:Z.map(z=>Math.cos((i+2)*(z+1))*0.5),j:Z.map(z=>+(Math.sin(i+z*seed)>0))};
  });
  function actual(t){
    let cost=0;
    for(const xi of [[0,1,0,0],[0,0,1,0],[0,0,0,1]]){
      let Q=[1,0,0,0], A=[0,0,0,0], C=[0,0,0,0];
      for(const [i,b] of B.entries()){
        const X=b.R.map(a=>exp(t*a)), mu=avg(X), ell=Math.sqrt(dot(mu,mu)), m=mult(mu,1/ell);
        const mt=avg(Z.map(z=>{
          const a=plus(mult(xi,b.x[z]),mult(Jac(xi),t*b.lx[z]));
          const c=plus(mult(xi,b.y[z]),mult(Jac(xi),t*b.ly[z]));
          return plus(qm(a,X[z]),mult(qm(X[z],c),-1));
        }));
        const mc=avg(Z.map(z=>mult(qm(adj(t*b.U[z],xi),X[z]),b.j[z])));
        let a=mult(qm(mt,conj(m)),1/ell), c=mult(qm(mc,conj(m)),1/ell);
        a[0]=0;c[0]=0;
        const q=signs[i]>0?m:conj(m);
        if(signs[i]<0){a=mult(qm(qm(q,a),m),-1);c=mult(qm(qm(q,c),m),-1);}
        A=plus(A,qm(qm(Q,a),conj(Q))); C=plus(C,qm(qm(Q,c),conj(Q)));
        Q=qm(Q,q);
      }
      assert.ok(Math.abs(Q[0]-1)<1e-12&&Q.slice(1).every(x=>Math.abs(x)<1e-12));
      cost-=dot(A,C);
    }
    return cost;
  }
  let prefix=0,A1=0,A2=0,Az=0,B0=0,B1=0;
  for(const [i,b] of B.entries()){
    const s=signs[i], M=mean(b.R), eta=s>0?prefix:prefix-M;prefix+=s*M;
    const q=b.R.map(a=>a-M);
    const a1=-mean(Z.map(z=>q[z]*(b.x[z]+b.y[z])));
    const az=-mean(Z.map(z=>q[z]**2*(b.x[z]-b.y[z])))/2;
    const a2=az+mean(Z.map(z=>q[z]*(b.lx[z]+b.ly[z]+2*M*b.y[z])))-2*eta*a1;
    A1+=s*a1;A2+=s*a2;Az+=s*az;B0+=s*mean(b.j);
    B1+=s*mean(Z.map(z=>b.j[z]*(2*(b.U[z]+eta)-q[z])));
  }
  const predicted=-((2*A2+Az)*B0+2*A1*B1);
  const h=0.003, ad=(actual(h)+actual(-h))/(2*h*h), ad2=(actual(h/2)+actual(-h/2))/(h*h/2);
  assert.ok(Math.abs((4*ad2-ad)/3-predicted)<1e-8);
  algebra++;
}
console.log({quaternionRadialChecks:algebra});
