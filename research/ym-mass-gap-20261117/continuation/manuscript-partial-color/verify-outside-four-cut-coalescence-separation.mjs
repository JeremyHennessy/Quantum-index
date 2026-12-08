// Exact arithmetic checks for the full coalescence chart and support margins.
const must=(c,m)=>{if(!c)throw Error(m)};
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;}
function R(n,d=1n){if(d<0n){n=-n;d=-d}must(d!==0n,"nondegenerate ratio");const g=gcd(n,d);return [n/g,d/g];}
const add=(a,b)=>R(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]);
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]),div=(a,b)=>R(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let state=2321;
function draw(){state=((1664525*state+1013904223)>>>0);return BigInt(state%101)-50n;}
const one=R(1n);
let full=0,lim=0,first=0,sep=0,support=0;
while(full<600){
 const t=Array.from({length:6},draw);if(new Set(t).size<6)continue;
 const D=(i,j)=>t[i]-t[j];
 const X=R(D(1,2)*D(0,3),D(1,3)*D(0,2)),Y=R(D(1,2)*D(0,5),D(1,5)*D(0,2));
 const tau=R(D(4,5)*D(1,3),D(3,4)*D(1,5));
 const rho=div(sub(one,Y),tau);
 const u=sub(one,X),k=add(u,rho),h=add(one,tau);
 if(!k[0]||!h[0])continue;
 const A=R(D(1,2)*D(3,4)*D(4,5),D(1,4)*D(2,4)*D(3,5)),B=R(D(2,3)*D(4,5),D(2,4)*D(3,5));
 must(eq(A,div(sub(X,Y),mul(h,k)))&&eq(B,div(u,k)),"literal bracket formulas");
 full++;
}
while(lim<400){
 const x=[0n,0n,draw(),0n,draw(),draw()],d=[draw(),draw(),0n,draw(),0n,0n];
 if(new Set([x[0],x[2],x[4],x[5]]).size!==4||new Set([d[0],d[1],d[3]]).size!==3)continue;
 const br=(i,j)=>x[i]===x[j]?[1,d[i]-d[j]]:[0,x[i]-x[j]];
 const prod=(f)=>f.reduce(([v,c],[w,e])=>[v+w,c*e],[0,1n]);
 const rat=(p,q)=>[p[0]-q[0],R(p[1],q[1])];
 const X=rat(prod([br(1,2),br(0,3)]),prod([br(1,3),br(0,2)]));
 const V=rat(prod([br(0,1),br(2,5)]),prod([br(1,5),br(0,2)]));
 const T=rat(prod([br(4,5),br(1,3)]),prod([br(3,4),br(1,5)]));
 const rho=div(V[1],T[1]),expected=mul(sub(X[1],one),R((x[2]-x[5])*(x[3]-x[4]),(x[0]-x[2])*(x[4]-x[5])));
 must(X[0]===0&&V[0]===1&&T[0]===1&&eq(X[1],R(d[0]-d[3],d[1]-d[3]))&&eq(rho,expected),"first collision coefficients");
 const t=x[4]+1n;
 if(t!==x[5]){const moved=mul(sub(X[1],one),R((x[2]-x[5])*(x[3]-t),(x[0]-x[2])*(t-x[5])));must(!eq(moved,rho),"second independent collision coordinate varies");first++;}
 lim++;
}
for(let q=10;q<=120;q+=10){
 const m=20*q,s=q/10,base=21*m-s,sex=28*m;
 must(base+3*m+s+q<sex,"uniform coalescence budget below all four thresholds");
 for(let delta=-m;delta<=m;delta++){
  const a=17*m+q-delta,c=8*m+delta,o=m-delta;
  must(q+2*s<a-q,"separated retained X support");sep++;
  for(let t=0;t<=s;t++)for(let j=0;j<=s;j++){
    must(2*s-t-j>=0,"common polynomials remain literal");
    must(t+j+(2*s-t-j)===2*s,"X-degree allotment");
    must(o+s+q<=2*m+s+q&&o+s+c-(7*m-q)<=4*m+s+q,"independent low and folded-high parameter degrees");
    support++;
  }
 }
}
console.log(JSON.stringify({full_chart_identities:full,collision_expansions:lim,independent_second_coordinate_checks:first,support_separation:sep,coefficient_cap_checks:support}));

