import assert from "node:assert/strict";
export function verify(assert) {
 const p=65521n,mod=x=>(x%p+p)%p;
 const pow=(a,n)=>{let y=1n;a=mod(a);for(;n;n=Math.floor(n/2),a=a*a%p)if(n%2)y=y*a%p;return y;};
 const inv=a=>{assert(mod(a)!==0n);return pow(a,Number(p-2n));};
 const bin=Array.from({length:70},(_,n)=>Array(n+1).fill(1n));
 for(let n=2;n<bin.length;n++)for(let i=1;i<n;i++)bin[n][i]=(bin[n-1][i-1]+bin[n-1][i])%p;
 const choose=(n,k)=>k<0||k>n?0n:bin[n][k];
 const sign=i=>i%2?-1n:1n;
 const rank=(a)=>{
  a=a.map(r=>r.slice());let r=0;
  for(let j=0;j<a[0].length&&r<a.length;j++){
   const k=a.findIndex((u,i)=>i>=r&&mod(u[j])!==0n);if(k<0)continue;
   [a[r],a[k]]=[a[k],a[r]];const f=inv(a[r][j]);for(let m=j;m<a[r].length;m++)a[r][m]=mod(a[r][m]*f);
   for(let m=r+1;m<a.length;m++){const f=mod(a[m][j]);for(let c=j;c<a[m].length;c++)a[m][c]=mod(a[m][c]-f*a[r][c]);}
   r++;
  }
  return r;
 };
 const fib=(n,s,t)=>rank(Array.from({length:n+1},(_,i)=>s.flatMap((v,j)=>
   Array.from({length:v},(_,r)=>choose(n-r,i-r)*pow(t[j],i-r<0?0:i-r)%p))));
 const compositions=(k,sum,f,a=[])=>{
  if(k===1){if(sum>0)f([...a,sum]);return;}
  for(let i=1;i<=sum-k+1;i++)compositions(k-1,sum-i,f,[...a,i]);
 };
 // Direct cancelled homogeneous residue, as a polynomial specialized at the affine leaf coordinates.
 function cleared(s,t,j,X,Y) {
  const k=s.length,n=s.reduce((a,b)=>a+b,0)-2,other=[...s.keys()].filter(i=>i!==j);let total=0n;
  const D=Array(k).fill(0);
  function take(i,left,coef){
   if(i<other.length){const h=other[i];for(let a=0;a<=left;a++){D[h]=s[h]+a;take(i+1,left-a,mod(coef*sign(a)*choose(s[h]+a-1,a)));}return;}
   const r=left;let term=mod(coef*choose(n,r)*pow(X,r)*pow(X*t[j]-Y,n-r));
   for(let u=0;u<k;u++)for(let v=u+1;v<k;v++){
    const exp=s[u]+s[v]-1-(u===j?D[v]:(v===j?D[u]:0));
    assert(exp>=0);
    if(u===j)term=mod(term*sign(D[v]));
    term=mod(term*pow(t[v]-t[u],exp));
   }
   total=mod(total+term);
  }
  take(0,s[j]-1,1n);return total;
 }
 function direct(s,t,j,X,Y){
  const k=s.length,n=s.reduce((a,b)=>a+b,0)-2,r=s[j]-1;
  let a=Array.from({length:r+1},(_,q)=>mod(choose(n,q)*pow(X,q)*pow(X*t[j]-Y,n-q)));
  for(let h=0;h<k;h++)if(h!==j){
   const g=inv(t[j]-t[h]);
   const b=Array.from({length:r+1},(_,q)=>mod(sign(q)*choose(s[h]+q-1,q)*pow(g,s[h]+q)));
   a=a.map((_,q)=>mod(a.slice(0,q+1).reduce((v,u,i)=>v+u*b[q-i],0n)));
  }
  let D=1n;
  for(let x=0;x<k;x++)for(let y=x+1;y<k;y++)D=mod(D*pow(t[y]-t[x],s[x]+s[y]-1));
  return mod(D*a[r]);
 }
 let ranks=0,relations=0,coefficients=0,collisions=0,degreeCases=0;
 const sites=[1n,3n,8n,13n,21n];
 for(let k=2;k<=5;k++)for(let n=k-1;n<=18;n++)for(const off of [-1,0,1,2]){
  const s=Array(k).fill(Math.floor((n+1+off)/k));for(let i=0;i<(n+1+off)%k;i++)s[i]++;
  if(s.some(x=>x<1||x>n+1))continue;
  assert.equal(fib(n,s,sites.slice(0,k)),Math.min(n+1,s.reduce((x,y)=>x+y,0)));ranks++;
 }
 for(let k=2;k<=5;k++)for(let n=k-2;n<=10;n++){
  let index=0;
  compositions(k,n+2,s=>{
   if((index++%5)!==0&&n>6)return;
   const t=sites.slice(0,k);
   for(let i=0;i<k;i++){
    let deg=-s[i];for(let j=0;j<k;j++)if(i!==j)deg+=s[i]+s[j]-1;
    assert.equal(deg,n+(k-3)*(s[i]-1));degreeCases++;
   }
   for(const [X,Y] of [[2n,-3n],[4n,7n],[0n,1n]]){
    const values=s.map((_,j)=>{const a=cleared(s,t,j,X,Y);assert.equal(a,direct(s,t,j,X,Y));coefficients++;return a;});
    assert.equal(mod(values.reduce((a,b)=>a+b,0n)),0n);relations++;
   }
   for(let a=0;a<k;a++)for(let b=a+1;b<k;b++){
    const tt=t.slice();tt[b]=tt[a];
    const A=cleared(s,tt,a,2n,-3n),B=cleared(s,tt,b,2n,-3n);
    assert(A!==0n&&B!==0n);assert.equal(mod(A+B),0n);collisions++;
   }
  });
 }
 return {ranks,relations,coefficients,collisions,degreeCases};
}
console.log(JSON.stringify(verify(assert),null,2));
