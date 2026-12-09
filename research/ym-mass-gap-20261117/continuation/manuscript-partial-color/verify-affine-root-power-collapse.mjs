// Independent modular Macaulay ranks for uniform A5 root-power quotient.
// The theorem itself uses characteristic-zero inverse systems and star geometry.
const P=1009,N=5;
const ok=(x,s)=>{if(!x)throw Error(s)};
const norm=x=>((x%P)+P)%P;
const pow=(a,n)=>{let r=1;for(;n;n>>=1,a=a*a%P)if(n&1)r=r*a%P;return r};
const choose=(a,b)=>{let r=1;for(let i=1;i<=b;i++)r=r*(a-i+1)/i;return r};
function comps(n,k,m=Infinity){
 if(k===1)return n<=m?[[n]]:[];
 if(n<0)return [];
 return Array.from({length:Math.min(n,m)+1},(_,j)=>comps(n-j,k-1,m).map(a=>[j,...a])).flat();
}
function codim(a,d){
 // quotient by five independent a-th powers first.
 const basis=comps(d,N,a-1),id=new Map(basis.map((v,i)=>[v.join(','),i]));
 const pr=new Map();let count=0;
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)for(const e of comps(d-a,N,a-1)){
  const v=new Int32Array(basis.length);
  for(let k=0;k<=a;k++){
   const m=[...e];m[i]+=a-k;m[j]+=k;
   if(m[i]>=a||m[j]>=a)continue;
   const ind=id.get(m.join(','));
   ok(ind!==undefined,"valid monomial");
   v[ind]=norm((k%2?-1:1)*choose(a,k));
  }
  for(let h=0;h<v.length;h++){
   if(!v[h])continue;const p=pr.get(h);
   if(!p){const f=pow(v[h],P-2);for(let k=h;k<v.length;k++)v[k]=v[k]*f%P;pr.set(h,v);break}
   const x=v[h];for(let k=h;k<v.length;k++)v[k]=norm(v[k]-x*p[k]);
  }
  count++;
 }
 return {dim:basis.length-pr.size,rank:pr.size,columns:count,basis:basis.length};
}
function alpha(m){if(m<=0)return 0;const q=Math.floor((m-1)/4),r=m-4*q;return 6*(q+1)-4+r}
function allowed(a,d){return alpha(d-a+1)<=d}
let threshold=0,evals=0,columns=0,explicit=0;const table=[];
for(let a=1;a<=12;a++){
 const top=a%2?3*(a-1):3*(a-1)-2;
 for(let d=0;d<=3*a+10;d++){ok(allowed(a,d)===(d<=top),"algebraic threshold from alpha");threshold++}
 if(a<=6){
  const x=codim(a,top),y=codim(a,top+1);
  ok(x.dim===(a%2?1:5)&&y.dim===0,"independent modular top and next grade");
  columns+=x.columns+y.columns;evals+=2;table.push([a,top,x.dim,y.dim])
 }
 const m=top-a+1,k=Math.floor((a-1)/2);
 const monomials=a%2?[[k,k,k,k,k,k]]:Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>k+(i===j?1:0)));
 for(const e of monomials){
  ok(e.reduce((s,x)=>s+x,0)===top,"top witness degree");
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){ok(e.reduce((s,x)=>s+x,0)-e[i]-e[j]>=m,"fat point exponent");explicit++}
 }
}
let grades=0;
for(let n=1;n<=400;n++)for(let q=0;q<=Math.floor(n/2);q++){const a=n-q;ok(!allowed(a,3*n),"relaxed quotient zero at every physical grade");grades++}
console.log(JSON.stringify({threshold,evals,columns,explicit,grades,table}));
