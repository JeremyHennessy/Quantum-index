import fs from "node:fs";
const sources=[new URL("./source-whole.mjs",import.meta.url),new URL("./source-alternate.mjs",import.meta.url)];
function getEngine(file){
 let s=fs.readFileSync(file,"utf8").split('const [, , qArg=')[0];
 s=s.replace(file.href.includes("whole")?"return {strong,full};":"return {full};",file.href.includes("whole")?"return {strong,full,rank};":"return {full,rank};");
 return new Function(s+"\nreturn run;")();
}
const run1=getEngine(sources[0]),run2=getEngine(sources[1]);
let seed=1815;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
function ref(cols,p){
 let P=BigInt(p), piv=new Map;
 const mod=x=>((x%P)+P)%P;
 const inv=x=>{let e=P-2n,y=1n;while(e){if(e&1n)y=y*x%P;x=x*x%P;e>>=1n}return y};
 for(let src of cols){let c=new Map([...src].map(([k,v])=>[k,BigInt(v)]).filter(([k,v])=>v));
 while(c.size){let k=Math.max(...c.keys()),v=c.get(k);
 if(!piv.has(k)){let z=inv(v);for(let [j,w] of c)c.set(j,w*z%P);piv.set(k,c);break}
 for(let [j,w] of piv.get(k)){let z=mod((c.get(j)||0n)-v*w);if(z)c.set(j,z);else c.delete(j)}
 }}
 return piv.size;
}
const key=(mask,a,b,c,d)=>mask*64**4+a+64*b+64**2*c+64**3*d;
for(let p of [10007,65521,32749]){
 for(let trial=0;trial<4;trial++){
   let rows=[];
   for(let mask of [1,1023,2047]){
       let deg=22+mask%5, seen=new Set;
       while(seen.size<36){
         let a=rnd(deg+1),b=rnd(deg-a+1),c=rnd(deg-a-b+1),d=deg-a-b-c;
         seen.add(key(mask,a,b,c,d));
       }
       rows.push(...seen);
   }
   let cols=[];
   for(let i=0;i<95;i++){
      let c=new Map;for(let j=0;j<1+rnd(16);j++)c.set(rows[rnd(rows.length)],p-1-rnd(Math.min(13000,p-1)));
      cols.push(c);
   }
   // Add guaranteed dependencies, zero columns and high-bit coefficients
   for(let i=0;i<30;i++){
      let c=new Map(),a=cols[rnd(95)],b=cols[rnd(95)],z=p-1-rnd(1000);
      for(let [k,v] of a)c.set(k,v);
      for(let [k,v] of b){let w=((c.get(k)||0)+z*v)%p;if(w)c.set(k,w);else c.delete(k)}
      cols.push(c);
   }
   cols.push(new Map);
   let exact=ref(cols,p);
   if(p!==32749){let got=run1(p,false,false).rank(cols);if(got!==exact)throw Error("whole mismatch "+[p,trial,got,exact]);}
   let alt=run2(p).rank(cols);if(alt!==exact)throw Error("alternate mismatch "+[p,trial,alt,exact]);
   console.log('prime',p,'trial',trial,'columns',cols.length,'reference rank',exact,'actual source engines PASS');
 }
}
