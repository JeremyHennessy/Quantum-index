let checks=0;
const f=(p,q=1n)=>{if(q<0n){p=-p;q=-q}let a=p<0n?-p:p,b=q;while(b){let x=a%b;a=b;b=x}return[p/a,q/a]};
const z=f(0n),o=f(1n), add=(a,b)=>f(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]);
const eq=(a,b)=>{checks++;if(sub(a,b)[0]!==0n)throw Error(a+" "+b)};
const mat=(n,m,F)=>Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>F(i,j)));
const trans=a=>mat(a[0].length,a.length,(i,j)=>a[j][i]);
const prod=(a,b)=>mat(a.length,b[0].length,(i,j)=>a[i].reduce((s,x,k)=>add(s,mul(x,b[k][j])),z));
const plus=(a,b,op=add)=>mat(a.length,a[0].length,(i,j)=>op(a[i][j],b[i][j]));
function inv(a){const n=a.length,b=a.map((r,i)=>r.concat(Array.from({length:n},(_,j)=>i===j?o:z)));for(let i=0;i<n;i++){let p=i;while(p<n&&!b[p][i][0])p++;if(p===n)throw Error("singular");[b[i],b[p]]=[b[p],b[i]];let piv=b[i][i];b[i]=b[i].map(x=>div(x,piv));for(let j=0;j<n;j++)if(j!==i){let t=b[j][i];b[j]=b[j].map((x,k)=>sub(x,mul(t,b[i][k])));}}return b.map(x=>x.slice(n));}
for(let a=1;a<=8;a++)for(let b=1;b<=8;b++)for(let w=1;w<=6;w++){
 const G=mat(9,4,(i,j)=>f(BigInt((i*i+2*j*j+i*j*a+b*j+w*i)%11-5))), B=G.slice(2,5),bt=trans(B),gt=trans(G);
 const Q=plus(prod(gt,G),mat(4,4,(i,j)=>i===j?o:z)), C=inv(Q);
 const D=mat(3,3,(i,j)=>i===j?f(BigInt(i+w),12n):z);
 const actual=inv(plus(Q,prod(prod(bt,D),B),sub));
 const updated=plus(C,prod(prod(prod(prod(C,bt),inv(plus(inv(D),prod(prod(B,C),bt),sub))),B),C));
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)eq(actual[i][j],updated[i][j]);
 const H=prod(prod(B,C),bt);
 const F=prod(prod(B,actual),bt);
 const identity=plus(H,prod(prod(H,inv(plus(inv(D),H,sub))),H));
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)eq(F[i][j],identity[i][j]);
}
console.log(checks+" exact rational identities");
