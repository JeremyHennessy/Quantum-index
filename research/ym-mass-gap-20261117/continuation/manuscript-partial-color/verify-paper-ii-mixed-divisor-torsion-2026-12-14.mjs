// Independent checks of the mixed-divisor exact sequence and two-variable chart.
// The first calculation multiplies literal monomials; it does not use the chain formula.
const ok=(x,m)=>{if(!x)throw Error(m)};
const P=101,mod=x=>((x%P)+P)%P;
const inv=x=>{for(let a=1;a<P;a++)if(mod(a*x)===1)return a;throw Error("no inverse")};
let blocks=0, cols=0,nullity=0,numericalWitnesses=0,checkedQuarter=0,exactDiag=0;
for(let px=1;px<=8;px++)for(let py=1;py<=8;py++)for(let D=0;D<=px+py;D++)for(let B=0;B<=15;B++){
 const entries=[];
 for(let i=0;i<=B;i++)for(let u=0;u<px;u++)if(D-u>=0&&D-u<py)entries.push([i,u]);
 const Q=new Map;
 for(const [i,u] of entries){
  const r=new Map(), y=D-u;
  if(y+1<py)r.set(i*px+u,1);
  if(u+1<px)r.set((i+1)*px+u+1,P-1);
  while(r.size){
   const k=Math.min(...r.keys()), a=r.get(k);
   if(!Q.has(k)){const h=inv(a);for(const [j,v] of r)r.set(j,mod(h*v));Q.set(k,r);break;}
   for(const [j,b] of Q.get(k)){const t=mod((r.get(j)||0)-a*b);if(t)r.set(j,t);else r.delete(j);}
  }
 }
 const ell=px+py-2-D;
 const should=(D>=Math.max(px-1,py-1)&&ell>=0)?Math.max(0,B-ell+1):0;
 ok(entries.length-Q.size===should,"literal finite-field rank differs from open-center chain");
 blocks++;cols+=entries.length;nullity+=should;
}
// Restriction of bidegree (B,D) to b=d by binary multiplication; columns classified by total exponent.
for(let B=0;B<=20;B++)for(let D=0;D<=20;D++){
 const image=new Set();
 for(let i=0;i<=B;i++)for(let j=0;j<=D;j++)image.add(i+j);
 ok(image.size===B+D+1 && (B+1)*(D+1)-image.size===B*D,"merged restriction determinant dimension");
 exactDiag++;
}
// Literal quasi-homogeneous determinant identity in a sparse integer polynomial ring.
// order X0 X1 Y0 Y1 a0 a1 b0 b1 c0 c1 d0 d1, bytes below 32 per exponent.
const slots={X:0,Y:2,a:4,b:6,c:8,d:10};
const atom=i=>new Map([[1n<<BigInt(5*i),1n]]);
function acc(A,k,n){const z=(A.get(k)||0n)+n;if(z)A.set(k,z);else A.delete(k);}
function add(a,b,sign=1n){const r=new Map(a);for(const [k,v] of b)acc(r,k,sign*v);return r;}
function mul(a,b){const r=new Map;for(const [x,u] of a)for(const [y,v] of b)acc(r,x+y,u*v);return r;}
function pow(a,n){let r=new Map([[0n,1n]]);for(let i=0;i<n;i++)r=mul(r,a);return r;}
function br(i,j){const x=slots[i],y=slots[j];return add(mul(atom(x),atom(y+1)),mul(atom(x+1),atom(y)),-1n);}
const e=(k,i)=>Number((k>>BigInt(5*i))&31n);
for(let p=2;p<=5;p++)for(let l=0;l<=p-1;l++){
 const x=br("X","Y"),u=br("X","d"),v=br("Y","d"),a=br("X","b"),b=br("Y","b"), c=pow(br("a","c"),p), z=br("b","d");
 const U=mul(pow(u,p-1-l),pow(v,p-1-l)), av=mul(a,v), bu=mul(b,u);
 let W=new Map;
 for(let i=0;i<=l;i++)W=add(W,mul(pow(av,l-i),pow(bu,i)));
 const F=mul(c,mul(x,mul(U,W))), lhs=mul(z,F);
 const rhs=mul(c,mul(U,add(pow(av,l+1),pow(bu,l+1),-1n)));
 ok(add(lhs,rhs,-1n).size===0,"literal Pluecker telescoping");
 // Original homogeneous degrees, not just a chart's degrees.
 const want=[p,p,p,l,p,2*p-2-l];
 for(const [k] of F)ok(want.every((d,i)=>e(k,2*i)+e(k,2*i+1)===d),"actual invariant witness multidegree");
 // Localize at center frame X=e0,Y=e1; choose a=(1,1). Mod original c,d generator powers.
 const s=new Map;
 for(const [k,vv] of F)if(!e(k,1)&&!e(k,2)&&[8,9,10,11].every(i=>e(k,i)<p)){
  const k2=Array.from({length:6},(_,i)=>e(k,i+6)).join(",");
  acc(s,k2,vv);
 }
 ok(s.size>0,"localized representative must survive the genuine powered ideal");
 numericalWitnesses++;
}
for(let q=1;q<=38;q++)for(let N=8*q;N<8*q+8;N++)for(let de=0;de<=q;de++)for(let ep=0;ep<=q;ep++){
 const s=q+1,m=N-q,p=m+ep,B=s-ep;
 const t=q-ep;
 for(const j of new Set([1,t].filter(x=>x>0))){
  const bs=q-de+j-1, ds=N+2*ep+j-1, ell=2*p-2-ds;
  ok(ell>bs,"literal-quarter open-center obstruction");
  ok(N<2*m-B && N+2*ep+q-de+2*j<2*p-s,"literal-quarter merged diagonals");
  ok(N+2*ep+j>=p&&q-de+j>=0,"restriction summand lifts");
  checkedQuarter++;
 }
}
// Two actual powered normal charts: independent integer binomial truncation.
const K=(n,k)=>{if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;};
let exactSharpCharts=0,exactGlobalProducts=0;
for(let p=1;p<=16;p++)for(let q=1;q<=16;q++){
 const m=p+q-1;
 for(const [b,c] of [[1,1],[2,-3],[4,5],[7,2]]){
  const trunc=j=>Array.from({length:j+1},(_,i)=>[i,j-i,K(j,i)*BigInt(b)**BigInt(j-i)*BigInt(-c)**BigInt(i)]).filter(([x,y,v])=>x<p&&y<q&&v!==0n);
  const soc=trunc(m-1);
  ok(trunc(m).length===0&&soc.length===1&&soc[0][0]===p-1&&soc[0][1]===q-1,"sharp powered socle cutoff");exactSharpCharts++;
 }
}
for(let p=1;p<=4;p++)for(let q=1;q<=4;q++){
 const m=p+q-1, a0=atom(slots.a), b0=atom(slots.b), c0=atom(slots.c);
 const u=br("a","b"),v=br("a","c"),z=br("b","c");
 const left=pow(mul(a0,z),m), right=pow(add(mul(b0,v),mul(c0,u),-1n),m);
 ok(add(left,right,-1n).size===0,"exact clearing identity");
 for(let i=0;i<=m;i++)ok(i>=p||m-i>=q,"every defining term in original powered ideal");
 exactGlobalProducts++;
}
console.log(JSON.stringify({exactSharpCharts,exactGlobalProducts,blocks,cols,nullity,exactDiag,numericalWitnesses,checkedQuarter}));

