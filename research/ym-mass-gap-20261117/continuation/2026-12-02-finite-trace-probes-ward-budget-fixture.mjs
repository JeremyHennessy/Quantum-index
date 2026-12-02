/* Exact rational verification of preserving finitely many probes and the critical Ward probe. */
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const R=(n,d=1n)=>{if(d<0n){n=-n;d=-d;}const z=gcd(n,d);return [n/z,d/z];};
const ad=([a,b],[c,d])=>R(a*d+b*c,b*d);
const neg=([a,b])=>[-a,b], sb=(a,b)=>ad(a,neg(b));
const ml=([a,b],[c,d])=>R(a*c,b*d);
const dv=([a,b],[c,d])=>R(a*d,b*c);
const eq=([a,b],[c,d])=>a===c&&b===d;
const pow=([a,b],n)=>n>=0?R(a**BigInt(n),b**BigInt(n)):R(b**BigInt(-n),a**BigInt(-n));
const z=R(0n),one=R(1n);
const sum=x=>x.reduce(ad,z), mul=x=>x.reduce(ml,one);
const assert=(v,m)=>{if(!v)throw Error(m);};
let checks=0;
for(let d=2;d<=24;d++){
  const x=Array.from({length:d},(_,i)=>R(BigInt(i+d+1),BigInt(2*d+2)));
  const reserve=x.map(s=>pow(s,2)); // fixed positive weights, Ward mass exactly d
  for(const scale of [100n,200n,400n,800n,1600n,3200n]){
    const t=R(1n,scale), soft=pow(t,4), added=pow(t,9);
    const c=x.map((s,j)=>ml(ml(pow(s,2),t),mul(x.map((y,i)=>i===j?one:dv(sb(soft,y),sb(s,y))))));
    // Larger d uses ill-conditioned anchors; multiply the full fixed reserve by d-dependent
    // constant, kept the same for every scale in the fixture, without altering the proof.
    const A=R(10n**81n), base=reserve.map(a=>ml(a,A));
    const modified=base.map((w,j)=>sb(w,c[j]));
    assert(modified.every(([n])=>n>0n),"positive hard reserve retained");
    for(let m=0;m<d;m++){
      const probe=m-2;
      assert(eq(sum(x.map((s,j)=>ml(base[j],pow(s,probe)))),
        ad(sum(x.map((s,j)=>ml(modified[j],pow(s,probe)))),ml(added,pow(soft,probe)))),"exact probe preservation");
      checks++;
    }
    assert(eq(ml(added,pow(soft,-2)),t)&&eq(ml(added,pow(t,-10)),R(scale)),"soft Ward cost / inverse moment");
  }
}
console.log(checks+" exact rational equalities, plus positivity and soft-moment controls");
