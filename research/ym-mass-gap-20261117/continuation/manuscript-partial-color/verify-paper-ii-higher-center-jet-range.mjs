// Higher center-jet recurrence tests. Optional companion tests reuse unchanged earlier verifiers.
const must=(x,m)=>{if(!x)throw Error(m)};
const F=(n,j)=>{let r=1n;for(let i=0;i<j;i++)r*=BigInt(n-i);return r};
const prime=65521,mod=x=>((x%prime)+prime)%prime;
function pow(x,n){let y=1;for(;n;n>>=1,x=mod(x*x))if(n&1)y=mod(x*y);return y}
function rank(rows){
 const es=new Map();
 for(const a of rows){for(let j=0;j<a.length;j++)if(a[j]){if(es.has(j)){const d=a[j],b=es.get(j);for(let k=j;k<a.length;k++)a[k]=mod(a[k]-d*b[k]);}else {const d=pow(a[j],prime-2);for(let k=j;k<a.length;k++)a[k]=mod(a[k]*d);es.set(j,a);break;}}}
 return es.size;
}
let recurrence=0,overdetermined=0,equality=0,integerSlopes=0;
for(let q=1;q<=26;q++){
 for(let delta=0;delta<=Math.min(q,8);delta++){
  const h=3*(q+1),m=4*q+3-delta,p=q-delta;
  for(let j=0;j<=Math.min(delta,5);j++)for(const w of [2*j,2*j+1,2*j+3]){
   const d=Array.from({length:w+1},(_,i)=>F(m+i,h));
   for(let l=0;l<w;l++){must(d[w-l-1]*d[l]*BigInt((m+w-l)*(m+l+1))===d[w-l]*d[l+1]*BigInt((p+w-l)*(p+l+1)),"raw factorial recurrence");recurrence++}
   const cols=2*(j+1);
   const mat=d.map((dl,i)=>Array.from({length:cols},(_,a)=>mod(pow(i,a%(j+1))*Number((a<=j?-d[w-i]:dl)%BigInt(prime)))));
   const r=rank(mat);if(w===2*j){must(r===cols-1,"critical just-determined rational pencils");equality++}
   else{must(r===cols,"all excess jet pencils have full rank");overdetermined++}
  }
  if(q>3*delta){const n=5*q+3-delta,h0=5*q+3-Math.floor((q-1)/3);must(n>=h0&&h0===Math.ceil((14*q+10)/3),"integer slope");integerSlopes++}
 }
}
console.log({recurrence,overdetermined,equality,integerSlopes});
function verifyCompanions(lines,seg,direct){
 must(lines.includes("function test(q,d)")&&seg.includes("function rank(n,q,modes=planes)"),"dependency formats");
 const prep=lines.split("for(let q=0;q<=8;q++)")[0];
 const counts=new Function(prep+"\nreturn [3,4,5,6,7,8].map(q=>[q,test(q,2)]);")();
 must(counts.every(x=>x[1]===0),"finite delta 2 actual necessary system specializes to full column rank");
 const d3=new Function(prep+"\nreturn [4,5,6,7,8,9].map(q=>[q,test(q,3)]);")();
 must(d3.every(x=>x[1]===0),"finite delta 3 actual necessary system specializes to full column rank");
 const original=new Function(seg.split("const cases=")[0]+"\nreturn rank(11,2,planes.filter(([e])=>e!=='01'&&e!=='23'));")();
 must(original.rank===540 && original.ambient===870,"literal original eight-cut lower grade rank");
 const directBody=direct.split("function spec(n,q)")[0];
 const originalMod=new Function(directBody+"\nfunction originalEight(n,q){const J=new Map();for(const [i,j] of E.slice(0,8)){const d=Array(6).fill(n);d[i]=q;d[j]=q;const U=new Map(),b=pow(bracket[i][j],n-q);for(const M of noncrossing(d)){const A=mul(b,bare(M));insert(U,new Map(A));insert(J,A);}check(U.size===dim(d),\"original cut lower attained\");}return {n,q,rankLower:J.size,matchingUpper:8*dim([q,q,n,n,n,n])-12*dim([q,q,q,q,n,n])};}\nreturn originalEight(15,3);")();
 must(originalMod.rankLower===1280&&originalMod.matchingUpper===1280,"original grade (15,3) matching upper and modular lower");
 console.log({delta2:counts,delta3:d3,original,originalMod});
}
if(typeof process==="object"&&process.versions?.node){
 const [fs,crypto]=await Promise.all([import("node:fs/promises"),import("node:crypto")]);
 const names=["verify-paper-ii-two-center-critical-lines.mjs","verify-paper-ii-ten-cut-exact-small-grades.mjs","verify-paper-ii-eight-spoke-relations.mjs"],
 pins=["4fa84db5c1fcb50964dc09eaae87add3380adee4","51a9e916176577663625b1b90847839902474014","15b8582f0aea985f1a4711023d13567f1579b8e5"];
 const files=await Promise.all(names.map(n=>fs.readFile(new URL(n,import.meta.url))));
 for(let i=0;i<files.length;i++){
  const pin=crypto.createHash("sha1").update("blob "+files[i].length+"\0").update(files[i]).digest("hex");
  must(pin===pins[i],"immutable companion blob "+names[i]);
 }
 verifyCompanions(...files.map(f=>f.toString("utf8")));
}
