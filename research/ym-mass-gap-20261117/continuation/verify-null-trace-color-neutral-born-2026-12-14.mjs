// Node >=20 or plain JavaScript. Independent arithmetic checks, not a Wilson simulation.
function ok(a,m){if(!a)throw Error(m)}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n}
class Q{constructor(n,d=1n){n=BigInt(n);d=BigInt(d);ok(d!==0n,"zero denominator");if(d<0n){n=-n;d=-d}const g=gcd(n,d);this.n=n/g;this.d=d/g} plus(y){y=q(y);return new Q(this.n*y.d+y.n*this.d,this.d*y.d)} minus(y){return this.plus(q(y).neg())} times(y){y=q(y);return new Q(this.n*y.n,this.d*y.d)} over(y){y=q(y);return new Q(this.n*y.d,this.d*y.n)} neg(){return new Q(-this.n,this.d)} eq(y){y=q(y);return y.n===this.n&&y.d===this.d} sq(){return this.times(this)} toString(){return this.n+"/"+this.d}}
const q=(x,d)=>x instanceof Q?x:new Q(x,d),zero=q(0),one=q(1),sum=xs=>xs.reduce((a,b)=>a.plus(b),zero);
const metric=[1,-1,-1,-1],ids=[0,1,2,3],vec=(a,b,c,d)=>[a,b,c,d].map(x=>q(x));
const wsum=(...vs)=>ids.map(j=>sum(vs.map(x=>x[j]))),neg=v=>v.map(x=>x.neg());
const dot=(a,b)=>sum(ids.map(j=>a[j].times(b[j]).times(metric[j])));
const tr=M=>sum(ids.map(j=>M[j][j].times(metric[j])));
const ward=(Q,M,j)=>sum(ids.map(i=>Q[i].times(M[i][j]).times(metric[i])));
const outer=(a,b)=>ids.map(i=>ids.map(j=>a[i].times(b[j])));
const gm=(i,j)=>q(i===j?metric[i]:0);
const V=(r,t,Q)=>ids.map(i=>ids.map(j=>r[i].times(t[j]).plus(t[i].times(r[j])).neg().plus(dot(r,t).plus(1).times(gm(i,j))).plus(Q[i].times(Q[j]).minus(dot(Q,Q).times(gm(i,j))).over(3))));
const mass1=(minus,x,y)=>{const plus=one.plus(x.sq()).plus(y.sq()).over(minus);return vec(plus.plus(minus).over(2),x,y,plus.minus(minus).over(2))};
const inRest=vec(1,0,0,0);
let checked=0,wardComponents=0,treeTraces=0,nullTraces=0,scalarAnchor=null,improvementControls=0;
for(const a of [q(12,25),q(49,100),q(1,2),q(51,100),q(13,25)])for(const d of [q(0),q(1,500),q(1,250),q(1,150)])for(const u of [q(0),q(1,80),q(1,32),q(1,20)]){
 const P=mass1(a,u,q(0)),R=mass1(q(2).plus(d).minus(a),u.neg(),q(0));
 const steps=[neg(inRest),neg(inRest),P,R],K=wsum(...steps),s=dot(K,K);
 ok(steps.every(p=>dot(p,p).eq(1))&&K[0].n>0n&&K[3].n>0n,"external on-shell geometry");
 ok(d.eq(0)?s.eq(0):s.n>0n,"null or timelike direction");
 ok(K[3].times(4).minus(1).n>0n&&q(1,2).minus(K[3]).n>0n,"tested fixed transfer annulus");checked++;
 const D=steps.map(r=>dot(wsum(K,neg(r)),wsum(K,neg(r))).minus(1));
 ok(D.every(z=>!z.eq(0)),"uncut denominators");
 const blocks=steps.map(r=>V(r,wsum(K,neg(r)),K));
 for(let ell=0;ell<4;ell++){
  const r=steps[ell],Z=blocks[ell],massD=D[ell];
  ok(tr(Z).eq(q(2).minus(massD)),"trace per quadratic vertex");
  for(const j of ids){ok(ward(K,Z,j).eq(massD.times(r[j]).neg()),"off-shell Ward leg");wardComponents++}
 }
 const M=ids.map(i=>ids.map(j=>gm(i,j).plus(sum(blocks.map((M,l)=>M[i][j].over(D[l]))))));
 for(const j of ids){ok(ward(K,M,j).eq(0),"full conserved vertex");wardComponents++}
 const F=sum(D.map(x=>q(1).over(x)));for(const a of [q(-4,3),q(-1,3),q(2),q(11,7)]){const I=ids.map(i=>ids.map(j=>K[i].times(K[j]).minus(s.times(gm(i,j))).times(a).times(F)));for(const j of ids)ok(ward(K,I,j).eq(0),"scalar improvement remains conserved");ok(tr(I).eq(q(-3).times(s).times(a).times(F))&&(!s.eq(0)||tr(I).eq(0)),"improvement cannot remove null trace");improvementControls++;}
 const reduced=tr(M);ok(reduced.eq(sum(D.map(x=>q(2).over(x)))),"independent full contact and trace");treeTraces++;
 if(s.eq(0)){
  ok(reduced.n<0n,"no scalar-improvement dependence at these null points");nullTraces++;
  if(a.eq(q(1,2))&&u.eq(0)){ok(reduced.eq(-2)&&K[3].eq(q(1,3)),"exact scalar anchor");scalarAnchor=String(reduced)}
 }
}
ok(scalarAnchor==="-2/1","anchor executed");
// Phase factor for each color ordering: two i legs, one sqrt(2) leg;
// cyclic determinants get product of squared leg factors = 2.
const perms=[[0,1,2,3],[0,1,3,2],[0,2,1,3],[0,2,3,1],[0,3,1,2],[0,3,2,1]];
const lam=[[1,1],[1,-1],[2,0],[0,1]],br=(a,b)=>BigInt(lam[a][0]*lam[b][1]-lam[a][1]*lam[b][0]);
const plusP=[[1,1,0,0],[1,-1,0,0],[2,0,0,2],[1,0,0,-1]].map(p=>vec(...p));
const scales=[1,1,1,2];
for(let i=0;i<4;i++){
 const [u,v]=lam[i],r=plusP[i],z=scales[i];
 ok(r[0].plus(r[3]).eq(z*u*u)&&r[0].minus(r[3]).eq(z*v*v)&&r[1].eq(z*u*v)&&r[2].eq(0)&&dot(r,r).eq(0),"real spinor to null momentum");
}
const kg=wsum(neg(plusP[0]),neg(plusP[1]),plusP[2],plusP[3]);
ok(dot(kg,kg).eq(0)&&kg.every((x,i)=>x.eq([1,0,0,1][i])),"hard null transfer");
const signedLegs=[neg(plusP[0]),neg(plusP[1]),plusP[2],plusP[3]];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)ok(!dot(signedLegs[i],signedLegs[j]).eq(0),"noncollinear hard legs");
const pt=perms.map(p=>q(80n,2n*p.reduce((x,i,k)=>x*br(i,p[(k+1)%4]),1n)));
ok(sum(pt).eq(0)&&pt[2].eq(-10)&&pt[4].eq(-10),"independent six-order dual Ward and alt entries");
// Direct Pauli multiplication: each nonmatching pair squares to -I when alternated.
// tr(sigma^a sigma^a sigma^b sigma^b)/4 and tr(sigma^a sigma^b sigma^a sigma^b)/4.
const kinds=[0,0,1,1];let colorProjected=zero,pauliTraces=0;
const pc=(r=0,i=0)=>[r,i],ca=(a,b)=>pc(a[0]+b[0],a[1]+b[1]),cm=(a,b)=>pc(a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]);
const pauli=[[[pc(),pc(1)],[pc(1),pc()]],[[pc(),pc(0,-1)],[pc(0,1),pc()]],[[pc(1),pc()],[pc(),pc(-1)]]];
const mm=(A,B)=>[0,1].map(i=>[0,1].map(j=>ca(cm(A[i][0],B[0][j]),cm(A[i][1],B[1][j]))));
for(let k=0;k<perms.length;k++){
 const p=perms[k],alt=kinds[p[0]]===kinds[p[2]],entries=[];
 for(let a=0;a<3;a++)for(let b=0;b<3;b++){
  const X=p.map(j=>pauli[kinds[j]===0?a:b]).reduce(mm),tr=ca(X[0][0],X[1][1]);
  ok(tr[1]===0&&tr[0]===(alt&&a!==b?-2:2),"actual Pauli matrix contraction");
  entries.push(q(tr[0],4));pauliTraces++;
 }
 const c=sum(entries).over(3);
 ok(c.eq(alt?q(-1,2):q(3,2)),"independent Pauli singlet projection");
 colorProjected=colorProjected.plus(c.times(pt[k]));
}
ok(colorProjected.eq(40),"nonvanishing actual reduced SU(2) color amplitude");
let angularChecks=0;
for(let i=0;i<=16;i++){
 const k=.25+i/64,m=1,a=m+k,r=Math.sqrt(k/a),J=Math.atanh(r)/(a*r);
 const closed=4*m*m/(k*k)*(1+a/(2*m)-1.5*a*J);
 let quad=0;const N=8192;for(let j=0;j<N;j++){const x=(j+.5)/N;quad+=4*m*m*x**4/(a-k*x*x)**2/N}
 ok(closed>0&&Math.abs(quad-closed)<2e-7,"independent angular integration of scalar Born trace");angularChecks++;
}
ok(q(127,36).minus(3).n>0n&&q(5,16).minus(q(5,8).sq()).n<0n,"small-annulus triplet activation");
const result={scalarKinematics:checked,exactScalarWardComponents:wardComponents,scalarTraceChecks:treeTraces,scalarNullChecks:nullTraces,scalarAnchor,colorOrderedAmplitudes:pt.map(String),reducedSU2Singlet:String(colorProjected),pauliTraces,improvementControls,angularChecks};
console.log(JSON.stringify(result));
