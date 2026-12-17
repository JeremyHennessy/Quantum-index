const P=1009,mod=x=>(x%P+P)%P, F=[1], I=[1],inv=[0,1]; let cases=0, rows=0, entries=0;
for(let a=1;a<P;a++){if(a>1)inv[a]=mod(-Math.floor(P/a)*inv[P%a]); F.push(mod(a*F[a-1]));I.push(mod(inv[a]*I[a-1]));}
const f=(a,b)=>b<0||b>a?0:mod(F[a]*I[a-b]),B=(a,b)=>b<0||b>a?0:mod(f(a,b)*I[b]),sg=a=>a%2?-1:1;
function rank(v){let x=0;for(let c=0;c<v[0].length&&x<v.length;c++){let p=x;while(p<v.length&&!v[p][c])p++;if(p===v.length)continue;[v[p],v[x]]=[v[x],v[p]];for(let j=x+1;j<v.length;j++){const t=mod(v[j][c]*inv[v[x][c]]);if(t)for(let k=c;k<v[0].length;k++)v[j][k]=mod(v[j][k]-t*v[x][k]);}x++;}return x;}
for(const [n,d,b] of [[20,0,1],[28,0,1],[48,1,1],[42,0,1],[64,1,1]]){
const q=n>>3,s=q+1,A=s-d,m=n-q,p=m+d,U=n-4*s+d,w=p-2*A+b-1;
if(b>8*q+5-n-4*d||n<7*q+2*b+4)throw Error('unadmitted');
const cols=[],mat=[];
for(let i=0;i<=q;i++)for(let j=0;j<=q;j++)if(w-i-j>=n+2*d-p+1&&w-i-j<p)cols.push([i,j]);
for(let L=b;L<=b+2*q;L++){let count=0;
for(let x=0;x<=U;x++){const y=m-2*s-2*A+L-x;if(y<0||y>U)continue;
count++;rows++;const Z=x+s+A,R=y+s+A;
const scale=mod(mod(sg(Z)*F[m]*f(n-Z,2*s))*mod(f(n-R,2*s)*I[x]*I[y]));
mat.push(cols.map(([i,j])=>{let a=0,c=0;
for(let g=0;g<=A;g++){const h=L-i-j-g;if(h<0||h>A)continue;
const k=Z-g-i;const w0=mod(B(A,g)*B(A,h));
let v=mod(w0*sg(k)*B(m,k));
for(const J of [f(n-i-k,2*s+g),f(i+k,s+A-g),f(n-j-m+k,2*s+h),f(j+m-k,s+A-h)])v=mod(v*J);
a=mod(a+v);let t=w0*sg(i+g);
for(const J of [f(Z-g,i),f(R-h,j),f(n-Z+g,g),f(n-R+h,h)])t=mod(t*J);
c=mod(c+t);}
if(a!==mod(c*scale))throw Error('coefficient mismatch');entries++;return a;}));}
if(count!==Math.min(L+n-5*q-3+2*d,n-3*q-3-L)||count<L+1)throw Error('rows');
}
if(rank(mat)!==cols.length)throw Error('rank');cases++;}
console.log(JSON.stringify({cases,rows,entries}));