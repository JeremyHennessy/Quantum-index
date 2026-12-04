// Exact finite tensor algebra and numerical abstract two-state diagnostics; no Wilson ensemble simulation.
function verify(){
 const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
 const F=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return[a/g,b/g]};
 const add=(a,b)=>F(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),neg=a=>F(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=(a,b)=>a[0]*b[1]<=b[0]*a[1];
 const sum=xs=>xs.reduce(add,F(0));
 const sq=a=>mul(a,a);
 const eta=[F(1),F(-1),F(-1),F(-1)],idx=[0,1,2,3],sp=[0,1,2];
 let checks=0;const check=x=>{if(!x)throw Error("failed "+checks);checks++};
 const dot=(a,b)=>sum(a.map((v,i)=>mul(eta[i],mul(v,b[i]))));
 const dyad=(a,b)=>a.map(x=>b.map(y=>mul(x,y)));
 const zero=F(0);
 for(const m of [F(1,5),F(1),F(7,3)])for(const t of [F(0),F(1,10),F(1,3),F(2,3),F(9,10),F(99,100)])
 for(const n of [[F(1),zero,zero],[F(0),F(1),zero],[F(3,5),F(4,5),zero],[F(2,3),F(2,3),F(1,3)]]){
   const co=div(add(F(1),sq(t)),sub(F(1),sq(t))),si=div(mul(F(2),t),sub(F(1),sq(t)));
   const p=[mul(m,co),...n.map(x=>mul(mul(m,si),x))],s=sq(m),E=p[0],k2=sub(sq(E),s);
   check(eq(dot(p,p),s));
   const e=sp.map(i=>[mul(si,n[i]),...sp.map(j=>add(F(i===j?1:0),mul(sub(co,F(1)),mul(n[i],n[j]))))]);
   for(let i=0;i<3;i++){check(eq(dot(e[i],p),zero));for(let j=0;j<3;j++)check(eq(dot(e[i],e[j]),F(i===j?-1:0)))}
   const P=idx.map(i=>idx.map(j=>sub(div(mul(p[i],p[j]),s),i===j?eta[i]:zero)));
   for(const i of idx)for(const j of idx)check(eq(P[i][j],sum(e.map(v=>mul(v[i],v[j])))));
   const spin0=(i,j,k,l)=>mul(F(1,3),mul(P[i][j],P[k][l]));
   const spin2=(i,j,k,l)=>sub(mul(F(1,2),add(mul(P[i][k],P[j][l]),mul(P[i][l],P[j][k]))),spin0(i,j,k,l));
   check(eq(spin0(0,0,0,0),mul(F(1,3),sq(div(k2,s)))));
   check(eq(spin2(0,0,0,0),mul(F(2,3),sq(div(k2,s)))));
   for(const j of idx)for(const k of idx)for(const l of idx){
      for(const Pj of [spin0,spin2])check(eq(sum(idx.map(i=>mul(mul(eta[i],p[i]),Pj(i,j,k,l)))),zero));
   }
   for(const k of idx)for(const l of idx){
     check(eq(sum(idx.map(i=>mul(eta[i],spin2(i,i,k,l)))),zero));
     check(eq(sum(idx.map(i=>mul(eta[i],spin0(i,i,k,l)))),neg(P[k][l])));
   }
   check(eq(sum(idx.flatMap(i=>idx.map(j=>mul(mul(eta[i],eta[j]),spin0(i,i,j,j))))),F(3)));
   for(let seed=0;seed<8;seed++){
     const c=idx.map(i=>idx.map(j=>F(((Math.min(i,j)+2)*(Math.max(i,j)+3)*(seed+1))%11-5,7)));
     const B=sp.map(i=>sp.map(j=>sum(idx.flatMap(a=>idx.map(b=>mul(c[a][b],mul(e[i][a],e[j][b])))))));
     const tr=sum(sp.map(i=>B[i][i])),tr2=sum(B.flatMap(row=>row.map(sq))),cn=sum(c.flatMap(row=>row.map(sq)));
     const c0=mul(F(1,3),sq(tr)),c2=sub(tr2,c0);
     check(le(zero,c0)&&le(zero,c2));check(eq(add(c0,c2),tr2));
     check(le(mul(tr2,sq(s)),mul(F(4),mul(sq(sq(E)),cn))));
     if(eq(t,zero))check(eq(B[0][0],c[1][1]));
   }
 }
 for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let c=-2;c<=2;c++)for(let d=-2;d<=2;d++)for(let e=-2;e<=2;e++)for(let f=-2;f<=2;f++){
   const N1=[b,2*d,e,0,0,0],N2=[c,e,2*f,0,0,0];
   check((N1.every(x=>x===0)&&N2.every(x=>x===0))===(b===0&&c===0&&d===0&&e===0&&f===0));
 }
 for(const k of [F(1,1000),F(1,5),F(1),F(7,2)])check(eq(div(sq(sq(k)),mul(F(2),sq(sq(k)))),F(1,2)));
 return checks;
}
function movingSoft(){
 const results=[];
 for(const M of [16,64,256,1024,4096,16384]){
  const a=1,h=4,b=h*a,N=M*h,L=N*a,omega=1/L,x=b*omega,r=Math.exp(-x),u=Math.exp(-a*omega);
  const D=j=>(-Math.expm1(-x))**2+4*r*Math.sin(Math.PI*j/M)**2;
  const K2=b**3*(-Math.expm1(-1))*(-Math.expm1(-2*x))/(2*D(1)*D(2));
  const nu=2*u**h/(L**2*(1+Math.exp(-1)));
  const test=K2*nu;
  results.push({M,L,nu,test,ratio:test/L});
 }
 const limit=2*(1-Math.exp(-1))/((1+Math.exp(-1))*(1+(2*Math.PI)**2)*(1+(4*Math.PI)**2));
 if(!results.every(x=>x.nu>0&&x.test>0&&Number.isFinite(x.test))||Math.abs(results.at(-1).ratio/limit-1)>0.001)throw Error("comparison failed");
 return {results,limit};
}
console.log(JSON.stringify({checks:verify(),...movingSoft()},null,2));
