// Finite matrix verification of the bounded physical-frequency moving frame.
// Reproduce: node verify-native-wilson-magnetic-moving-frame.mjs
const I=n=>Array.from({length:n*n},(_,i)=>+(Math.floor(i/n)===i%n));
const diag=(e)=>I(e.length).map((x,i)=>x*e[i%e.length]);
function mm(A,B,n){const C=Array(n*n).fill(0);for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++)C[i*n+j]+=A[i*n+k]*B[k*n+j];return C;}
const tr=(A,n)=>A.map((_,i)=>A[(i%n)*n+Math.floor(i/n)]);
const add=(A,B)=>A.map((x,i)=>x+B[i]),sc=(t,A)=>A.map(x=>t*x);
const dot=(A,B)=>A.reduce((s,x,i)=>s+x*B[i],0),nr=A=>Math.sqrt(dot(A,A));
const chr=(A,B,n)=>add(mm(A,B,n),sc(-1,mm(B,A,n)));
function close(a,b,tag,tol=1e-8){if(Math.abs(a-b)>tol*Math.max(1,Math.abs(a),Math.abs(b)))throw Error(tag+": "+a+" != "+b);}
function yes(a,b){if(!a)throw Error(b);}
const chi=y=>{y=Math.abs(y);if(y<=1)return 1;if(y>=2)return 0;const v=y-1;return 1-10*v**3+15*v**4-6*v**5;};
const wA=[.21,-.3,.12,-.3,.55,.29,.12,.29,-.17],B=[.11,.23,-.5,.23,.35,.42,-.5,.42,.64];
function stage(E,a,h,eta,delta,q0){
 const n=E.length,L=E.map(e=>Math.exp(-a*e)),A=diag(L);
 const W=wA, ws=W.map((x,i)=>x*chi((E[Math.floor(i/n)]-E[i%n])/eta)),wh=add(W,sc(-1,ws));
 const K=wh.map((x,i)=>x===0?0:x/(2*Math.sinh(a*(E[Math.floor(i/n)]-E[i%n])/2)));
 const dM=W.map((x,i)=>x*Math.sqrt(L[Math.floor(i/n)]*L[i%n])), rh=ws.map((x,i)=>x*Math.sqrt(L[Math.floor(i/n)]*L[i%n]));
 add(chr(K,A,n),rh).forEach((x,i)=>close(x,dM[i],"site polar hard/soft derivative"));
 K.forEach((x,i)=>close(x+tr(K,n)[i],0,"anti-Hermitian transport"));
 const w=K.map((_,i)=>a*h*(E[i%n]-E[Math.floor(i/n)])),q=w.map(x=>Math.tanh(x/2));
 function tangent(V,Z){let O=Array(n*n).fill(0);
  for(let j=0;j<h;j++){
   const t=(j+.5)/h,F=(x,theta,i)=>x*Math.exp(theta*w[i])/(1+Math.exp(w[i]));
   const Y=Z.map((x,i)=>F(x,1-t,i));
   O=add(O,chr(V,Y,n).map((x,i)=>2*F(x,t,i)));
  }return O;
 }
 const left=tangent(wh,B),right=add(chr(K,B.map((x,i)=>x*q[i]),n),sc(-1,chr(K,B,n).map((x,i)=>x*q[i])));
 left.forEach((x,i)=>close(x,right[i],"hard relative clock exact commutator"));
 const D=q.map(x=>delta*delta+(x-q0)**2),phi=D.map(x=>delta*delta/x),pz=B.map((x,i)=>x*phi[i]);
 const ar=q.map((x,i)=>B[i]*(x-q0)/D[i]),ai=q.map((_,i)=>B[i]*delta/D[i]);
 const debit=-delta*(dot(ar,tangent(wh,ai))+dot(ai,tangent(wh,ar)));
 close(debit,-2*dot(chr(K,B,n),pz),"literal signed rotated source debit");
 const H=dot(B,pz);yes(Math.abs(debit)<=2*nr(chr(K,B,n))*Math.sqrt(H)+1e-9,"resolution-free amplitude bound");
}
let algebra=0,kernel=0,finite=0,sharp=0;
for(const E0 of [.02,.17,.61,.94])for(const E1 of [1.05,3.2,12])for(const a of [.003,.09,.6])for(const h of [1,2,4])for(const eta of [.1,.8,1.9])for(const d of [.005,.07]){
 stage([0,E0,E1],a,h,eta,d,.27);algebra++;
}
for(const b of [.00001,.0003,.01,.05,.4,1,4,16])for(const y of [1.01,1.1,1.5,1.9,2,3,7,20]){
 const f=x=>b*(1-chi(x))/(2*Math.sinh(b*x/2));
 yes(Math.abs(f(y))<=1/y+1e-12,"scaled multiplier L2 tail");
 yes(Math.abs((f(y+1e-5)-f(y-1e-5))/(2e-5))<=10/y**2,"scaled multiplier H1 tail");kernel++;
}
for(const t of [-.4,-.03,.1,.6,1.5]){
 const U=[Math.cos(t),-Math.sin(t),Math.sin(t),Math.cos(t)],a=.2,h=3,E=[0,1.37];
 const z=[.2,.4,.4,-.1], A=diag(E.map(e=>Math.exp(-a*e)));
 const A2=mm(mm(U,A,2),tr(U,2),2), z2=mm(mm(U,z,2),tr(U,2),2);
 const diag2=mm(mm(tr(U,2),A2,2),U,2), source2=mm(mm(tr(U,2),z2,2),U,2);
 const fn=(c,w)=>{const lambda=[c[0],c[3]];return w.reduce((v,x,i)=>{
  const q=Math.tanh(h*.5*Math.log(lambda[Math.floor(i/2)]/lambda[i%2]));return v+x*x*.003**2/(.003**2+(q-.27)**2);
 },0);};
 close(fn(A,z),fn(diag2,source2),"finite joint source and clock rotation");finite++;
}
for(const a of [.001,.004,.017])for(const eta of [.03,.11,.32]){
 const e=3*a*eta,q=1/(2*Math.sinh(e/2));
 yes(q*e>.99&&q*e<=1,"1/(a eta) hard rotation cost is sharp");sharp++;
}
console.log(JSON.stringify({algebra,kernel,finite,sharp}));
