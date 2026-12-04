// Exact finite trace/ratio identities and floating-point scalar kernel checks. No Wilson sampling.
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);
 const F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
 const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),pow=(a,n)=>F(a[0]**BigInt(n),a[1]**BigInt(n)),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1];
 const sum=xs=>xs.reduce(add,F(0)),abs=a=>a[0]<0n?neg(a):a;
 let exact=0,numeric=0;
 const ck=x=>{if(!x)throw Error("exact "+exact);exact++},nc=x=>{if(!x)throw Error("numeric "+numeric);numeric++};
 for(const M of [9,10,12,17,24,41,64,101])for(const r of [F(0),F(1,17),F(1,2),F(3,4),F(7,8),F(31,32),F(99,100),F(999,1000),F(1)]){
  for(let m=1;m<M;m++){
   const w=sub(pow(r,M-m-1),pow(r,M-2));
   ck(le(F(0),w)&&le(w,F(m-1,M-m)));
   ck(eq(w,m===1?F(0):mul(pow(r,M-m-1),sub(F(1),pow(r,m-1)))));
  }
 }
 const l=[F(1),F(4,5),F(4,5),F(1,2),F(1,4)];
 for(const M of [9,12,17,28])for(const h of [2,3,4])for(let seed=0;seed<6;seed++){
   const N=M*h,Z=sum(l.map(x=>pow(x,N)));
   const B=(i,j)=>F(((Math.min(i,j)+2)*(Math.max(i,j)+3)*(seed+1)%23)-11,7);
   const K=l.map(x=>pow(x,h)),n=l.length,pairs=[];
   let D=F(0);
   for(let i=0;i<n;i++)for(let j=0;j<n;j++){
     const w=div(mul(pow(K[i],M-2),pow(B(i,j),2)),Z);
     if(eq(K[i],K[j]))D=add(D,w);
     else if(le(K[j],K[i]))pairs.push({r:div(K[j],K[i]),w});
   }
   const C=m=>div(sum(K.flatMap((x,i)=>K.map((y,j)=>mul(mul(pow(x,m-1),pow(y,M-m-1)),pow(B(i,j),2))))),Z);
   const wrap=sum(pairs.map(({r,w})=>mul(w,pow(r,M-2))));
   const mass=add(add(D,wrap),sum(pairs.map(z=>z.w)));
   ck(eq(mass,C(1)));
   for(let m=1;m<M;m++){
     const folded=add(add(D,wrap),sum(pairs.map(({r,w})=>mul(w,pow(r,m-1)))));
     const unfolded=add(D,sum(pairs.map(({r,w})=>mul(w,add(pow(r,m-1),pow(r,M-m-1))))));
     ck(eq(C(m),unfolded));
     ck(le(F(0),sub(C(m),folded))&&le(sub(C(m),folded),mul(C(1),F(m-1,M-m))));
   }
   const coefficients=[F(3,7),F(-2,3),F(4,5),F(-1,4),F(5,6)];
   const p=r=>sum(coefficients.map((c,j)=>mul(c,pow(r,j))));
   const test=sum(coefficients.map((c,j)=>mul(c,C(j+1))));
   const truth=add(mul(p(F(1)),add(D,wrap)),sum(pairs.map(({r,w})=>mul(w,p(r)))));
   const bound=mul(C(1),sum(coefficients.map((c,j)=>mul(abs(c),F(j,M-j-1)))));
   ck(le(abs(sub(test,truth)),bound));
 }
 for(const r of [F(1,100),F(1,5),F(1,2),F(9,10),F(99,100),F(999,1000)]){
   const num=mul(sub(F(1),pow(r,2)),pow(r,2)),D=q=>add(pow(sub(F(1),r),2),mul(r,q));
   const K=q=>div(num,mul(F(2),[1,2,3,4].map(j=>D(mul(F(j*j),q))).reduce(mul,F(1))));
   const limit=div(mul(add(F(1),r),pow(r,2)),mul(F(2),pow(sub(F(1),r),7)));
   let prev=F(0);
   for(const k of [4,8,16,32,64,128,256]){
     const value=K(F(1,k*k));
     ck(le(prev,value)&&le(value,limit));
     prev=value;
   }
 }
 const kernel=(r,qs,wrap)=>{const d=qs.reduce((p,q)=>p*((1-r)**2+r*q),1);return (1-wrap)*(1-r*r)*r*r/(2*d)};
 const rounds=[];
 for(const delta of [.08,.16,.32,Math.PI/8]){
   const qs=[1,2,3,4].map(j=>4*Math.sin(j*delta/2)**2);
   for(const M of [256,512,1024,4096,16384]){
     const ids=[1,2,3,4].map(j=>Math.round(M*j*delta/(2*Math.PI)));
     if(ids[0]===0||new Set(ids).size!==4||ids[3]>=M/2)continue;
     const qm=ids.map(j=>4*Math.sin(Math.PI*j/M)**2);
     const qmin=Math.min(...qm,...qs);
     let maxerr=0;
     for(const r of [0,.01,.1,.5,.8,.9,.95,.99,.999,.9999,.99999,.999999,1]){
       const v=kernel(r,qm,r**M),target=kernel(r,qs,0);
       nc(Number.isFinite(v)&&v>=0&&target>=0);
       const err=Math.abs(v-target);
       const dmin=Math.min(.25,qmin/2),bound=1/((M+1)*dmin**4)+4*Math.max(...qm.map((q,j)=>Math.abs(q-qs[j])))/(2*dmin**5);
       nc(err<=bound*(1+1e-12));
       maxerr=Math.max(maxerr,err);
     }
     const coeff=qm.map((q,i)=>1/qm.reduce((p,z,j)=>p*(i===j?1:q-z),1));
     const lo= Math.min(...qm.flatMap((q,i)=>qm.slice(i+1).map(z=>z-q)));
     nc(lo>0&&coeff.every(c=>Math.abs(c)<=lo**(-3)*(1+1e-12)));
     rounds.push({delta,M,maxerr,maxCoeff:Math.max(...coeff.map(Math.abs))});
   }
 }
 const soft=[];
 for(const M of [32,64,256,1024,4096,16384]){
   const r=Math.exp(-1/M),w=2/(M**6*(1+Math.exp(-1)));
   const low=[1,2,3,4].map(j=>4*Math.sin(Math.PI*j/M)**2);
   const fix=[1,2,3,4].map(j=>Math.round(M*j*.32/(2*Math.PI))).map(j=>4*Math.sin(Math.PI*j/M)**2);
   const a=w*kernel(r,low,Math.exp(-1)),b=w*kernel(r,fix,Math.exp(-1));
   nc(a>0&&b>=0&&Number.isFinite(a)&&Number.isFinite(b));
   soft.push({M,low:a,lowOverM:a/M,fixed:b});
 }
 const lim=2*(1-Math.exp(-1))/((1+Math.exp(-1))*[1,2,3,4].reduce((p,j)=>p*(1+(2*Math.PI*j)**2),1));
 nc(Math.abs(soft.at(-1).lowOverM/lim-1)<.001);
 nc(soft.at(-1).fixed<soft[0].fixed);
 return {exact,numeric,rounds,soft,limit:lim};
}
console.log(JSON.stringify(verify(),null,2));
