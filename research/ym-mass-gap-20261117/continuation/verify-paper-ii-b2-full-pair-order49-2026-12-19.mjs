import fs from "node:fs";
const data=JSON.parse(fs.readFileSync(new URL("./paper-ii-b2-literal-central-relations-2026-12-19.json",import.meta.url),"utf8"));
const external=JSON.parse(fs.readFileSync(new URL("./paper-ii-b2-full-pair-order49-2026-12-19.json",import.meta.url),"utf8"));
const labels=[0,1,2,3,4,5],pow=labels.map(i=>9**i), EDGES=[[0,1],[2,3],[2,4],...labels.slice(2).flatMap(i=>[[0,i],[1,i]])];
EDGES.push([2,5],[3,4],[3,5],[4,5]);
const check=(b,msg)=>{if(!b)throw Error(msg)};
const decode=k=>labels.map(i=>Math.floor(k/pow[i])%9);
const encode=t=>t.reduce((a,x,i)=>a+x*pow[i],0);
const parse=s=>[...s].map(Number);
function allowed(t,ds){
 if(t.length!==6||t.some((v,i)=>!Number.isInteger(v)||v<0||v>ds[i]))return false;
 let A=0,B=0;
 for(let i=0;i<6;i++){B+=ds[i]-t[i];if(B>A)return false;A+=t[i];}
 return A===B;
}
function sourceTable(ds){
 const t=[], out=[];
 function v(i){
  if(i===6){if(allowed(t,ds))out.push(t.join(""));return;}
  for(let x=0;x<=ds[i];x++){t.push(x);v(i+1);t.pop();}
 }
 v(0);return out;
}
function add(a,i,d){
 const v=(a.get(i)||0)+d;
 check(Number.isSafeInteger(v),"coefficient overflow");
 if(v)a.set(i,v);else a.delete(i);
}
function multiply(a,b,c){
 check(b<c,"bracket not increasing");
 const p=new Map();
 for(const [i,v] of a){add(p,i+pow[b],v);add(p,i+pow[c],-v);}
 return p;
}
const perm=(k,swapX,swapY)=>{
 const t=decode(k);
 if(swapX)[t[0],t[1]]=[t[1],t[0]];
 if(swapY)[t[3],t[4]]=[t[4],t[3]];
 return encode(t);
};
function expand(edge,label,y){
 const [u,v]=EDGES[edge], d=labels.map(i=>i===u||i===v?1:8), t=parse(label);
 check(allowed(t,d),"bad source tableau: "+label);
 const top=[],bottom=[];
 for(let i=0;i<6;i++){for(let j=0;j<t[i];j++)top.push(i);for(let j=t[i];j<d[i];j++)bottom.push(i);}
 let a=new Map([[0,1]]);
 for(let i=0;i<top.length;i++)a=multiply(a,top[i],bottom[i]);
 for(let i=0;i<7;i++)a=multiply(a,u,v);
 const b=new Map();
 for(const [k,v0] of a){
  add(b,k,v0);add(b,perm(k,true,false),-v0);
  add(b,perm(k,false,true),y*v0);add(b,perm(k,true,true),-y*v0);
 }
 return b;
}
function evalDual(A,f,q=49){
 let a=0;
 for(const [k,c] of f)a=(a+(A.get(k)||0)*c)%q;
 return (a+q)%q;
}
function divide(A,k){
 const a=new Map();
 for(const [j,c] of A){check(c%k===0,"nonintegral coefficient at "+j);a.set(j,c/k);}
 return a;
}
const out=[];
for(const {y,terms,dual} of data){
 const f=new Map();
 for(const [label,c] of dual){
  const t=parse(label);check(allowed(t,Array(6).fill(8)),"bad ambient dual label");
  const k=encode(t);check(!f.has(k),"duplicate dual coefficient");f.set(k,c);
 }
 const d=external.find(x=>x.y===y).detectors.map(x=>({...x,f:new Map(x.terms.map(([label,c])=>{const t=parse(label);check(allowed(t,Array(6).fill(8)),"bad full dual label");return [encode(t),c];}))}));
 check(d.length===2&&d[0].modulus===7&&d[0].multiple===1&&d[1].modulus===49&&d[1].multiple===7,"wrong detector scope");
 const used=new Map();
 for(const [edge,lab,c] of terms){
  check(c!==0&&Math.abs(c)<=24&&!used.has(edge+":"+lab),"noncanonical relation coefficient");
  used.set(edge+":"+lab,c);
 }
 const J=new Map(), C=new Map();let n=0;
 for(const [i,[a,b]] of EDGES.entries())for(const top of sourceTable(labels.map(j=>j===a||j===b?1:8))){
  const p=expand(i,top,y), k=used.get(i+":"+top);
  if(i<11)check(evalDual(p,f)===0,"old dual failed on old column");
  for(const {f,modulus} of d)check(evalDual(p,f,modulus)===0,"extended dual failed a literal column");n++;
  if(!k)continue;
  for(const [j,v] of p)add(i===0?C:J,j,v*k);
  if(i===0)check(k%7===0,"central coefficient not divisible by seven");
  used.delete(i+":"+top);
 }
 check(n===495&&!used.size,"wrong source enumeration");
 const R=new Map(J);for(const [i,v] of C)add(R,i,v);
 const W=divide(R,49), bottom=divide(R,7), jBottom=divide(J,7);
 const v=d.map(({f,multiple,modulus,value})=>{const z=evalDual(multiple===1?W:bottom,f,modulus);check(z===value&&z!==0,"full dual target failed");return z;});
 const dualBottom=evalDual(bottom,f);
 check(dualBottom!==0&&dualBottom%7===0,"bottom not detected");
 check(evalDual(W,f)%7!==0,"top not detected modulo seven");
 check(evalDual(jBottom,f)===dualBottom,"earlier class is not the same bottom");
 for(const [i,z] of R){
  check(R.get(perm(i,true,false))===-z,"wrong central character");
  check(R.get(perm(i,false,true))===y*z,"wrong y character");
 }
 out.push({y,terms:terms.length,central:terms.filter(x=>x[0]===0).length,dualTerms:f.size,checkedSourcePolynomials:n,fullMonomials:R.size,dualBottom,newFullValues:v});
}
console.log(JSON.stringify(out));
