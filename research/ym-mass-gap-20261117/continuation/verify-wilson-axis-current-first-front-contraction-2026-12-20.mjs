// Exact tangent mapping, two-squeeze obstruction, and three-squeeze cancellation.
let checks=0;
const ck=x=>{if(!x)throw Error('assert '+checks);checks++;};
const E=[[1,0,0],[0,1,0],[0,0,1]],neg=u=>u.map(v=>-v);
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
const cross=(x,y)=>[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];
const qm=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const cj=([a,b,c,d])=>[a,-b,-c,-d];
const sq=(x,y)=>qm(qm(x,y),cj(x));
const rot=(R,v)=>R.reduce((u,c,j)=>u.map((x,i)=>x+c[i]*v[j]),[0,0,0]);
const matrices=[];
for(const x of [...E,...E.map(neg)])for(const y of [...E,...E.map(neg)])if(!dot(x,y))matrices.push([x,y,cross(x,y)]);
ck(matrices.length===24);
for(const A of matrices)for(const B of matrices){
 const C=matrices[(matrices.indexOf(A)+7*matrices.indexOf(B))%24];
 const z3=E[0],z2=rot(B,E[1]),z1=rot(A,rot(B,E[0]));
 const T=(z,R,v)=>neg(cross(z,rot(R,v)));
 for(const v of E){
  const a=T(z3,C,v),b=T(z2,B,a),c=T(z1,A,b);
  ck(!dot(c,c));ck(dot(b,b)<=dot(v,v));
 }
 // Two factors preserve a direction: choose T3 output along e3.
 const v=E.map(x=>dot(rot(C,x),E[1]));
 ck(dot(v,v)===1);ck(dot(T(z2,B,T(z3,C,v)),T(z2,B,T(z3,C,v)))===1);
}
const Q=[[5,0,0,0],[4,3,0,0],[4,0,3,0],[4,0,0,3],[3,0,-4,0]];
for(const a of Q)for(const b of Q)for(const u of Q)for(const v of Q)
 for(const x of E)for(const y of E){
  // a,b,u,v have norm 5; both expressions carry the same denominator.
  const q=qm(qm(qm(a,v),cj(b)),cj(u)), oq=qm(qm(u,b),cj(v)), oz=sq(oq,[0,...y]);
  const left=dot(qm([0,...x],u),qm(qm(a,qm([0,...y],v)),cj(b)));
  const right=dot(x,qm(q,oz).slice(1));
  ck(left*15625===right); // 5^6 is the denominator correction.
 }
console.log(JSON.stringify({checks,orientationPairs:576,quaternionCases:5625}));