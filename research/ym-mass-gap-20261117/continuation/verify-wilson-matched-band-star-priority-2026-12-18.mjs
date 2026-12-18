// Independent structural fixture. No interacting Wilson simulation.
import assert from "node:assert/strict";
let count=0; const ok=(q)=>{assert(q);count++;};
// Conditional means represented by rational numerators. Joint exterior
// weights and conditional moments are varied independently on two states.
for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)
for(let c=-4;c<=4;c++)for(let d=-4;d<=4;d++)
for(let m=0;m<=5;m++){
  const W=[1+Math.abs(a),1+Math.abs(b)],U=[1+Math.abs(c),1+Math.abs(d)],z=5-m;
  const joint=m*a*c+z*b*d, means=(m*a+z*b)*(m*c+z*d);
  ok(Math.abs(joint)<=m*W[0]*U[0]+z*W[1]*U[1]);
  ok(Math.abs(means)<=(m*W[0]+z*W[1])*(m*U[0]+z*U[1]));
}
const P=1009;
function pow(a,n){let z=1;while(n){if(n%2)z=z*a%P;a=a*a%P;n>>=1;}return z;}
function mul(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=(c[i+j]+a[i]*b[j])%P;return c;}
function rk(v){let i=0;if(!v.length)return 0;for(let j=0;j<v[0].length&&i<v.length;j++){let r=i;while(r<v.length&&!v[r][j])r++;if(r===v.length)continue;[v[r],v[i]]=[v[i],v[r]];const f=pow(v[i][j],P-2);for(let l=j;l<v[i].length;l++)v[i][l]=v[i][l]*f%P;for(let t=i+1;t<v.length;t++){const f=v[t][j];for(let l=j;l<v[t].length;l++)v[t][l]=(v[t][l]-f*v[i][l]+P*P)%P;}i++;}return i;}
for(let i=1;i<=7;i++)for(let j=i+1;j<=7;j++)for(let k=j+1;k<=7;k++)ok((j-i)*(k-i)*(k-j)%P!==0);
for(let k=1;k<=8;k++){
  const g=[];
  for(let j=1;j<=7;j++){let f=[1];for(let t=1;t<=7;t++)if(t!==j)for(let l=0;l<k;l++)f=mul(f,[1,t]);g.push(f);}
  for(let q=6*k-1;q<=7*k+1;q++){
    const v=[];for(const f of g)for(let j=0;j<=q-6*k;j++){const a=Array(q+1).fill(0);a.splice(j,f.length,...f);v.push(a);}
    ok(q+1-rk(v)===q+1-7*Math.max(0,q-6*k+1)+6*Math.max(0,q-7*k+1));
  }
}
// Exact dyadic transfer check, with arbitrary discrete weights and a
// rational spectrum parametrized by exponent j: e^(-t G_j)=2^(-j).
for(let n=1;n<=12;n++)for(let b=0;b<=n;b++)for(let seed=0;seed<=27;seed++){
  let low=0n, lap=0n;
  for(let j=0;j<=n;j++){let w=BigInt((seed*(j+1)+j*j)%19);if(j<=b)low+=w;lap+=w<<BigInt(n-j);}
  ok((low<<BigInt(n-b))<=lap);
}
console.log(count+" exact assertions");
