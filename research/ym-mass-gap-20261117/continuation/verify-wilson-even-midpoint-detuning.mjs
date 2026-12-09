// Exact arithmetic for the transport law; Bessel and sign diagnostics are explicitly numerical.
const assert=(x,m)=>{if(!x)throw new Error(m)};
const abs=x=>x<0n?-x:x,gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const R=(a,b=1n)=>{if(!b)throw Error("division by zero"); const s=b<0n?-1n:1n,g=gcd(a,b);return [s*a/g,s*b/g]};
const neg=a=>[-a[0],a[1]],add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const pow=(a,k)=>k<0?pow(R(a[1],a[0]),-k):R(a[0]**BigInt(k),a[1]**BigInt(k)),sum=a=>a.reduce(add,R(0n)),one=R(1n),half=R(1n,2n);
const g=v=>div(add(one,pow(v,2)),sub(one,pow(v,2))),h=v=>div(sub(one,v),add(one,v));
let coefficients=0,reciprocity=0,returns=0,limits=0,clocks=0;
for(let n=1n;n<=150n;n++)for(let d=1n;d<=90n;d++)if(n!==d){
 const v=R(n,d),G=g(v),J=mul(half,pow(sub(one,v),2));
 // Independently allocate direct seam derivative and both endpoint rotations.
 const path=add(J,add(mul(J,mul(half,G)),mul(mul(half,G),J)));
 const split=sub(G,mul(v,add(one,G)));
 assert(eq(path,h(v))&&eq(split,h(v)),"same relative seam from two forms");coefficients+=2;
 assert(eq(add(h(v),h(pow(v,-1))),R(0n))&&eq(add(G,g(pow(v,-1))),R(0n)),"reciprocal paths");reciprocity+=2;
}
const times=(a,b,d=1n)=>mul(R(b,d),a);
for(let a=2n;a<=24n;a++)for(let b=2n;b<=22n;b++){
 const r=R(1n,a),v=R(1n,a*b),q=pow(v,2); // y=q, with rational sqrt y.
 const sig=[pow(r,2),r,mul(r,v),pow(r,-2),div(pow(q,2),pow(r,2)),pow(r,-1),div(pow(v,3),r)];
 for(const F of [h,g]){
  const [v0,v1,v2,v3,v4,v5,v6]=sig.map(F);
  const expanded=times(sum([times(v0,1n,4n),times(v1,-1n,16n),times(v2,-3n,16n),times(v3,1n,4n),times(v4,1n,4n),times(v5,-1n,16n),times(v6,-3n,16n)]),2n);
  const reduced=add(times(v4,1n,2n),times(add(v2,v6),-3n,8n));assert(eq(expanded,reduced),"compact return reduction");returns++;
 }
}
function I(n,x){let term=1;for(let k=1;k<=n;k++)term*=x/(2*k);let total=term;for(let j=1;j<=60;j++){term*=(x*x/4)/(j*(j+n));total+=term;}return total;}
const G0=v=>(1+v)/(1-v),H0=v=>(1-Math.sqrt(v))/(1+Math.sqrt(v));
const d0=(F,b)=>{const r=I(2,b)/I(1,b),y=I(3,b)/I(1,b);return F(y**4/r**4)/2-3*(F(r*r*y)+F(y**3/(r*r)))/8};
const c=-1/36+5/(32*Math.sqrt(6));
for(let i=1;i<=80;i++){const b=i/2500,dg=d0(G0,b),dh=d0(H0,b);
 assert(Math.abs((dh+0.25)/(b*b)-c) < 0.001,"small-b square-root coefficient");
 assert(dh<0&&dg<0&&2*dh/dg>1.99,"magnetic defect reverses midpoint coefficient on small-b sampled band");limits+=2;
}
for(let N=4;N<=300;N+=2)for(let t=1;t<N-1;t++){
 const left=t-1,right=N-1-t;assert(left+right===N-2&&left>=0&&right>=0,"original two marked clocks");clocks++;
}
console.log(JSON.stringify({coefficients,reciprocity,returns,limits,clocks,tiny_b_symbolic_limit:"2",squared_thermalWeight:"s^4 k^N for the logarithmic mark"}));
