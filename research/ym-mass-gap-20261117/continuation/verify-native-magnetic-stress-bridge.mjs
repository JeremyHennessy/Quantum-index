// Exact finite algebra, physical-clock geometry and numerical kernel diagnostics; not Wilson sampling.
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
 const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
 const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,Q(-b[0],b[1])),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),pow=(a,n)=>Q(a[0]**BigInt(n),a[1]**BigInt(n)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1];
 const sum=xs=>xs.reduce(add,Q(0)),scale=(x,v)=>v.map(y=>mul(x,y)),vadd=(v,w)=>v.map((x,i)=>add(x,w[i])),veq=(v,w)=>v.every((x,i)=>eq(x,w[i]));
 let exact=0,numeric=0;const ck=x=>{if(!x)throw Error("exact "+exact);exact++};const nc=x=>{if(!x)throw Error("numeric "+numeric);numeric++};
 const axes=[0,1,2,3],edges=axes.flatMap(i=>axes.filter(j=>j>i).map(j=>[i,j]));
 function perms(a){return a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[v,...p])):[[]]}
 for(const p of edges)for(const q of edges){
   let s=0;for(let k=0;k<16;k++){const sign=i=>k&(1<<i)?-1:1;s+=sign(p[0])*sign(p[1])*sign(q[0])*sign(q[1])}
   ck(s===(p===q?16:0));
 }
 const E=[Q(0),...edges.map(()=>Q(1))],unit=[Q(1),...edges.map(()=>Q(0))],D=axes.map(a=>[Q(0),...edges.map(p=>Q(p.includes(a)?1:-1))]),B=scale(Q(1,2),vadd(E,scale(Q(-1),D[0])));
 for(const p of perms(axes))for(const a of axes){
   const result=[Q(0),...edges.map(([i,j])=>Q([i,j].includes(p[a])?1:-1))];
   const moved=[Q(0),...edges.map(([i,j])=>D[a][1+edges.findIndex(([x,y])=>[p[x],p[y]].includes(i)&&[p[x],p[y]].includes(j))])];
   ck(veq(moved,result));
 }
 for(const a of axes)for(const b of axes)ck(eq(sum(D[a].map((x,i)=>mul(x,D[b][i]))),Q(a===b?6:-2)));
 ck(veq(D.reduce(vadd,unit.map(()=>Q(0))),unit.map(()=>Q(0))));
 for(const u of [Q(-3,7),Q(0),Q(5,3)])for(const ce of [Q(-2),Q(1,9),Q(5,2)])for(const cd of [Q(-5,3),Q(2,7),Q(4)])for(const t0 of [Q(-2),Q(1,3)])for(const t1 of [Q(-3),Q(2,5)])for(const mix of [Q(-1,7),Q(0),Q(3,5)]){
   const v=axes.map(a=>vadd(vadd(scale(u,unit),scale(ce,E)),scale(cd,D[a]))),tr=v.reduce(vadd,unit.map(()=>Q(0)));
   const cT=add(div(Q(1),mul(Q(8),ce)),div(Q(1),mul(Q(8),cd))),c0=div(Q(-1),mul(Q(2),cd)),c1=div(Q(-1),mul(Q(2),ce));
   ck(veq(vadd(vadd(scale(cT,tr),scale(c0,v[0])),scale(mul(c1,u),unit)),B));
   const I=x=>{const mean=div(sum(x.slice(1)),Q(6));return [add(x[0],mul(mix,mean)),...x.slice(1).map(z=>add(mul(t0,mean),mul(t1,sub(z,mean))))]};
   ck(veq(I(B),vadd(vadd(scale(cT,I(tr)),scale(c0,I(v[0]))),scale(mul(c1,u),I(unit)))));
 }
 for(let h=20;h<=400;h++){
   const g=Math.floor(h/4)-1,d=h-2*g-2,l=h-d,start=g+1,end=h-start;
   ck(g>=1&&d>=h/2&&start+end===h&&end-start===d);ck(l===2*g+2&&l+d===h);
   for(let t=Math.ceil(2*h/5);t<=Math.floor(3*h/5);t++){ck(t-Math.floor(h/20)>=start&&t+Math.floor(h/20)<=end);ck(h-t>=Math.ceil(2*h/5)&&h-t<=Math.floor(3*h/5))}
 }
 for(const h of [9,10,17,24,39])for(const M of [9,12]){
  const g=Math.floor(h/4)-1,d=h-2*g-2,N=M*h,l=h-d;
  for(const lam of [Q(1),Q(3,4),Q(1,2)])for(const u of [Q(1,5),Q(2,3),Q(9,10),Q(999,1000),Q(1)]){
    const low=mul(lam,u),p=mul(pow(lam,g+1),pow(low,g+1)),c=mul(mul(pow(lam,g),pow(low,g)),pow(sub(lam,low),2));
    ck(eq(mul(pow(lam,N-2*h),pow(p,2)),mul(pow(lam,N-2*d),pow(u,l))));
    ck(eq(mul(pow(lam,N-2*h),pow(c,2)),mul(mul(pow(lam,N-2*d),pow(u,2*g)),pow(sub(Q(1),u),4))));
    if(eq(u,Q(1)))ck(eq(c,Q(0)));
    else{
      ck(eq(div(c,p),div(pow(sub(Q(1),u),2),u)));
      const r=pow(u,h),geo=sum(Array.from({length:h},(_,i)=>pow(u,i)));
      ck(eq(sub(Q(1),r),mul(sub(Q(1),u),geo)));
      ck(le(mul(Q(h**4),pow(u,2*h-2)),pow(geo,4)));
      for(const z3 of [Q(0),Q(1,100),Q(1),Q(4)])for(const z4 of [Q(0),Q(1,7),Q(3)]){
        const Dj=z=>add(pow(sub(Q(1),r),2),mul(r,z));
        ck(le(mul(mul(Q(h**4),pow(u,2*h-2)),pow(sub(Q(1),u),4)),mul(Dj(z3),Dj(z4))));
      }
    }
  }
 }
 const lam=[Q(1),Q(4,5),Q(4,5),Q(1,3)];
 for(const h of [9,10,17,24])for(const M of [9,11])for(let seed=0;seed<6;seed++){
   const g=Math.floor(h/4)-1,d=h-2*g-2,N=M*h,l=h-d,Z=sum(lam.map(x=>pow(x,N)));
   const B=(i,j)=>Q(((Math.min(i,j)+1)*(Math.max(i,j)+2)*(seed+2)%13)-6,7);
   const corr=div(sum(lam.flatMap((x,i)=>lam.map((y,j)=>mul(mul(pow(x,N-2*d-l),pow(y,l)),pow(B(i,j),2))))),Z);
   const mass=div(sum(lam.flatMap((x,i)=>lam.map((y,j)=>!eq(x,y)&&le(y,x)?mul(mul(mul(Q(2),pow(x,N-2*d-l)),pow(y,l)),pow(B(i,j),2)):Q(0)))),Z);
   ck(le(mass,mul(Q(2),corr)));
 }
 let max2=0,maxRatio=0;
 for(const M of [9,10,17,32,100,1000,10000])for(const h of [9,16,39,100])for(const y of [1e-8,1e-5,.001,.01,.1,.5,1,2,5,10,30,100,1000]){
   const x=y/M,r=Math.exp(-x),u=Math.exp(-x/h),Dj=j=>(-Math.expm1(-x))**2+4*r*Math.sin(Math.PI*j/M)**2;
   const K2=(-Math.expm1(-y))*(-Math.expm1(-2*x))/(2*M**3*Dj(1)*Dj(2));
   const K4=(-Math.expm1(-y))*(-Math.expm1(-2*x))*r*r/(2*M**7*Dj(1)*Dj(2)*Dj(3)*Dj(4));
   const scaled4=K4*(M*h)**4*(-Math.expm1(-x/h))**4/u**2;
   nc(Number.isFinite(K2)&&K2>=0&&K2<=4096*Math.min(y*y,1));
   nc(K2<=4096*(y**(-3)+M**(-3)));
   nc(Number.isFinite(scaled4)&&scaled4>=0&&scaled4<=K2*(1+1e-12));
   max2=Math.max(max2,K2/Math.min(y*y,1));maxRatio=Math.max(maxRatio,scaled4/K2);
 }
 const high=[];
 for(const M of [9,32,100,1000]){
   const x=80,r=Math.exp(-x),Dj=j=>(1-r)**2+4*r*Math.sin(Math.PI*j/M)**2;
   const ratio=(1-r**M)*(1-r*r)/(2*Dj(1)*Dj(2));
   nc(Math.abs(ratio-.5)<1e-12);
   high.push({M,bOmega:x,K2OverB3:ratio});
 }
 return {exact,numeric,max2,maxRatio,high};
}
console.log(JSON.stringify(verify(),null,2));
