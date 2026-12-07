// Independent rank of raw coefficient constraints, not constructed syzygies.
const P=65521, mod=x=>((x%P)+P)%P;
function power(a,n){let r=1;while(n){if(n&1)r=mod(r*a);a=mod(a*a);n>>=1;}return r;}
const choose=(n,k)=>{let z=1;if(n<k)return 0;for(let i=1;i<=k;i++)z=mod(mod(z*(n+1-i))*power(i,P-2));return z;};
function rank(rows,n){
 let r=0;for(let j=0;j<n;j++){
  let k=r;while(k<rows.length && !rows[k][j])k++;if(k===rows.length)continue;
  [rows[k],rows[r]]=[rows[r],rows[k]];const f=rows[r],v=power(f[j],P-2);
  for(let c=j;c<n;c++)f[c]=mod(v*f[c]);
  for(let i=r+1;i<rows.length;i++){const a=rows[i],w=a[j];if(w)for(let c=j;c<n;c++)a[c]=mod(a[c]-w*f[c]);}
  r++;
 }return r;
}
function points(q){return Array.from({length:q+1},(_,u)=>Array.from({length:q+1-u},(_,v)=>[u,v])).flat();}
let tests=0, cols=0;
for(let q=1;q<=6;q++)for(let s=0;s<=Math.min(2,q);s++)for(let d=0;d<=3;d++){
 const S=points(q), L=q+s+1, a=9*q+20,c=8*q+17;
 const all=[];for(let k=0;k<=d;k++)for(let j=0;j<2;j++)
  for(const [u,v] of [...S,...S.map(([u,v])=>[a-k-u,c+k-v])])all.push([k,j,u,v]);
 const n=all.length, R=new Map(), add=(key,z,v)=>{if(!v)return;if(!R.has(key))R.set(key,new Int32Array(n));const r=R.get(key);r[z]=mod(r[z]+v);};
 for(const [z,[k,j,u,v]] of all.entries()){
  for(const [p,r] of points(L-1))add('jet:'+k+':'+j+':'+p+':'+r,z,mod(choose(u,p)*choose(v,r)));
  // Common W denominator: j=0 multiplies (1-X)+(1-Y)W; j=1 multiplies 1-X.
  const row=(n,u,v,w)=>add('image:'+n+':'+u+':'+v,z,w);
  row(k,u,v,1);row(k,u+1,v,-1);
  if(!j){row(k+1,u,v,1);row(k+1,u,v+1,-1);}
 }
 const ker=n-rank([...R.values()],n), expected=d*(q-s)*(q-s+1)/2;
 if(ker!==expected)throw Error(JSON.stringify({q,s,d,ker,expected}));
 tests++;cols+=n;
}
console.log(JSON.stringify({tests,cols}));
