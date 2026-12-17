import assert from 'node:assert/strict';
let checked=0;
const eq=(a,b)=>{assert.equal(a,b); ++checked;};
function choose(n,k){ if(k<0||k>n)return 0n; let r=1n; for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j); return r; }
for(let n=0;n<=80;n++){
  let s=0n;
  for(let j=0;j<=n;j++)s+=choose(2*j,j)*choose(2*(n-j),n-j);
  eq(s,4n**BigInt(n));
  const a=choose(2*(n+1),n+1), b=choose(2*n,n);
  eq(BigInt(n+1)*a,2n*BigInt(2*n+1)*b);
}
for(let w=1n;w<=100n;w++){
  // All coefficients use common denominator 8. Second h derivative
  // of normalized log delay is 1/4; two T derivatives give w^2.
  const twiceLogCurv=2n, transition=2n*w, twiceStressMass=w*w;
  eq(twiceLogCurv*transition**2n,8n*twiceStressMass);
}
for(let k=0;k<8;k++){
  const r=1<<k, R=2*r-1;
  let grouped=0n;
  for(let j=r;j<=R;j++){
    const J=BigInt(j); const cnt=(2n*J+1n)**3n-(2n*J-1n)**3n;
    eq(cnt,24n*J*J+2n);grouped+=cnt*J*J;
  }
  const ir=BigInt(r);
  assert(grouped>=24n*ir**5n && grouped<=416n*ir**5n); ++checked;
  if(k<=4){
    let direct=0n;
    for(let a=-R;a<=R;a++)for(let b=-R;b<=R;b++)for(let c=-R;c<=R;c++){
      const j=Math.max(Math.abs(a),Math.abs(b),Math.abs(c));
      if(j>=r)direct+=BigInt(j)**2n;
    }
    eq(direct,grouped);
  }
}
for(let m=1;m<=12;m++)for(let d=0;d<=4*m+5;d++){
  let sum=0, product=0;
  for(let a=0;a<=d;a++){const b=d-a; if(a<m&&b<m)sum++; if(a<m||b<m)product++;}
  const c=n=>Math.max(n+1,0);
  eq(sum,c(d)-2*c(d-m)+c(d-2*m));
  eq(product,c(d)-c(d-2*m));
}
console.log(checked+' exact assertions passed');
