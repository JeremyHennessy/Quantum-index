// Exact rational quaternion identity checks; all quaternion inputs are integer scaled.
const mul=([x,y,z,w],[a,b,c,d])=>[x*a-y*b-z*c-w*d,x*b+y*a+z*d-w*c,x*c-y*d+z*a+w*b,x*d+y*c-z*b+w*a];
const dot=(x,y)=>x.reduce((t,a,i)=>t+a*y[i],0);
const im=(x,y)=>dot(x.slice(1),y.slice(1));
const add=(x,y,k=1)=>x.map((a,i)=>a+k*y[i]);
const Q=[...Array(4).keys()].flatMap(j=>[-1,1].map(s=>Array.from({length:4},(_,i)=>i===j?5*s:0)));
Q.push([3,4,0,0],[0,3,0,4],[-4,0,3,0],[0,0,4,3]);
const A=[...Array(4).keys()].flatMap(j=>[-1,1].map(s=>Array.from({length:4},(_,i)=>i===j?s:0)));
let checks=0, signed=0;
for(const v of Q)for(const w of Q)for(const q of Q){
 // equal mixtures of the uniform axes and a specified vMF-like axial atom, t/7.
 // Branch has covariance t/7 along q (q normalized) plus (1-t/7) I/4.
 const t=1+(Math.abs(v[0])+Math.abs(w[1])+Math.abs(q[3]))%6;
 const h=A.reduce((s,u)=>s+im(mul(v,u),mul(w,u)),0);
 if(h!==6*dot(v,w))throw Error("Haar coefficient");
 const M=mul(v,q),N=mul(w,q);
 const lhs=25*(7-t)*h+8*t*im(M,N);
 const rhs=150*(7-t)*dot(v,w)+8*t*(25*dot(v,w)-M[0]*N[0]);
 if(lhs!==rhs)throw Error("mixed moment");
 checks++;
 const R=add(v,w,(t%2)?1:-1), Z=mul(R,q);
 const lhs2=25*(7-t)*A.reduce((s,u)=>s+im(mul(R,u),mul(R,u)),0)+8*t*im(Z,Z);
 const rhs2=50*(21+t)*dot(R,R)-8*t*Z[0]*Z[0];
 if(lhs2!==rhs2)throw Error("signed square");
 signed++;
}
console.log(JSON.stringify({checks,signed}));
