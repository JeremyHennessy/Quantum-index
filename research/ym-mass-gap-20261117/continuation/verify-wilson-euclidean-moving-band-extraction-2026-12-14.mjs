// Independent exact finite-transfer and numerical filter checks, Node >=20.
function need(ok,msg){if(!ok)throw Error(msg)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);need(d!==0n,"zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);this.n=n/g;this.d=d/g;}
 add(z){z=q(z);return new Q(this.n*z.d+z.n*this.d,this.d*z.d)}
 mul(z){z=q(z);return new Q(this.n*z.n,this.d*z.d)}
 div(z){z=q(z);return new Q(this.n*z.d,this.d*z.n)}
 pow(n){return new Q(this.n**BigInt(n),this.d**BigInt(n))}
 sub(z){return this.add(q(z).mul(-1))}
 eq(z){z=q(z);return this.n===z.n&&this.d===z.d}
 abs(){return this.n<0n?this.mul(-1):this}
}
const q=(x,d)=>x instanceof Q?x:new Q(x,d),sum=xs=>xs.reduce((a,b)=>a.add(b),q(0));
function bin(n,k){let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n+1-i)/BigInt(i);return b}
function coeff(n,f){
 const p=Array(n+1).fill(q(0));
 for(let k=0;k<=n;k++)for(let j=0;j<=n-k;j++)
  p[k+j]=p[k+j].add(q((j%2?-1n:1n)*bin(n,k)*bin(n-k,j)).mul(f(k)));
 return p;
}
function fold(p){const out=Array(2*p.length-1).fill(q(0));for(const [i,u] of p.entries())for(const [j,v] of p.entries())out[i+j]=out[i+j].add(u.mul(v));return out;}
const poly=(p,x)=>p.reduceRight((acc,a)=>acc.mul(x).add(a),q(0));
const masks=[k=>(k>=2&&k<=4?q(1):q(0)),k=>(k>=3&&k<=5?q(1,2):q(0)),k=>(k>=4&&k<=6?q(3,4):q(0))];
let polynomialChecks=0, weightedChecks=0, negativeControls=0;
for(let n=8;n<=16;n+=2)for(const f of masks){
 const p=coeff(n,f),Q2=fold(p);
 need(poly(Q2,q(1)).eq(0)&&poly(Q2,q(0)).eq(0),"plateau or endpoint");
 need(sum(Q2.map(x=>x.abs())).sub(q(9).pow(n)).n<=0n,"coefficient envelope");
 for(let d=5;d<=11;d++)for(let num=1;num<d;num++){
  const x=q(num,d),v=poly(p,q(1).div(x));
  const exact=sum(Array.from({length:n+1},(_,k)=>q(bin(n,k)).mul(f(k)).mul(x.sub(1).pow(n-k))));
  need(x.pow(n).mul(v).eq(exact)&&poly(Q2,q(1).div(x)).eq(v.pow(2)),"reciprocal polynomial");
  polynomialChecks++;
 }
}
{
 const u=coeff(3,k=>k===2?q(1):q(0));
 need(poly(u,q(2)).n<0n&&poly(fold(u),q(2)).n>0n,"unsigned reflected branch control");
 negativeControls++;
}
// Exact real Fourier test for q in Z_4. It intentionally uses two equal energies
// at different momenta so static cancellation is also tested off zero momentum.
const N=8, coeffs=[0,1,2,3].map(i=>fold(coeff(N,masks[Math.min(i,4-i)])));
const z=[q(1),q(7,8),q(7,8),q(2,3),q(1,2)], mom=[0,1,3,2,0];
const O=[[2,3,1,2,0],[3,4,5,2,3],[1,5,1,1,3],[2,2,1,2,4],[0,3,3,4,7]];
const cos=(p,x)=>[1,0,-1,0][((p*x)%4+4)%4];
const mod4=x=>(x+4)%4;
for(const B of [22,38,54,89])for(const a of [1,2,3]){
 const Z=sum(z.map(r=>r.pow(B)));
 const mean=sum(z.map((r,i)=>r.pow(B).mul(O[i][i]))).div(Z);
 const cov=(t,x)=>sum(z.flatMap((r,i)=>z.map((u,j)=>r.pow(B-t).mul(u.pow(t)).mul(O[i][j]**2*cos(mom[j]-mom[i],x))))).div(Z).sub(mean.pow(2));
 const direct=sum(coeffs[0].map((_,j)=>sum([0,1,2,3].map(x=>{
  const k= sum(coeffs.map((c,i)=>c[j].mul(cos(i,x)))).div(4);
  return k.mul(cov(a+j,x));
 }))));
 const forward=[],back=[];
 for(const [i,r] of z.entries())for(const [j,u] of z.entries()){
  if(u.sub(r).n>=0n)continue;
  const p=coeffs[mod4(mom[j]-mom[i])],x=u.div(r),m=r.pow(B).mul(O[i][j]**2);
  forward.push(m.mul(x.pow(a)).mul(poly(p,x)));
  back.push(m.mul(x.pow(B-a)).mul(poly(p,q(1).div(x))));
 }
 const exact=sum(forward).add(sum(back)).div(Z);
 need(direct.eq(exact)&&exact.n>0n,"full finite trace, Fourier, and both KMS legs");
 const vacuum=sum(z.slice(1).map((u,j)=>u.pow(a).mul(O[0][j+1]**2).mul(poly(coeffs[mom[j+1]],u))));
 const directVac=sum(coeffs[0].map((_,j)=>sum([0,1,2,3].map(x=>{
  const k=sum(coeffs.map((c,i)=>c[j].mul(cos(i,x)))).div(4);
  const C=sum(z.slice(1).map((u,y)=>u.pow(a+j).mul(O[0][y+1]**2*cos(mom[y+1],x))));
  return k.mul(C);
 }))));
 need(directVac.eq(vacuum),"actual rank-one vacuum evaluation");
 weightedChecks+=2;
}
let reflectionGrid=0;
for(const d of [.2,.4,.7])for(const r of [16,64,128,512]){
 const max=(r/(r+2*d))**r*(2*d/(r+2*d))**(2*d);
 for(let j=1;j<100;j++){
  const x=j/100;need(x**r*(1-x)**(2*d)<=max*(1+1e-12),"reflected supremum");reflectionGrid++;
 }
}
const norm=a=>a.reduce((r,[,v])=>r+Math.abs(v),0);
let aliases=0;
for(let L=2;L<=23;L++){
 const modes=[[-17,3],[-7,-2],[-1,1],[0,-4],[1,1],[8,2],[13,-3],[24,2]];
 const grouped=Array(L).fill(0);
 for(const [p,w] of modes)grouped[((p%L)+L)%L]+=w;
 need(grouped.reduce((x,v)=>x+Math.abs(v),0)<=norm(modes),"alias Wiener contraction");
 for(let j=0;j<L;j++){
  const a=modes.reduce((s,[k,v])=>s+v*Math.cos(2*Math.PI*j*k/L),0);
  const b=grouped.reduce((s,v,k)=>s+v*Math.cos(2*Math.PI*j*k/L),0);
  need(Math.abs(a-b)<1e-10,"alias discrete sampling");aliases++;
 }
}

// Independent probability-fixture check of moving bands (rescale binomial
// probabilities about their mode; a piecewise-linear bump suffices here).
function g(x){
 if(x<=.5||x>=2.5)return 0;
 if(x<.75)return 4*(x-.5);
 if(x>2.25)return 4*(2.5-x);
 return 1;
}
function expectation(n,x,fn){
 const mode=Math.min(n,Math.floor((n+1)*x));
 let mass=1,val=fn(mode/n),w=1;
 for(let k=mode;k>0;k--){w*=k/(n-k+1)*(1-x)/x;mass+=w;val+=w*fn((k-1)/n);if(w<1e-27)break}
 w=1;for(let k=mode;k<n;k++){w*=(n-k)/(k+1)*x/(1-x);mass+=w;val+=w*fn((k+1)/n);if(w<1e-27)break}
 return val/mass;
}
let movingChecks=0;
for(const k of [.5,.7,1,1.3,1.5])for(const eta of [.08,.16,.3]){
 const alpha=.25*Math.exp(-(k+3*eta)),n=Math.ceil(3/(alpha*eta)**2),err=Math.exp(-2*n*(alpha*eta)**2);
 for(const u of [.15,1,1.5,2,3.1]){
  const x=Math.exp(-(k+u*eta)),p=expectation(n,x,e=>e>0?g((-Math.log(e)-k)/eta):0);
  if(u>=1&&u<=2)need(p>=1-2*err-1e-10,"Bernstein admitted-band estimate");
  else need(p<=err+1e-10,"Bernstein stop-band estimate");
  movingChecks++;
 }
}

const result={movingChecks,polynomialChecks,weightedChecks,reflectionGrid,aliases,negativeControls};
console.log(JSON.stringify(result));
