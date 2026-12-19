import assert from 'node:assert/strict';
const eye=[1,0,0,1], diag=(a,b)=>[a,0,0,b], add=(a,b)=>a.map((x,i)=>x+b[i]), mul=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]], sc=(t,a)=>a.map(x=>t*x), tr=a=>a[0]+a[3], adj=a=>[a[0],a[2],a[1],a[3]], det=a=>a[0]*a[3]-a[1]*a[2], sq=a=>sc(1/Math.sqrt(tr(a)+2*Math.sqrt(det(a))),add(a,sc(Math.sqrt(det(a)),eye)));
function log(a){const d=Math.hypot(a[0]-a[3],2*a[1]), hi=(tr(a)+d)/2, lo=(tr(a)-d)/2;return add(sc(Math.log(lo),eye),sc(Math.log(hi/lo)/d,add(a,sc(-lo,eye))));}
function jets(m,z){let f=z**(m-1)/ (2**(m-1)*(m===2?2:1)), k=0, d=0, d2=0;for(let j=0;j<28;j++){const p=m-1+2*j;k+=f;d+=p*f;d2+=p*p*f;f*=z*z/(4*(j+1)*(j+m+1));}return [k,d,d2];}
function curvature(L,D,D2,N){const [a,b]=[L[0],L[3]],r=b/a,g=Math.exp(N*Math.log(r)),w=g/(1+g),gap=a-b;
 return (1-w)*D2[0]/a+w*D2[3]/b-(1-w)*(D[0]/a)**2-w*(D[3]/b)**2+N*w*(1-w)*(D[0]/a-D[3]/b)**2+2*(1-w)*(-Math.expm1((N-1)*Math.log(r)))*D[1]**2/(gap*a);}
let count=0,min=Infinity,max=0,cap=0;
const check=(v)=>{assert(v);count++;};
for(let zi=1;zi<=27;zi++){const z=zi/100;const [u,up,upp]=jets(1,z),[v,vp,vpp]=jets(2,z), d=Math.log(v/u)+vp/v-up/u;
check(d< -1);check(upp>=up*up/u);check(vpp>=vp*vp/v);
const K=diag(u,v), K1=diag(up,vp), K2=diag(upp,vpp), P=diag(Math.sqrt(u),Math.sqrt(v)), Q=diag(1/Math.sqrt(u),1/Math.sqrt(v)), a=v/2;
for(let j=12;j<=100;j++){const e=1/(10*j), c=Math.cos(e),s=Math.sin(e),O=[c,-s,s,c],b=a*Math.exp(-e),L=diag(a,b),T=mul(mul(O,L),adj(O)),M=mul(mul(Q,sq(mul(mul(P,T),P))),Q);
check(M[0]<1&&M[3]<1&&det(add(eye,sc(-1,M)))>0);check(mul(mul(M,K),M).every((x,i)=>Math.abs(x-T[i])<1e-14));
const A=sc(-1,log(M)), R=mul(mul(M,K1),M), S=mul(mul(M,K2),M);
const sym=(a,b)=>add(mul(a,b),mul(b,a)), D=add(sym(A,T),R);
const space2=add(sym(mul(A,A),T),sc(2,mul(mul(A,T),A))), D2=add(add(space2,sc(2,sym(A,R))),S);
const rot=a=>mul(mul(adj(O),a),O), DD=rot(D), B=rot(A), N=Math.ceil(e**-2), J=(a+b)*DD[1]/(2*a*b)-(Math.cosh(e)-1)*B[1];
const rel=J/e/d;min=Math.min(min,rel);max=Math.max(max,rel);check(rel>0.98&&rel<1.02);
const ca=curvature(L,DD,rot(D2),N),cs=curvature(L,sc(-1,rot(sym(A,T))),rot(space2),N);cap=Math.max(cap,ca,cs);
check(ca>=-1e-10&&ca<=1);check(cs>=-1e-10&&cs<=1);
const disp=Math.tanh(N*e/2);check(disp*J**2/e**5 > 0.9*d*d/e**3);
}}
console.log(JSON.stringify({checks:count,minRatio:min,maxRatio:max,largestCurvature:cap}));
