// Exact formulas evaluated in float64 as a deterministic consistency check.
function Z(d,t){let s=1,g=1;for(let k=1;k<=2000;k++){g*=t*t/(4*k*(d/2+k-1));s+=g;if(g<=Math.abs(s)*1e-16)return s;}throw Error('series');}
const mom=(d,t)=>{const z=Z(d,t);return [z,Z(d+2,t)/(d*z),Z(d+4,t)/(d*(d+2)*z)];};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function scalar(beta,c1,c2,A,B,N=192){
 const A0=A[0],B0=B[0],v=dot(A,B),g=B0-A0*v;let dn=0,nm=0, top=-Infinity;
 for(let j=0;j<N;j++){
  const theta=2*Math.PI*j/N,s=Math.cos(theta),l2=Math.sin(theta)**2;
  const [V,T,K]=mom(4,beta*Math.sqrt((1-c2)**2+2*c2*(1+s)));
  const [Q,U,J]=mom(3,beta*c1*Math.sqrt(l2*(1-A0*A0)));
  const m=beta*c1*l2*U*g, m1=s*v+m;
  const m2=(s*v)**2+2*s*v*m+l2*U*(1-v*v)+(beta*c1*l2*g)**2*J;
  const C2=T+(beta*(1+c2*s))**2*K;
  if(l2===0)continue;
  const lw=Math.log(l2)+beta*c1*A0*s+Math.log(V)+Math.log(Q);
  if(lw>top){const q=Math.exp(top-lw);dn*=q;nm*=q;top=lw;}
  const w=Math.exp(lw-top);
  dn+=w;nm+=w*(2-C2-m2+2*beta*c2*T*(v-s*m1));
 }
 return nm/dn;
}
function mul(a,b){const [w,x,y,z]=a,[W,X,Y,Z]=b;return [w*W-x*X-y*Y-z*Z,w*X+x*W+y*Z-z*Y,w*Y-x*Z+y*W+z*X,w*Z+x*Y-y*X+z*W];}
const gl=[[-.906179845938664,.236926885056189],[-.538469310105683,.478628670499366],[0,.568888888888889],[.538469310105683,.478628670499366],[.906179845938664,.236926885056189]];
const ring=Array.from({length:12},(_,j)=>[Math.cos(j*Math.PI/6),Math.sin(j*Math.PI/6)]);
const haar=gl.flatMap(([s,w])=>ring.flatMap(([c,d])=>ring.map(([e,f])=>[[Math.sqrt((1+s)/2)*c,Math.sqrt((1+s)/2)*d,Math.sqrt((1-s)/2)*e,Math.sqrt((1-s)/2)*f],w/(2*144)])));
function product(beta,c1,c2,A,B){
 let num=0,den=0;
 const ys=haar.map(([Y,v])=>[[Y[0],-Y[1],-Y[2],-Y[3]],v*Math.exp(beta*c2*Y[0])]);
 for(const [X,w] of haar){const a=mul(X,A),b=mul(X,B),p=w*Math.exp(beta*c1*X[0]);
  for(const [y,v] of ys){const C=mul(a,y), g=p*v*Math.exp(beta*C[0]);den+=g;num+=g*((C[1]+b[1])**2+(C[2]+b[2])**2+(C[3]+b[3])**2);}
 }return num/den;
}
const I=[1,0,0,0],U=[.5,.5,.5,.5],V=[0,.6,.8,0],N=[-1,0,0,0];
let max=0;
for(const test of [[0,5,5,U,V],[.31,1.2,2.1,U,V],[.71,2.2,1,I,V],[.39,0,3,N,U],[.54,3,0,U,V],[.82,1.1,2.4,V,U]]){
 const a=scalar(...test),b=product(...test);const e=Math.abs(a-b);if(e>2e-9)throw Error(JSON.stringify({test,a,b,e}));max=Math.max(max,e);
}
if(Math.abs(scalar(0,5,5,U,V)-1.5)>1e-14)throw Error('Haar baseline');
console.log(JSON.stringify({productChecks:6,max,flatThermal: [10,40,100].map(beta=>[beta,beta*scalar(beta,5,5,I,I)])}));
