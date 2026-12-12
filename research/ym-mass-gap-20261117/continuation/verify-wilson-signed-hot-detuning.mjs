// Reproduces exact SU(2) Haar and degenerate-perturbation coefficients.
// The analytic remainders, physical spectral meaning and limit order are in the companion note.
const ok=(b,m)=>{if(!b)throw Error(m)};
const gcd=(x,y)=>y?gcd(y,x%y):x<0n?-x:x;
function Q(x,y=1n){x=BigInt(x);y=BigInt(y);if(y<0n){x=-x;y=-y}const d=gcd(x,y);return [x/d,y/d];}
const add=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const mul=(x,y)=>Q(x[0]*y[0],x[1]*y[1]);
const neg=x=>Q(-x[0],x[1]), sub=(x,y)=>add(x,neg(y));
const div=(x,y)=>Q(x[0]*y[1],x[1]*y[0]);
const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1], sq=x=>mul(x,x);
const str=x=>x[1]===1n?String(x[0]):String(x[0])+"/"+String(x[1]);
const terms=xs=>xs.map(([c,p])=>[Q(c),p]);
const id=terms([[1,[0,0,0,0,0,0,0,0]]]);
const pol=(c,indices)=>[c,Array.from({length:8},(_,i)=>indices.filter(k=>i===k).length)];
const p=terms([pol(4,[0,4])]); // chi(X) chi(Y)
const b=terms([pol(2,[0,4]),...Array.from({length:3},(_,k)=>pol(-2,[k+1,k+5]))]);
const c=[...p.map(([a,m])=>[mul(Q(2),a),m]),...b.map(([a,m])=>[neg(a),m])]; // sqrt(3) C
const ad1=[...terms([pol(4,[0,0])]),[Q(-1),id[0][1]]];
const ad2=[...terms([pol(4,[4,4])]),[Q(-1),id[0][1]]];
function moment(powers){
 let m=Q(1),sum=0;
 for(const x of powers){if(x%2)return Q(0);sum+=x/2;for(let j=1;j<x;j+=2)m=mul(m,Q(j));}
 for(let j=0;j<sum;j++)m=div(m,Q(4+2*j));return m;
}
function ip(a,b){let r=Q(0);for(const [u,i] of a)for(const [v,j] of b){
 const m=i.map((x,k)=>x+j[k]);r=add(r,mul(mul(u,v),mul(moment(m.slice(0,4)),moment(m.slice(4)))));
}return r;}
const haar=[id,b,c,ad1,ad2], norms=[1,1,3,1,1];
for(let i=0;i<5;i++)for(let j=0;j<5;j++)ok(eq(ip(haar[i],haar[j]),Q(i===j?norms[i]:0)),"Haar basis");
ok(eq(ip(p,p),Q(1))&&eq(ip(p,b),Q(1,2))&&eq(ip(p,c),Q(3,2)),"rectangle decomposition");

// Independently average the actual shared link and differentiate its two fundamental factors.
// +/- coordinate axes integrate quadratic spherical polynomials exactly.
const dot=(a,b)=>a.reduce((r,x,i)=>add(r,mul(x,b[i])),Q(0));
const qs=a=>a.map(x=>Q(x));
const scale=(a,s)=>a.map(x=>mul(x,s));
function prod(a,b){
 let [a0,a1,a2,a3]=a,[b0,b1,b2,b3]=b;
 return [
  sub(mul(a0,b0),dot(a.slice(1),b.slice(1))),
  add(add(mul(a0,b1),mul(a1,b0)),sub(mul(a2,b3),mul(a3,b2))),
  add(add(mul(a0,b2),mul(a2,b0)),sub(mul(a3,b1),mul(a1,b3))),
  add(add(mul(a0,b3),mul(a3,b0)),sub(mul(a1,b2),mul(a2,b1)))
 ];
}
const conj=a=>[a[0],...a.slice(1).map(neg)];
const axis=k=>Array.from({length:4},(_,i)=>Q(i===k?1:0));
function quat(i,j,k){const norm=1+i*i+j*j+k*k;return [Q(2-norm,norm),Q(2*i,norm),Q(2*j,norm),Q(2*k,norm)];}
function ch(q){return mul(Q(2),q[0]);}
let projections=0, casimirs=0;
for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
 const x=quat(i,j,-i), y=quat(j,i,1), l=quat(i+j,1,j-i);
 const A=q=>ch(prod(x,q)), B=q=>ch(prod(conj(q),y)), f=q=>mul(A(q),B(q));
 let avg=Q(0);
 for(let a=0;a<4;a++)for(const s of [-1,1])avg=add(avg,div(f(scale(axis(a),Q(s))),Q(8)));
 const mean=prod(x,y)[0];ok(eq(avg,mean),"actual Haar projection");projections++;
 let lap=Q(0);
 for(let a=1;a<4;a++){const tangent=prod(axis(a),l);lap=add(lap,sub(mul(Q(2),f(tangent)),mul(Q(2),f(l))));}
 ok(eq(lap,mul(Q(-8),sub(f(l),avg))),"shared-link adjoint Casimir");casimirs++;
}
const rvac=Q(1,6), radj=Q(-1,10), rrect=Q(-1,3), rhigh=Q(-1,7), rdis=Q(-1,6);
const one=mul(Q(1,4),add(rvac,radj));
const near=add(mul(Q(1,16),rrect),mul(Q(3,16),rhigh));
const far=mul(Q(1,4),rdis); const cross=add(mul(Q(1,4),rvac),near);
const diff=sub(one,near), lambda=Q(3,2), dLock=div(diff,lambda);
ok(eq(one,Q(1,60))&&eq(near,Q(-1,21))&&eq(cross,Q(-1,168))&&eq(diff,Q(9,140))&&eq(dLock,Q(3,70)),"two-square exact coefficients");
const outer=add(add(one,near),far), center=add(one,mul(Q(2),near));
ok(eq(outer,Q(-61,840))&&eq(center,Q(-66,840)),"three-square exact coefficients");
const delta=sub(center,outer), eta=div(neg(delta),lambda), k2=mul(Q(2),sq(cross));
const gSquared=mul(Q(4),k2), emSquared=sq(mul(Q(2),mul(eta,lambda)));
ok(eq(eta,Q(1,252))&&eq(gSquared,Q(1,3528))&&eq(emSquared,Q(1,7056))&&eq(div(emSquared,gSquared),Q(1,2)),"three-square gap and signed matrix-element ratio");
ok(eq(mul(Q(-2),diff),Q(-9,70)),"limiting exact signed coefficient");
const gaussK=(j,n)=>Q(BigInt(n*j*(j+2)),2);
ok(eq(gaussK(1,4),Q(6))&&eq(gaussK(1,6),Q(9))&&eq(add(gaussK(1,6),gaussK(2,1)),Q(13))&&eq(gaussK(2,4),Q(16)),"true spin-network energies");
console.log(JSON.stringify({haarGram:25,sharedLinkHaar:projections,sharedLinkCasimir:casimirs,
 twoFace:[one,near,cross,dLock,mul(Q(-2),diff)].map(str),
 threeFace:[outer,center,eta,gSquared,emSquared,div(emSquared,gSquared)].map(str)}));
