// Exact finite controls, not a four-dimensional Wilson or continuum simulation.
function run() {
  const cnt={conditionalOrthogonal:0, stoppedSigned:0, attainedAlgebra:0, quaternionPaths:0, quaternionProjections:0, gaussian:0};
  const abs=x=>x<0n?-x:x;
  function gcd(a,b){while(b){[a,b]=[b,a%b]}return abs(a)}
  const f=(n,d=1n)=>{if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]};
  const plus=([a,b],[c,d])=>f(a*d+b*c,b*d);
  const neg=([a,b])=>[-a,b];
  const sub=(a,b)=>plus(a,neg(b));
  const mul=([a,b],[c,d])=>f(a*c,b*d);
  const div=([a,b],[c,d])=>f(a*d,b*c);
  const sq=a=>mul(a,a);
  const add=a=>a.reduce(plus,f(0n));
  const eq=(a,b,what)=>{if(a[0]!==b[0]||a[1]!==b[1])throw Error(what+": "+a+" != "+b)};
  const ix=n=>Array.from({length:n},(_,i)=>i);
  const as=x=>f(BigInt(x));
  for(let seed=0;seed<31;seed++){
    const p=(b,c,y,w)=>
       BigInt(2+((seed+2)*(b+1)+4*c+9*y+5*b*y)%19)
       *BigInt(1+(seed+3*c+4*w)%11)
       *BigInt(1+(2*seed+5*b)%13);
    const source=(c,w)=>as((c?2:-3)+(w? -3:2)*(1+seed%7));
    for(const b of ix(3)){
      const bp=(b+1)%3, cs=ix(2), ys=ix(3), ws=ix(2);
      const marginal=(v,c,w)=>ys.reduce((n,y)=>n+p(v,c,y,w),0n);
      const total=v=>cs.flatMap(c=>ws.map(w=>marginal(v,c,w))).reduce((a,b)=>a+b,0n);
      const mass=total(b);
      const mean=v=>add(cs.flatMap(c=>ws.map(w=>mul(source(c,w),f(marginal(v,c,w),total(v))))));
      const lambda=(c,w)=>f(marginal(bp,c,w),marginal(b,c,w));
      const rp=(c,y,w)=>f(p(bp,c,(y+w+seed+1)%3,w),p(b,c,y,w));
      const m=f(total(bp),mass), h=mean(b), ht=mean(bp);
      const hc=c=>div(add(ws.map(w=>mul(source(c,w),f(marginal(b,c,w))))),f(ws.reduce((n,w)=>n+marginal(b,c,w),0n)));
      const E=fn=>add(cs.flatMap(c=>ws.flatMap(w=>ys.map(y=>mul(fn(c,y,w),f(p(b,c,y,w),mass))))));
      for(const c of cs) {
        eq(lambda(c,0),lambda(c,1),"Markov likelihood");
        for(const w of ws){
          eq(add(ys.map(y=>mul(rp(c,y,w),f(p(b,c,y,w),marginal(b,c,w))))),lambda(c,w),"fiber law");
        }
      }
      eq(E((c,y,w)=>sq(sub(rp(c,y,w),m))),plus(E((c,y,w)=>sq(sub(lambda(c,w),m))),E((c,y,w)=>sq(sub(rp(c,y,w),lambda(c,w))))),"orthogonal relative cost");
      cnt.conditionalOrthogonal++;
      eq(mul(m,sub(ht,h)),E((c,y,w)=>mul(sub(hc(c),h),sub(lambda(c,w),m))),"stopped signed source");
      eq(ht,div(E((c,y,w)=>mul(source(c,w),lambda(c,w))),m),"effective response");
      cnt.stoppedSigned+=2;
      const opt=E((c,y,w)=>sq(sub(lambda(c,w),m)));
      eq(opt,sub(E((c,y,w)=>sq(lambda(c,w))),sq(m)),"attained optimal conditional variance");
      cnt.attainedAlgebra++;
    }
  }

  // Q8 is a finite check on product rotation, central action and conditional projection;
  // it is not the compact-group Fisher estimate and uses no continuity.
  const g=[1,-1,2,-2,3,-3,4,-4];
  const table=[[1,2,3,4],[2,-1,4,-3],[3,-4,-1,2],[4,3,-2,-1]];
  const qmul=(a,b)=>Math.sign(a)*Math.sign(b)*table[Math.abs(a)-1][Math.abs(b)-1];
  const inv=a=>Math.abs(a)===1?a:-a;
  const power=(a,n)=>{let q=1;while(n-->0)q=qmul(q,a);return q};
  const qwt=(u,weights)=>weights[g.indexOf(u)];
  const zeros=()=>new Map(g.map(x=>[x,0n]));
  for(const weights of [[17n,2n,3n,3n,5n,5n,7n,7n],[101n,23n,11n,11n,13n,13n,17n,17n]]){
    let rec=zeros();rec.set(1,1n);
    for(let m=1;m<=5;m++){
      const rr=zeros();
      for(const x of g)for(const y of g){const z=qmul(x,y);rr.set(z,rr.get(z)+rec.get(x)*qwt(y,weights))}
      rec=rr;
      for(const step of [2,3,4]){
        const rotated=power(step,m), un=zeros(), mr=zeros();
        function walk(j,x,xr,p,pp) {
          if(j===m) {
            if(xr!==qmul(rotated,x))throw Error("noncommuting lift ordering");
            un.set(x,un.get(x)+p);mr.set(x,mr.get(x)+pp);cnt.quaternionPaths++;return;
          }
          for(const z of g){
            const zp=qmul(qmul(power(step,m-j),z),inv(power(step,m-j-1)));
            if(qwt(zp,weights)!==qwt(qmul(z,step),weights))throw Error("central trace step");
            walk(j+1,qmul(x,z),qmul(xr,zp),p*qwt(z,weights),pp*qwt(zp,weights));
          }
        }
        walk(0,1,1,1n,1n);
        for(const x of g){
          if(un.get(x)!==rec.get(x)||mr.get(x)!==rec.get(qmul(rotated,x)))throw Error("endpoint projection");
          cnt.quaternionProjections++;
        }
      }
    }
  }

  // Treat exp(ω) as a rational number, including the separate ω=0 limit.
  for(let k=1;k<=11;k++)for(let m=1;m<=29;m++){
    const r=BigInt(k+1), co=f(r*r+1n,2n*r), si=f(r*r-1n,2n*r);
    const sh=l=>{const q=r**BigInt(l);return f(q*q-1n,2n*q)};
    const ch=l=>{const q=r**BigInt(l);return f(q*q+1n,2n*q)};
    const u=ix(m+1).map(j=>div(sh(m-j),sh(m)));
    const E=q=>add(ix(m).map(j=>plus(sq(sub(q[j+1],q[j])),mul(sub(co,f(1n)),plus(sq(q[j]),sq(q[j+1]))))));
    eq(E(u),sub(co,u[1]),"minimal boundary action");
    eq(E(u),mul(si,div(ch(m),sh(m))),"hyperbolic action");
    cnt.gaussian+=2;
    for(let j=1;j<m;j++){
      eq(sub(plus(u[j-1],u[j+1]),mul(mul(f(2n),co),u[j])),f(0n),"stationary profile");
      const v=u.slice(), d=f(2n,7n);v[j]=plus(v[j],d);
      eq(sub(E(v),E(u)),mul(mul(f(2n),co),sq(d)),"strict diagonal second variation");
      cnt.gaussian+=2;
    }
  }
  for(let m=1;m<=29;m++){
    const u=ix(m+1).map(j=>f(BigInt(m-j),BigInt(m)));
    const E=q=>add(ix(m).map(j=>sq(sub(q[j+1],q[j]))));
    eq(E(u),f(1n,BigInt(m)),"zero-momentum price");
    cnt.gaussian++;
    for(let j=1;j<m;j++){
      const v=u.slice(),d=f(2n,7n);v[j]=plus(v[j],d);
      eq(sub(E(v),E(u)),mul(f(2n),sq(d)),"zero-momentum diagonal variation");
      cnt.gaussian++;
    }
  }
  return cnt;
}
console.log(JSON.stringify(run()));
