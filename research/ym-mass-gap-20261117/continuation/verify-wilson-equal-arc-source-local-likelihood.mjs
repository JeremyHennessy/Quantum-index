// Exact finite positive-transfer checks for the equal-cut hybrid likelihood.
class Q {
  constructor(n,d=1n) { n=BigInt(n); d=BigInt(d); if(!d)throw Error("zero denominator"); if(d<0n){n=-n;d=-d;} let a=n<0n?-n:n,b=d; while(b){[a,b]=[b,a%b]} this.n=n/a;this.d=d/a;}
  plus(b){return new Q(this.n*b.d+b.n*this.d,this.d*b.d)}
  minus(b){return this.plus(new Q(-b.n,b.d))}
  times(b){return new Q(this.n*b.n,this.d*b.d)}
  over(b){return new Q(this.n*b.d,this.d*b.n)}
  sq(){return this.times(this)}
  eq(b){return this.n===b.n&&this.d===b.d}
  le(b){return this.n*b.d<=b.n*this.d}
  toString(){return this.d===1n?String(this.n):this.n+"/"+this.d}
}
const q=(n,d=1)=>new Q(n,d), zero=q(0), one=q(1), two=q(2), sums=arr=>arr.reduce((s,x)=>s.plus(x),zero);
let exact=0, controls=0, tail=0, finite=0;
function ok(cond,cl="exact"){if(!cond)throw Error("check "+cl); ({exact:()=>exact++,controls:()=>controls++,tail:()=>tail++,finite:()=>finite++})[cl]();}
const power=(x,n)=>Array.from({length:n},()=>x).reduce((a,b)=>a.times(b),one);
const range=n=>Array.from({length:n},(_,i)=>i);
const outer=(x,y)=>x.flatMap(i=>y.map(j=>[i,j]));
function transfer(us,vs,lambda,m){
 const D=sums(us.map(u=>q(u*u))), R=power(lambda,m);
 return { n:2, O:i=>q(us[i]), edge:(i,j)=>q(us[i]*us[j]).plus(q(vs[i]*vs[j]).times(R)).over(D), pi:i=>q(us[i]*us[i]).over(D) };
}
function measures(T){
 const items=range(T.n), ij=outer(items,items), An=i=>sums(items.map(j=>T.edge(i,j).sq())), Z=sums(items.map(An));
 const j=(i,k)=>T.edge(i,k).sq().over(Z);
 const hy=(i,k)=>An(i).times(T.edge(i,k)).times(T.O(k)).over(T.O(i)).over(Z);
 const sym=(i,k)=>hy(i,k).plus(hy(k,i)).over(two);
 const C=sums(ij.map(([i,k])=>sym(i,k).sq().over(j(i,k))));
 const V=sums(items.map(i=>An(i).over(Z).sq().over(T.pi(i))));
 ok(sums(ij.map(([i,k])=>j(i,k))).eq(one));
 ok(sums(ij.map(([i,k])=>hy(i,k))).eq(one));
 ok(C.eq(Z.times(V.plus(one)).over(two)));
 ok(one.le(C));ok(one.le(V));
 return {ij,j,hy,sym,C,V,Z};
}
function project(M,group){
 const S=new Map();
 for(const [i,k] of M.ij){const g=group(i,k),[u,s]=S.get(g)??[zero,zero]; S.set(g,[u.plus(M.j(i,k)),s.plus(M.sym(i,k))]);}
 const c=sums([...S.values()].map(([u,s])=>s.sq().over(u)));
 ok(one.le(c)&&c.le(M.C)); return {c,S};
}
for(const [a,b] of [[1,1],[3,4],[1,3],[5,2],[7,3]]) for(let d=3;d<=9;d++)for(let e=1;e<d;e++)for(let m=1;m<=6;m++){
 const T=transfer([a,b],[-b,a],q(e,d),m), A=measures(T);
 const group=(i,j)=>i+j; const P=project(A,group);
 ok(P.c.eq(A.C));ok(project(A,()=>0).c.eq(one));
 const score=k=>q((k+1)*(k+2));
 for(let p=1;p<=4;p++){
   const v=sums([...P.S].map(([k,[_,s]])=>s.times(power(score(k),p))));
   const norm=sums([...P.S].map(([k,[u]])=>u.times(power(score(k),2*p))));
   ok(v.sq().le(P.c.times(norm)),"tail");
 }
}
function combine(X,Y){
 return {n:X.n*Y.n,O:i=>X.O(Math.floor(i/Y.n)).times(Y.O(i%Y.n)),pi:i=>X.pi(Math.floor(i/Y.n)).times(Y.pi(i%Y.n)),edge:(i,j)=>X.edge(Math.floor(i/Y.n),Math.floor(j/Y.n)).times(Y.edge(i%Y.n,j%Y.n))};
}
for(let m=1;m<=4;m++)for(let e=1;e<=4;e++){
 const T=transfer([3,4],[-4,3],q(e,5),m), A=measures(T);
 const spectator=transfer([1,1],[-1,1],q(1,2),m), S=measures(spectator);
 ok(S.V.eq(one),"controls");
 let M=T,k=1;
 for(let l=1;l<=3;l++){M=combine(M,spectator);k*=2;const O=measures(M);
   ok(O.Z.eq(A.Z.times(power(S.Z,l))),"controls");
   ok(O.C.eq(A.C.times(power(S.Z,l))),"controls");
   ok(project(O,(i,j)=>Math.floor(i/k)+Math.floor(j/k)).c.eq(A.C),"controls");
 }
}
// The endpoint-balanced difference form may have nonzero positive Bohr weight.
const H=[[1,1,1,1],[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]];
for(let e=1;e<=5;e++)for(let m=1;m<=5;m++){
 const a=[one,q(5+e,16),q(1,4),q(1,8)], P=a.map(t=>power(t,m)), Z=sums(P.map(x=>x.sq()));
 const A=(i,j)=>sums(P.map((x,k)=>x.times(q(H[k][i]*H[k][j],4))));
 const K=(i,j)=>q(H[1][i]*H[2][j]+H[2][i]*H[1][j],32);
 const ij=outer(range(4),range(4)), W=q(1,8).sq().over(Z);
 const score=(i,j)=>K(i,j).over(A(i,j));
 const p=ij.map(([i,j])=>A(i,j).sq().over(Z));
 ok(sums(p).eq(one),"finite");
 for(const i of range(4)) ok(sums(range(4).map(j=>K(i,j))).eq(zero),"finite");
 const b=sums(ij.map(([i,j])=>q(H[1][i]*H[2][j],4).times(K(i,j))));
 ok(b.eq(q(1,8)),"finite");
 const transpose=(i,j)=>sums(ij.map(([x,y])=>q(H[i][x]*H[j][y],4).times(K(x,y))));
 const pairs=ij.filter(([i,j])=>i<j);
 ok(sums(pairs.map(([i,j])=>transpose(i,j).sq().over(Z))).eq(W),"finite");
 ok(sums(p.map((w,i)=>w.times(score(...ij[i]).sq()))).eq(sums(ij.map(([i,j])=>K(i,j).sq())).over(Z)),"finite");
 const sup=ij.map(([i,j])=>score(i,j).sq()).reduce((x,y)=>x.le(y)?y:x,zero);
 for(const cap of [1,2,3]) {
   const weight=sums(pairs.filter(([_,j])=>j<=cap).map(([i,j])=>transpose(i,j).sq().over(Z)));
   ok(weight.le(one.over(P[cap]).minus(one).sq().times(sup)),"finite");
 }
}
console.log(JSON.stringify({equal_cut_and_projection:exact,source_holder:tail,tensor_spectator:controls,positive_Bohr_balance:finite}));
