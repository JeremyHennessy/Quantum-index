{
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
function product(a,b){
 const out=new Map();
 for(const [g,c] of a)for(const [h,d] of b)out.set(g+h,mod((out.get(g+h)??0)+c*d));
 return out;
}
const X=4096,Y=64,W=1;
function pow(poly,n){let out=new Map([[0,1]]);for(let k=0;k<n;k++)out=product(out,poly);return out;}
const U=new Map([[0,1],[X,-1]]), V=new Map([[0,1],[Y,-1]]), L=new Map([[X,1],[Y,-1]]), D=new Map([[0,1],[X,-1],[W,1],[Y+W,-1]]), R=new Map([[0,1],[W,1]]);
let cases=0,columns=0;for(let J=2;J<=5;J++){
for(let q=1;q<=2;q++)for(let s of [...new Set([0,1,q])])for(let T=0;T<=2;T++)
for(let z=0;z<=1;z++){
 const S=points(q), l=q+s+1,a=q+2+z,c=q+1+2*z,all=[];
 for(let t=0;t<=T;t++)for(let k=0;k<=1;k++)for(let j=0;j<=J;j++)
  for(const [u,v] of [...S,...S.map(([u,v])=>[a-k-u,c+k-v])])all.push([t,k,j,u,v]);
 const n=all.length,mat=new Map(),add=(k,z,x)=>{if(!x)return;if(!mat.has(k))mat.set(k,new Int32Array(n));mat.get(k)[z]=mod(mat.get(k)[z]+x);};
 const polys=[];
 for(let t=0;t<=T;t++)polys[t]=Array.from({length:J+1},(_,j)=>product(product(pow(L,t),pow(U,j)),product(pow(R,T-t),pow(D,T+J-t-j))));
 for(const [z,[t,k,j,u,v]] of all.entries()){
  for(const [p,r] of points(l-1))add("j:"+t+":"+k+":"+j+":"+p+":"+r,z,mod(choose(u,p)*choose(v,r)));
  for(const [e,w] of polys[t][j])add("i:"+(e+u*X+v*Y+t+k),z,w);
 }
 const ker=n-rank([...mat.values()],n),expected=J*(2*T+1)*(q-s)*(q-s+1)/2;
 if(ker!==expected)console.log({J,q,s,T,z,ker,expected}); cases++;columns+=n;
}
}console.log(JSON.stringify({cases,columns}));

}
{
function points(n){const a=[];for(let i=0;i<=n;i++)for(let j=0;j<=n-i;j++)a.push([i,j]);return a;}
function C(n,k){let c=1n;if(n<k)return 0n;for(let i=1;i<=k;i++)c=c*BigInt(n+1-i)/BigInt(i);return c;}
function rank(A,n){let r=0,prev=1n;for(let j=0;j<n;j++){
 let z=r;while(z<A.length && A[z][j]===0n)z++;if(z===A.length)continue;
 [A[z],A[r]]=[A[r],A[z]];let p=A[r][j];
 for(let i=r+1;i<A.length;i++){let a=A[i],w=a[j];for(let k=j+1;k<n;k++){let v=p*a[k]-w*A[r][k];if(v%prev!==0n)throw Error('Bareiss nonintegral');a[k]=v/prev;}a[j]=0n;}
 prev=p;r++;
 }return r;}
function fixture(q,s,a,c,expected){
 const P=points(q),sup=k=>[...P,...P.map(([x,y])=>[a-k-x,c+k-y])],cols=[];
 for(const [i,j] of points(a+c)) {if(i<a&&j<=c+1)cols.push(['f',0,i,j]);if(i<=a&&j<=c)cols.push(['g',0,i,j]);}
 for(let e=0;e<3;e++)for(let k=0;k<2;k++)for(const [i,j] of sup(k))cols.push([e,k,i,j]);
 const n=cols.length,mat=new Map(),add=(key,k,v)=>{if(v===0n)return;if(!mat.has(key))mat.set(key,Array(n).fill(0n));mat.get(key)[k]+=v;};
 function w(eq,z,i,j,v,isU){add('p:'+eq+':'+i+':'+j,z,v);add('p:'+eq+':'+(i+(isU?1:0))+':'+(j+(isU?0:1)),z,-v);}
 for(const [z,[e,k,i,j]] of cols.entries()){
 if(e==='f'){w(0,z,i,j,1n,true);w(2,z,i,j,1n,false);continue;}
 if(e==='g'){w(1,z,i,j,1n,false);w(2,z,i,j,-1n,true);continue;}
 w(e,z,i,j,-1n,k===1);
 for(const [p,r] of points(q+s))add('j:'+e+':'+k+':'+p+':'+r,z,C(i,p)*C(j,r));
 }
 const nullity=n-rank([...mat.values()],n), h=(q-s)*(q-s+1)/2, I=nullity-5*h;
 if(I!==expected)throw Error(JSON.stringify({q,s,a,c,n,nullity,I,expected}));
 return {q,s,a,c,n,nullity,I};
}
console.log([fixture(2,0,4,3,1),fixture(2,0,5,5,0)]);

}
