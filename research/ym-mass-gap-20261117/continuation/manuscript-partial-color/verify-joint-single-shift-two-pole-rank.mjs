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
let cases=0,columns=0;
for(let q=1;q<=4;q++)for(let s=0;s<=Math.min(q,2);s++)for(let T=0;T<=3;T++)for(let J=0;J<=4;J++){
 if((T===3&&J<2)||(J===4&&T===0))continue;
 const S=points(q), l=q+s+1,a=3*q+5,c=2*q+6, all=[];
 for(let t=0;t<=T;t++)for(let j=0;j<=J;j++)
  for(const [u,v] of [...S,...S.map(([u,v])=>[a-u,c-v])])all.push([t,j,u,v]);
 const n=all.length,mat=new Map(), add=(k,z,x)=>{if(!x)return;if(!mat.has(k))mat.set(k,new Int32Array(n));mat.get(k)[z]=mod(mat.get(k)[z]+x);};
 const polys=new Map();
 for(let t=0;t<=T;t++)for(let j=0;j<=J;j++)
  polys.set(t+":"+j,product(product(pow(L,t),pow(U,j)),product(pow(R,T-t),pow(D,T+J-t-j))));
 for(const [z,[t,j,u,v]] of all.entries()){
  for(const [p,r] of points(l-1))add("j:"+t+":"+j+":"+p+":"+r,z,mod(choose(u,p)*choose(v,r)));
  for(const [e,w] of polys.get(t+":"+j))add("i:"+(e+u*X+v*Y+t),z,w);
 }
 const ker=n-rank([...mat.values()],n),expected=T*Math.max(J-1,0)*(q-s)*(q-s-1)/2;
 if(ker!==expected)throw Error(JSON.stringify({q,s,T,J,ker,expected})); cases++;columns+=n;
}
console.log(JSON.stringify({cases,columns}));
let uCases=0;
const bfun=k=>k<0?0:(k+1)*(k+2)/2;
for(let q=1;q<=9;q++)for(let z=0;z<=2;z++)for(let r=0;r<=2*q;r++){
 const a=q+z,c=q+2*z+1;
 const nodes=[...points(q-1),...(q>1?points(q-2).map(([i,j])=>[a-i,c-j]):[])], jets=points(r);
 const rows=nodes.map(([i,j])=>Int32Array.from(jets.map(([x,y])=>mod(choose(i,x)*choose(j,y)))));
 const got=rank(rows,jets.length), expect=bfun(r)-2*bfun(r-q)+bfun(r-2*q);
 if(got!==expect)throw Error(JSON.stringify({q,z,r,got,expect}));
 uCases++;
}
console.log("unequal-triangle rank cases: "+uCases);
