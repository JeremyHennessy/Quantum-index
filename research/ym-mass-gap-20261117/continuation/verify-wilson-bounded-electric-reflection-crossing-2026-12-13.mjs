// Exact Haar-polynomial computation. Node >=18, no dependencies.
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
class Q{
constructor(n=0,d=1){n=BigInt(n);d=BigInt(d);if(d===0n)throw Error("zero denominator");if(d<0n){n=-n;d=-d}const g=gcd(n,d);this.n=n/g;this.d=d/g}
add(x){return new Q(this.n*x.d+x.n*this.d,this.d*x.d)}
sub(x){return this.add(new Q(-x.n,x.d))}
mul(x){return new Q(this.n*x.n,this.d*x.d)}
div(x){return new Q(this.n*x.d,this.d*x.n)}
toString(){return this.n+"/"+this.d}}
const q=(n,d)=>new Q(n,d), zero=q(0), one=q(1);
function ck(b,m){if(!b)throw Error(m)}
const ch=(n,k)=>{let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b};
const moment=n=>n%2?zero:q(ch(n,n/2),(BigInt(n/2)+1n)*4n**BigInt(n/2));
function m1(n,k){let f=zero;for(let i=0;i<=k;i++)f=f.add(moment(n+2*i).mul(q((i%2?-1n:1n)*ch(k,i))));return f}
const moments=new Map();
function haar(x,y,z){const k=[x,y,z].join();if(moments.has(k))return moments.get(k);let f=zero;for(let r=0;r<=z;r+=2)f=f.add(q(ch(z,r),r+1).mul(m1(x+z-r,r/2)).mul(m1(y+z-r,r/2)));moments.set(k,f);return f}
function bs(N){const l=[];for(let i=0;i<=N;i++)for(let j=0;j<=N-i;j++)for(let k=0;k<=N-i-j;k++)l.push([i,j,k]);return l}
const key=e=>e.join(), entry=(f,e)=>f.get(key(e))||zero;
function put(f,e,n){const p=key(e),v=(f.get(p)||zero).add(n);if(v.n)f.set(p,v);else f.delete(p)}
const mono=(ex,n=1)=>new Map([[key(ex),q(n)]]), cv=s=>s.split(",").map(Number);
function add(...ff){const v=new Map;for(const f of ff)for(const [k,c] of f)put(v,cv(k),c);return v}
function scale(f,a){const v=new Map;for(const [k,c] of f)put(v,cv(k),c.mul(a));return v}
function dot(f,g){let r=zero;for(const [k,b] of f)for(const [l,c] of g){const p=cv(k),t=cv(l);r=r.add(b.mul(c).mul(haar(...p.map((x,i)=>x+t[i]))))}return r}
function mulV(f){const v=new Map;for(const [k,c] of f){const e=cv(k);for(let i=0;i<2;i++){const b=e.slice();b[i]++;put(v,b,c.mul(q(-1)))}}return v}
function cas(f,i,j){const v=new Map, k=3-i-j;for(const [t,c] of f){const a=cv(t), m=a[i]+a[j];put(v,a,c.mul(q(m*(m+2))));for(const l of [i,j])if(a[l]>1){const b=a.slice();b[l]-=2;put(v,b,c.mul(q(-a[l]*(a[l]-1))))}if(a[i]&&a[j]){const b=a.slice();b[i]--;b[j]--;b[k]++;put(v,b,c.mul(q(-2*a[i]*a[j])))}}return v}
const K=f=>add(scale(cas(f,0,1),q(13)),scale(cas(f,0,2),q(3)),scale(cas(f,1,2),q(3)));
const S=add(mono([0,0,2],4),mono([0,0,0],-1)), A=mono([1,0,0],2), B=mono([0,1,0],2), arr=[S,A,B];
function P(f){return add(...arr.map(h=>scale(h,dot(h,f))))}
function R(f,N){const E=48,b=bs(N), Qf=add(f,scale(P(f),q(-1)));
  // A rank-three correction makes E-K+P nonsingular; rhs is orthogonal to P.
  const cols=b.map(e=>{const v=mono(e);return add(scale(v,q(E)),scale(K(v),q(-1)),P(v))});
  const a=b.map(e=>[...cols.map(v=>entry(v,e)),entry(Qf,e)]);
  for(let i=0;i<b.length;i++){let l=i;while(l<b.length&&!a[l][i].n)l++;ck(l<b.length,"kinetic solve singular");[a[i],a[l]]=[a[l],a[i]];
  const piv=a[i][i];for(let j=i;j<=b.length;j++)a[i][j]=a[i][j].div(piv);
  for(let h=0;h<b.length;h++)if(h!==i&&a[h][i].n){const c=a[h][i];for(let j=i;j<=b.length;j++)a[h][j]=a[h][j].sub(c.mul(a[i][j]));}}
  const out=new Map;for(let i=0;i<b.length;i++)put(out,b[i],a[i][b.length]);
  ck(!P(out).size,"resolvent left complement");ck(!add(scale(out,q(E)),scale(K(out),q(-1)),scale(Qf,q(-1))).size,"resolvent residual");return out;}
for(let i=0;i<3;i++){ck(!add(K(arr[i]),scale(arr[i],q(-48))).size,"wrong free shell");for(let j=0;j<3;j++)ck(dot(arr[i],arr[j]).toString()===(i===j?"1/1":"0/1"),"basis not orthonormal")}
// Independent S^3 pairing moments, with z the four-component quaternion dot.
function s3(p){if(p.some(n=>n%2))return zero;let a=1n,b=1n;for(const n of p)for(let j=1;j<n;j+=2)a*=BigInt(j);for(let i=0;i<p.reduce((s,t)=>s+t,0)/2;i++)b*=BigInt(4+2*i);return q(a,b)}
function h2(a,b,c){let s=zero;for(let i=0;i<=c;i++)for(let j=0;j<=c-i;j++)for(let k=0;k<=c-i-j;k++){const l=c-i-j-k;s=s.add(q(ch(c,i)*ch(c-i,j)*ch(c-i-j,k)).mul(s3([a+i,j,k,l])).mul(s3([b+i,j,k,l])))}return s}
let momentChecks=0;for(let j=0;j<9;j++)for(let k=0;k<9;k++)for(let l=0;l<9;l++){ck(haar(j,k,l).sub(h2(j,k,l)).n===0n,"independent Haar check");momentChecks++}
const freeA=add(mono([0,0,0],-1),mono([2,0,0],4));
const rA=add(scale(mono([0,0,0]),q(-1,96)),scale(freeA,q(1,160)),scale(mono([0,0,1]),q(-1,60)),scale(add(mono([1,1,0],4),mono([0,0,1],-1)),q(1,148)));
const rS=add(...[0,1].flatMap(i=>[[-3,0],[4,1],[8,2]].map(([n,z])=>{const e=[0,0,z];e[i]++;return scale(mono(e),q(n,120))})));
ck(!add(R(mulV(A),3),scale(rA,q(-1))).size,"independent A resolvent");
ck(!add(R(mulV(S),3),scale(rS,q(-1))).size,"independent S resolvent");

const W2=arr.map(f=>mulV(R(mulV(f),3))), W3=arr.map(f=>mulV(R(mulV(R(mulV(f),3)),4)));
const M2=arr.map(h=>W2.map(f=>dot(h,f))),M3=arr.map(h=>W3.map(f=>dot(h,f)));
ck(dot(rS,mulV(rA)).sub(q(91,1704960)).n===0n,"closed cubic sum");
const s=M2[0][0],p=M2[1][1],k=M2[1][2],o=p.sub(k),u=p.add(k), m=M3[0][1], delta=s.sub(o);
ck(k.n>0n,"expected even pair higher");ck(m.n!==0n,"no genuine path");ck(delta.n!==0n,"equal magnetic slopes");
for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(const M of [M2,M3])ck(M[i][j].sub(M[j][i]).n===0n,"nonselfadjoint matrix");
ck(M2[0][1].n===0n&&M2[0][2].n===0n,"unexpected quadratic mixing");
ck(m.sub(M3[0][2]).n===0n,"reflection failed");
const candidate=[];for(let k0=0;k0<=3;k0++)for(let j=0;j<=4;j++)for(let l=0;l<=4;l++)if(k0>=Math.abs(j-l)&&k0<=j+l&&(k0+j+l)%2===0&&13*k0*(k0+2)+3*(j*(j+2)+l*(l+2))===48)candidate.push([k0,j,l]);
ck(JSON.stringify(candidate)==="[[0,2,2],[1,0,1],[1,1,0]]","incomplete free shell");
console.log({M2:M2.map(r=>r.map(String)),M3:M3.map(r=>r.map(String)),s:String(s),o:String(o),u:String(u),k:String(k),m:String(m),delta:String(delta), E:48, candidate,momentChecks,wOverSqrt2:String(q(-3).mul(m).div(q(2).mul(k))),d2:String(delta.div(q(3))),signedLeading:String(q(-2).mul(delta))});
