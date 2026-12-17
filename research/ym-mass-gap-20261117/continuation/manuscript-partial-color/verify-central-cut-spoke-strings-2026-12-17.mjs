// Independent modular quotient replay at small m; proof uses characteristic-zero Lefschetz and tensor structure.
const p=101, mod=x=>((x%p)+p)%p;
function inv(a){let q=1;for(let k=p-2;k;k>>=1,a=mod(a*a))if(k&1)q=mod(q*a);return q;}
function choose(n,k){let b=1;for(let i=1;i<=k;i++)b=b*(n-i+1)/i;return b;}
function words(m){const w=[];for(let a=0;a<m;a++)for(let b=0;b<m;b++)for(let c=0;c<m;c++)for(let d=0;d<m;d++)w.push([a,b,c,d]);return w;}
let checks=0;
function ck(x){if(!x)throw Error('check '+checks);checks++;}
for(let m=2;m<=5;m++){
 const w=words(m),sum=w=>w.reduce((a,b)=>a+b,0),key=w=>w.reduce((a,x,i)=>a+x*m**i,0);
 for(let d=0;d<=4*(m-1)+1;d++){
  const basis=w.filter(v=>sum(v)<=d), mul=w.filter(v=>sum(v)<=d-m), cols=[];
  for(let j=0;j<4;j++)for(const v of mul){
   const col=new Map;
   for(let k=0;k<=m;k++)if(v[j]+k<m){const u=v.slice();u[j]+=k;col.set(key(u),mod(choose(m,k)*(-1)**(m-k)));}
   cols.push(col);
  }
  function rank(cs,P=new Map){for(const c of cs){const m=new Map(c);while(m.size){
   const i=Math.max(...m.keys()),value=m.get(i),q=P.get(i);
   if(!q){const r=inv(value);for(const [k,v]of m)m.set(k,mod(v*r));P.set(i,m);break;}
   for(const [k,v]of q){const z=mod((m.get(k)||0)-value*v);if(z)m.set(k,z);else m.delete(k);}
  }}return P;}
  const P=rank(cols), actual=basis.length-P.size;
  const predicted=w.filter(v=>{const i=d-sum(v);return i>=0&&i<2*m-1-2*Math.max(...v);}).length;
  ck(actual===predicted);
  for(const r of [1,m,2*m-2,2*m-1]){
   const P2=rank(basis.filter(v=>sum(v)<=d-r).map(v=>new Map([[key(v),1]])),new Map(P));
   const df=P2.size-P.size;
   const coeff=w.filter(v=>{const i=d-sum(v);return i>=r&&i<2*m-1-2*Math.max(...v);}).length;
   ck(df===coeff);
   if(r===m&&d>2*m-2+2*Math.floor((m-2)/2))ck(df===0);
  }
 }
}
console.log('PASS '+checks+' exact modular checks');
