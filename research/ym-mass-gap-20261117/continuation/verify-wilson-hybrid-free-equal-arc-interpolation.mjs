// Exact p=4 checks of equal-arc interpolation; no hybrid samples.
class Q{
 constructor(n,d=1n){n=BigInt(n);d=BigInt(d);if(!d)throw Error("zero");if(d<0n){n=-n;d=-d;}let a=n<0n?-n:n,b=d;while(b)[a,b]=[b,a%b];this.n=n/a;this.d=d/a;}
 plus(x){return new Q(this.n*x.d+x.n*this.d,this.d*x.d)}
 minus(x){return this.plus(new Q(-x.n,x.d))}
 times(x){return new Q(this.n*x.n,this.d*x.d)}
 over(x){return new Q(this.n*x.d,this.d*x.n)}
 abs(){return this.n<0n?new Q(-this.n,this.d):this}
 pow(k){return new Q(this.n**BigInt(k),this.d**BigInt(k))}
 eq(x){return this.n===x.n&&this.d===x.d}
 le(x){return this.n*x.d<=x.n*this.d}
}
const q=(n,d=1)=>new Q(n,d),z=q(0),one=q(1),two=q(2),four=q(4),six=q(6),sum=xs=>xs.reduce((s,x)=>s.plus(x),z);
const I=[0,1,2,3],J=I.flatMap(i=>I.map(j=>[i,j]));
const H=[[1,1,1,1],[1,1,-1,-1],[1,-1,1,-1],[1,-1,-1,1]];
const wants=[];
for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)for(let c=-1;c<=1;c++)if(a||b||c)wants.push(I.map(i=>q(a*H[1][i]+b*H[2][i]+c*H[3][i]+1)));
let laws=0,forms=0,spectators=0,rare=0;
const ok=(v,m)=>{if(!v)throw Error(m);};
for(let e=1;e<=9;e++)for(let m=1;m<=4;m++){
 const lam=[one,q(e+7,32),q(1,8),q(1,16)].map(x=>x.pow(m));
 const P=(i,j)=>sum(I.map(k=>lam[k].times(q(H[k][i]*H[k][j],4))));
 const K=(i,j)=>q(H[1][i]*H[2][j]+H[2][i]*H[1][j]+H[1][i]*H[3][j]+H[3][i]*H[1][j],32);
 const R=(i,j)=>K(i,j).over(P(i,j));
 const Z=sum(I.map(k=>lam[k].pow(2)));
 const nu=(i,j)=>P(i,j).over(four),mu=(i,j)=>P(i,j).pow(2).over(Z),rho=q(1,16);
 for(const i of I) {ok(sum(I.map(j=>P(i,j))).eq(one),"stochastic");ok(sum(I.map(j=>K(i,j))).eq(z),"balanced");laws+=2;}
 for(const [i,j] of J){ok(nu(i,j).pow(2).eq(Z.times(mu(i,j)).times(rho)),"factorization");laws++;}
 const E4=sum(J.map(([i,j])=>mu(i,j).times(R(i,j).pow(4))));
 for(const f of wants)for(const g of wants){
  const D=(i,j)=>f[i].minus(f[j]).times(g[i].minus(g[j]));
  const v=sum(J.map(([i,j])=>f[i].times(K(i,j)).times(g[j]).over(four)));
  const identity=sum(J.map(([i,j])=>nu(i,j).times(R(i,j)).times(D(i,j)))).over(two);
  ok(v.plus(identity).eq(z),"difference form");
  const A=sum(J.map(([i,j])=>nu(i,j).times(D(i,j).abs()))), B=sum(J.map(([i,j])=>rho.times(D(i,j).pow(2))));
  ok(v.times(two).pow(4).le(Z.times(E4).times(A.pow(2)).times(B)),"interpolation");
  const f0=f.map(x=>x.minus(one)),direct=sum(J.map(([i,j])=>rho.times(f[i].minus(f[j]).pow(4))));
  const f4=sum(f0.map(x=>x.pow(4))).over(four),f2=sum(f0.map(x=>x.pow(2))).over(four);
  ok(direct.eq(two.times(f4).plus(six.times(f2.pow(2)))),"centered oscillation");
  forms+=3;
 }
 // At a fixed low-energy band a product spectator can only remove active terms.
 for(const v of [q(1,3),q(1,2),q(2,3)])for(const min of [q(1,32),q(1,8),q(1,4)]){
  const sp=[one,v], Zs=sum(sp.map(x=>x.pow(2)));
  const edge=[[1,2],[1,3]];
  let active=z,total=z;
  for(const [i,j] of edge){
   if(min.le(lam[j]))active=active.plus(q(1,64).over(Z));
   for(const l of sp)if(min.le(lam[j].times(l)))total=total.plus(l.pow(2).times(q(1,64)).over(Z.times(Zs)));
  }
  ok(total.le(active),"spectator falloff");spectators++;
 }
}
// The already-constructed rare precursor gives an expanding L4 bound at bounded energy.
for(let L=8;L<=28;L++){
 const e=q(1,1n<<BigInt(L)); const norm=q(L+1).times(e).plus(e.pow(4));
 ok(norm.le(q(1,8)),"isolated spectral diagonal");
 ok(e.pow(4).times(q(1,2).over(e).pow(4)).eq(q(1,16)),"fourth root scaling");
 rare+=2;
}
let overlap=0;
for(const ff of wants)for(const gg of wants){
 const f=ff.map(x=>x.minus(one)),g=gg.map(x=>x.minus(one));
 const average=xs=>sum(xs).over(four);
 const direct=sum(J.map(([i,j])=>f[i].minus(f[j]).times(g[i].minus(g[j])).pow(2))).over(q(16));
 const cross=average(I.map(i=>f[i].times(g[i]).pow(2)));
 const corr=average(I.map(i=>f[i].times(g[i])));
 const ef=average(f.map(u=>u.pow(2))),eg=average(g.map(u=>u.pow(2)));
 const rhs=two.times(cross.plus(ef.times(eg))).plus(four.times(corr.pow(2)));
 ok(direct.eq(rhs),"pair-specific overlap");overlap++;
}
console.log(JSON.stringify({laws,forms,spectators,rare,overlap}));
