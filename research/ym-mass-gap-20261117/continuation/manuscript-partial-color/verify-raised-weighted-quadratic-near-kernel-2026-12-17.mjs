import assert from "node:assert/strict";
const edges=["Xa","Xb","Xc","Xd","Ya","Yb","Yc","Yd","ab","ac","XY"];
const slots="XYabcd";
const disjoint=(a,b)=>![...a].some(c=>b.includes(c));
const left=(a,b)=>[...slots].filter(x=>!a.includes(x)&&!b.includes(x)).sort().join("");
const quota={Ya:1,Yd:2,ad:2};
let pairs=0,fibers=0,intervalEntries=0,interpolation=0,nodes=0,weights=0,rateCases=0;
for(const e of ["Xb","Xc"]){
  const other=e==="Xb"?"c":"b";
  const expected=["Ya","Y"+other,"Yd","a"+other].sort();
  assert.deepEqual(edges.filter(f=>disjoint(e,f)).sort(),expected);
  for(const f of expected){
    if(f==="Ya"||f==="Yd")assert(quota[f]>=1);
    else assert.equal(quota[left(e,f)],2);
    pairs++;
  }
}
function fuse(a,b){const xs=[];for(let k=Math.abs(a-b);k<=a+b;k+=2)xs.push(k);return xs;}
for(let n=8;n<=140;n++){
  const q=Math.floor(n/8);
  for(let de=0;de<=q;de++)for(let ep=0;ep<=q;ep++){
    const spec=[n,n+2*de,n+2*ep],mx=Math.max(de,ep),diff=Math.abs(de-ep);
    const orders=[[0,1,2],[0,2,1],[1,2,0]];
    for(const [i,e] of orders.entries()){
      const vals=fuse(spec[e[0]],spec[e[1]]).filter(k=>
        Math.abs(k-spec[e[2]])<=n&&n<=k+spec[e[2]]&&(k+spec[e[2]]-n)%2===0).map(k=>k/2);
      assert(vals.every(Number.isInteger));
      assert.equal(vals.length,n+1-diff);
      assert.equal(vals[0],i===2?diff:mx);
      assert.equal(vals.at(-1),i===2?n:n+Math.min(de,ep));
      assert.equal(vals.filter(k=>k<=(i===0?q:2*q)).length,(i===0?q-mx:i===1?2*q-mx:2*q-diff)+1);
      intervalEntries+=vals.length;
    }
    const pow={X:n,Y:n,a:n+2*de,b:n,c:n,d:n+2*ep};
    const exponent=e=>(pow[e[0]]+pow[e[1]])/2-q;
    for(const e of ["Xb","Xc"])for(const f of edges)if(f!==e&&!disjoint(e,f)){
      const shared=[...e].find(x=>f.includes(x));assert(exponent(e)+exponent(f)>pow[shared]);pairs++;
    }
    assert.equal(n+1-diff-(q-mx+1)-(2*q-mx+1)-(2*q-diff+1),n-5*q-2+2*mx);
    fibers++;
  }
}
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
function add([a,b],[c,d]){const e=a*d+b*c,f=b*d,g=gcd(e,f);return [e/g,f/g];}
for(let n=64;n<=160;n+=3)for(let d=1;d<=5;d++){
  const stride=Math.max(1,Math.floor(n/(64*d))),i0=Math.ceil(n/32);
  const js=Array.from({length:d+1},(_,i)=>BigInt(i0+i*stride)),xs=js.map(i=>i*(i+1n));
  for(const X of [0n,1n,BigInt(n*(n+1))])for(let p=0;p<=d;p++){
    let val=[0n,1n];
    for(let j=0;j<xs.length;j++){
      let a=xs[j]**BigInt(p),b=1n;
      for(let k=0;k<xs.length;k++)if(k!==j){a*=X-xs[k];b*=xs[j]-xs[k];}
      if(b<0n){a=-a;b=-b;}
      val=add(val,[a,b]);
    }
    assert.equal(val[0],X**BigInt(p)*val[1]);interpolation++;
  }
}
for(let n=2048;n<=50000;n+=173){
  const d=Math.floor(n/2048),q=Math.floor(n/8),js=Array.from({length:d+1},(_,l)=>Math.ceil(n/32)+l*Math.floor(n/(64*d)));
  for(let l=1;l<js.length;l++){
    const xa=BigInt(js[l]*(js[l]+1)),xb=BigInt(js[l-1]*(js[l-1]+1));
    assert((xa-xb)*BigInt(4096*d)>=BigInt(n*(n+1)));assert(js[l]<=n/16&&js[l]<=q);nodes++;
  }
}
const gstar=Math.log(9/7)/4;
for(const frac of [0.4,0.6,0.8,0.9,0.99]){
  const target=frac*gstar;let a=1/16;
  const A=a=>Math.acosh((1+1/64-2*a*a)/(1-1/64));
  while(A(a)/4<=target)a/=2;
  const theta=Math.min(a/16,(A(a)/4-target)/(4*(A(a)+Math.log(32*Math.E/(a*a)))));
  assert(A(a)/4-2*theta*(A(a)+Math.log(32*Math.E/(a*a)))>target);rateCases++;
}
assert(Math.acosh(43/42)/4-2*(Math.acosh(43/42)+Math.log(8192*Math.E))/2048>3/80);
for(let a=2n;a<20n;a++)for(let b=1n;b<a;b++)for(const P of [1n,7n,97n])for(const Q of [2n,5n,193n]){
  const r=a*a-b*b,s=2n*a*b,c=a*a+b*b;
  assert.equal(r*r+s*s,c*c);
  assert.equal((c-r)**2n+s*s,2n*c*(c-r)); // image squared norm over c²
  const numerator=2n*(c-r)*P*Q, denominator=c*(P+Q);
  assert(numerator<=2n*(c-r)*(P<Q?P:Q)*denominator/c);
  weights++;
}
console.log(JSON.stringify({fibers,intervalEntries,pairs,interpolation,nodes,weights,rateCases}));
