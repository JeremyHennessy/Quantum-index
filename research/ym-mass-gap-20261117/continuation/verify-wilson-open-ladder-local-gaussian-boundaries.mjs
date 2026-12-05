import assert from 'node:assert/strict';
const p=1000003, norm=a=>(a%p+p)%p;
let count=0;
const eq=(a,b)=>{assert.equal(a,b);count++};
const A=(n,m,f)=>Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>norm(f(i,j))));
const trans=a=>A(a[0].length,a.length,(i,j)=>a[j][i]);
const plus=(a,b)=>A(a.length,a[0].length,(i,j)=>a[i][j]+b[i][j]);
const minus=(a,b)=>A(a.length,a[0].length,(i,j)=>a[i][j]-b[i][j]);
const mul=(a,b)=>A(a.length,b[0].length,(i,j)=>a[i].reduce((s,x,k)=>(s+x*b[k][j])%p,0));
const eye=n=>A(n,n,(i,j)=>i===j?1:0);
const kr=(a,b)=>A(a.length*b.length,a[0].length*b[0].length,(i,j)=>a[Math.floor(i/b.length)][Math.floor(j/b[0].length)]*b[i%b.length][j%b[0].length]);
const pw=(a,j)=>{let x=1;while(j){if(j%2)x=x*a%p;a=a*a%p;j=Math.floor(j/2);}return x;};
const inv=a=>{let n=a.length,m=a.map((r,i)=>[...r,...eye(n)[i]]);for(let j=0;j<n;j++){let k=j;while(k<n&&!m[k][j])k++;assert.ok(k<n);[m[j],m[k]]=[m[k],m[j]];const z=pw(m[j][j],p-2);m[j]=m[j].map(x=>x*z%p);for(let i=0;i<n;i++)if(i!==j){const t=m[i][j];m[i]=m[i].map((x,l)=>norm(x-t*m[j][l]));}}return m.map(row=>row.slice(n));};
for(let w=1;w<=7;w++)for(let L=1;L<=6;L++){
 const D=A(L,L+1,(i,j)=>i===j?-1:i+1===j?1:0),Dt=trans(D);
 const B=A(w,3*w+1,(i,j)=>j===i?1:j===w+i?-1:j===2*w+i?-1:j===2*w+i+1?1:0),Bt=trans(B);
 const C=mul(B,Bt),I=eye(w), Ci=inv(C),Fd=kr(D,I),Bc=kr(eye(L),B);
 const H=plus(kr(mul(Dt,D),I),kr(eye(L+1),C)),K=mul(inv(H),kr(eye(L+1),C));
 const X=mul(kr(eye(L),mul(Bt,Ci)),Fd);
 const lhs=plus(minus(eye(L*(3*w+1)),kr(eye(L),mul(mul(Bt,Ci),B))),mul(mul(X,K),trans(X)));
 const He=plus(kr(mul(D,Dt),I),kr(eye(L),C)), rhs=minus(eye(L*(3*w+1)),mul(mul(trans(Bc),inv(He)),Bc));
 for(let i=0;i<He.length;i++)for(let j=0;j<He.length;j++)eq(He[i][j],i===j?6:Math.abs(Math.floor(i/w)-Math.floor(j/w))+Math.abs(i%w-j%w)===1?p-1:0);
 for(let i=0;i<lhs.length;i++)for(let j=0;j<lhs.length;j++)eq(lhs[i][j],rhs[i][j]);
}
console.log(count+' exact modular covariance and Dirichlet-operator checks');
