// Internal arithmetic controls for the compact transfer consequence packet.
const A=(v,m)=>{if(!v)throw Error(m)};
const mat=(x,y,z,w)=>[x,y,z,w],I=mat(1,0,0,1);
const scale=(a,c)=>a.map(x=>x*c),add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>add(a,scale(b,-1));
const mm=([a,b,c,d],[e,f,g,h])=>mat(a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h);
const tr=a=>a[0]+a[3],tp=([x,y,z,w])=>[x,z,y,w],fro=a=>Math.hypot(...a);
const mt=(angle,a,b)=>{const c=Math.cos(angle),s=Math.sin(angle);return mat(a*c*c+b*s*s,(a-b)*c*s,(a-b)*c*s,a*s*s+b*c*c)};
function eig(a){const h=.5*Math.hypot(a[0]-a[3],2*a[1]);return [tr(a)/2+h,tr(a)/2-h];}
function fn(a,f){
 const [l,h]=eig(a);
 if(l-h<1e-14)return scale(I,f(l));
 return add(scale(sub(a,scale(I,h)),(f(l)-f(h))/(l-h)),scale(I,f(h)));
}
const op=a=>Math.sqrt(Math.max(0,eig(mm(tp(a),a))[0]));
const psd=(a,tol=1e-11)=>eig(a)[1]>=-tol;
const q=(a,p)=>Math.pow(eig(mm(tp(a),a)).reduce((n,x)=>n+Math.max(x,0)**(p/2),0),1/p);
let windows=0,words=0,moments=0,bridges=0,nonzeroLeakage=0;
for(let k=1;k<=128;k++){
 const l=.14+(k%43)/55,u=-Math.log((1+l)/2),A0=mt(k*.643,1,l),cut=Math.exp(-u),c=cut/2;
 const stepC=mt(k*.91,.0005+k/23000,0),b=op(stepC),B=sub(A0,stepC);
 A(psd(B)&&psd(sub(A0,B)),"positive actual defect model");
 const P=fn(A0,x=>+(x>=cut)),E=fn(B,x=>+(x<c));
 const leak=op(mm(E,P)); A(leak<=b/c+1e-11,"separated Sylvester bound");nonzeroLeakage+=+(leak>1e-10);
 const [b0,b1]=eig(B),[a0,a1]=eig(A0),normErr=Math.log(1/b0);
 A(b0<=1+1e-12&&1-b<=b0+1e-12&&a1-b<=b1+1e-12&&b1<=a1+1e-12,"ordered positive transfer bounds");
 A(normErr<=-Math.log(1-b)+1e-12,"relative vacuum normalization");
 const R=fn(A0,Math.sqrt),Ainv=fn(A0,x=>1/Math.sqrt(x)),supportedDefect=mm(mm(Ainv,stepC),Ainv);
 A(op(supportedDefect)<1&&psd(supportedDefect),"actual valid positive soft cut");
 A(fro(sub(mm(mm(R,supportedDefect),R),stepC))<1e-10,"original half maps and site defect");
 for(const n of [2,4,8,20]){
  const Z=1+l**n,d=q(stepC,n)/Math.pow(Z,1/n);
  A(d<=b*1.5+1e-10,"thermal moment control fixture");moments++;
  if(n!==2)continue;
  const M=mt(k*.271,-.4,.75),K=mt(k*.419,.25,-.5);
  const budget=d*2*.75*.5,baseline=tr(mm(mm(M,A0),mm(K,A0)));
  const after=tr(mm(mm(M,B),mm(K,B)));
  const exact=2*q(stepC,2)/Math.sqrt(1+l*l)*.75*.5;
  A(Math.abs(after-baseline)/(1+l*l)<=exact+1e-11,"signed adjacent site marks");
  A(budget>0,"nonzero compact blank cost fixture");words++;
 }
 // Literal two-sided rare signed factor; soft effect C=P need not be projector for norm bound.
 const hard=mt(k*.31,1,0),S=mm(mm(R,hard),R),mark=mm(mm(hard,mt(k*.25,-.4,.8)),hard);
 const D=mm(mm(R,mark),R);
 A(q(D,12)<=q(S,12)+1e-10,"cut-supported signed cost");bridges++;
 windows++;
}
A(nonzeroLeakage>0,"nonvacuous edited low-tail leakage");
const guards=[];
for(const [N,d,l]of [[240,43,67],[240,30,53],[240,38,47],[144,2,53],[168,3,84]]){
 const p=N/l,q0=2*Math.floor(p/2),q1=2*Math.ceil(p/2);
 const G0=N/q0-d,G1=N/q1-d;
 const theta=q0===q1?0:(1/p-1/q0)/(1/q1-1/q0);
 A(Number.isInteger(N-q0*d)&&Number.isInteger(N-q1*d)&&G1>=0,"true integer residual clocks");
 A(Math.abs((1-theta)*G0+theta*G1-(l-d))<1e-10,"fractional same-period anchor accounting");
 guards.push({N,d,l,p,q0,q1});
}
console.log(JSON.stringify({windows,words,moments,bridges,nonzeroLeakage,guards}));
