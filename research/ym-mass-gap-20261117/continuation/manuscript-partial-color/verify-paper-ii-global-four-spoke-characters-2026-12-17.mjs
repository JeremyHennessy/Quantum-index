import assert from 'node:assert/strict';
const M=1009, mk=(a)=>((a%M)+M)%M, pow=(a,n)=>{let b=1;while(n){if(n%2)b=mk(b*a);a=mk(a*a);n=Math.floor(n/2);}return b;};
const es=[[0,2],[1,2],[0,3],[1,3]], pairs=[[0,3],[1,2],[2,3]];
function* indices(ds,w,pre=[]) {
 if(ds.some(x=>x<0)||w<0)return;
 if(!ds.length){if(!w)yield pre;return;}
 for(let x=Math.max(0,w-ds.slice(1).reduce((a,b)=>a+b,0));x<=Math.min(w,ds[0]);x++)yield*indices(ds.slice(1),w-x,[...pre,x]);
}
const sum=a=>a.reduce((x,y)=>x+y,0);
function cols(ds,ex,w){
 const rows=[...indices(ds,w)], ix=new Map(rows.map((r,i)=>[r.join(),i])),out=[];
 for(let e=0;e<4;e++){
  const p=ex[e],[a,b]=es[e], rem=ds.map((d,i)=>d-p*+(i===a||i===b));
  for(const t of indices(rem,w-p)) {
   const row=new Uint16Array(rows.length);let bcoef=1;
   for(let k=0;k<=p;k++){const at=t.slice();at[a]+=k;at[b]+=p-k;row[ix.get(at.join())]=mk((k%2?-1:1)*bcoef);bcoef=bcoef*(p-k)/(k+1);}
   out.push(row);
  }
 }
 return {rows,out};
}
function rr(cols){
 const piv=new Map();
 for(const a of cols)for(let j=0;j<a.length;j++)if(a[j]){
  const b=piv.get(j),k=a[j];
  if(b){for(let i=j;i<a.length;i++)a[i]=mk(a[i]-k*b[i]);}
  else {const q=pow(k,M-2);for(let i=j;i<a.length;i++)a[i]=mk(a[i]*q);piv.set(j,a);break;}
 }
 return piv.size;
}
function formula(ds,ex,w){
 function c(ls){
  const de=ds.slice();let shift=0;for(const k of ls){shift+=ex[k];for(const i of es[k])de[i]-=ex[k];}
  return [...indices(de,w-shift)].length;
 }
 return c([])-es.reduce((v,_,i)=>v+c([i]),0)+pairs.reduce((v,p)=>v+c(p),0);
}
let cases=0, chars=0, checks=0, asym=0, genuine=0;
for(let A=2;A<=5;A++)for(let B=2;B<=5;B++)
 for(let m=1;m<=A;m++)for(let n=1;n<=B;n++){
  const p=Math.min(A,Math.max(1,A+1-m+(B%2))),q=Math.min(B,Math.max(1,B+1-n+(A%2)));
  if(A>=m+p||B>=n+q)continue;
  for(let h=0;h<Math.min(4,m+n-Math.max(A-p+1,B-q+1));h++) for(let v=0;v<=6;v++){
   if((A+B+h+v)%3===0)continue;
   const ds=[A,B,h,v],ex=[m,n,p,q];cases++;if(A!==B||m!==n||p!==q)asym++;
   for(let w=0;w<=Math.floor(sum(ds)/2);w++){
    const {rows,out}=cols(ds,ex,w);
    const a=rows.length-rr(out);
    assert.equal(a,formula(ds,ex,w));checks++;chars++;if(w>=p&&out.length&&a<rows.length)genuine++;
   }
  }
 }
const bad=[];for(let a=2;a<=5;a++)for(let b=2;b<=5;b++)for(let h=1;h<=4;h++)for(let v=1;v<=6;v++){
 if(a>=4||b>=4||h<4-Math.max(a-1,b-1))continue;const ds=[a,b,h,v],ex=[2,2,2,2],w=Math.floor(sum(ds)/2),z=cols(ds,ex,w);
 const r=z.rows.length-rr(z.out),f=formula(ds,ex,w);
 if(r!==f)bad.push({ds,w,r,f});
}
assert(bad.length>=1);checks++;
console.log(JSON.stringify({cases,chars,asym,genuine,checks,bad:bad.slice(0,8),badCount:bad.length}));
const ab=x=>x<0n?-x:x;
function gcd(a,b){a=ab(a);b=ab(b);while(b){[a,b]=[b,a%b];}return a;}
function integerRank(raw){
 const piv=new Map();
 for(const row of raw){
  const a=[...row].map(x=>BigInt(x>M/2?x-M:x));
  for(let j=0;j<a.length;j++)if(a[j]){
   if(piv.has(j)){const b=piv.get(j),u=b[j],v=a[j];let g=0n;for(let k=j;k<a.length;k++){a[k]=a[k]*u-v*b[k];g=gcd(g,a[k]);}if(g>1n)for(let k=j;k<a.length;k++)a[k]/=g;}
   else {piv.set(j,a);break;}
  }
 } return piv.size;
}
const edgeCase=[2,2,3,3], ex=[2,2,2,2];
let actual=[], naive=[];
for(const w of [5,4,3]){const q=cols(edgeCase,ex,w);actual.push(q.rows.length-integerRank(q.out));naive.push(formula(edgeCase,ex,w));}
assert.deepEqual(actual.slice(0,2),[9,8]);assert.deepEqual(naive.slice(0,2),[8,7]);checks+=2;
console.log(JSON.stringify({checks,actual,naive}));
const invCase=[2,3,5,2],q0=cols(invCase,ex,6),q2=cols(invCase,ex,5);
assert.equal(q0.rows.length-integerRank(q0.out),6);
assert.equal(q2.rows.length-integerRank(q2.out),6);
assert.equal(formula(invCase,ex,6),2);
assert.equal(formula(invCase,ex,5),3);
checks+=4;
console.log(JSON.stringify({finalChecks:checks}));
function inv(degs){
 const D=sum(degs);if(degs.some(d=>d<0)||D%2)return 0;
 let a=[1];for(const d of degs){const z=Array(a.length+d).fill(0);for(let j=0;j<a.length;j++)for(let k=0;k<=d;k++)z[j+k]+=a[j];a=z;}
 return (a[D/2]??0)-(a[D/2-1]??0);
}
function invC(ds,ex,spectator){
 const term=(ids)=>{const d=ds.slice();for(const i of ids)for(const j of es[i])d[j]-=ex[i];return inv(spectator===null?d:[...d,spectator]);};
 return term([])-es.reduce((a,_,i)=>a+term([i]),0)+pairs.reduce((a,x)=>a+term(x),0);
}
let kcases=0;
for(let N=8;N<=24;N++)for(let eps=0;eps<=Math.floor(N/8);eps++){
 const m=N-Math.floor(N/8),p=m+eps;
 for(let v=p;v<=2*p+1;v+=2)for(let u=1;u<=26;u+=2) {
  const F=invC([N,N,N,v-1],[m,m,p,p],u-1)-invC([N,N,N,v],[m,m,p,p],u)+invC([N,N,N,u+v],[m,m,p,p],null);
  const expected=v<2*p?inv([N-p,N-p,N,u+v-2*p]):0;
  assert.equal(F,expected);kcases++;
 }
}
assert.equal(inv([1,1,8,6]),1);
assert.equal(inv([1,1,8,8]),2);
console.log(JSON.stringify({allChecks:checks+kcases+2,kcases}));
