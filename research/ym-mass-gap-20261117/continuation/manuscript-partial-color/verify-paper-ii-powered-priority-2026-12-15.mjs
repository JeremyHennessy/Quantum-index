import assert from "node:assert/strict";
function choose(n,k){if(k<0||k>n)return 0n;let r=1n;for(let i=1;i<=k;i++)r=r*BigInt(n-i+1)/BigInt(i);return r;}
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function rank(v){const A=v.map(x=>x.slice());let r=0;for(let j=0;A.length&&j<A[0].length;j++){const k=A.findIndex((x,i)=>i>=r&&x[j]);if(k<0)continue;[A[k],A[r]]=[A[r],A[k]];for(let i=r+1;i<A.length;i++)if(A[i][j]){const [f,g]=[A[r][j],A[i][j]];let d=0n;for(let h=j;h<A[i].length;h++){A[i][h]=f*A[i][h]-g*A[r][h];d=gcd(d,A[i][h]);}if(d>1n)for(let h=j;h<A[i].length;h++)A[i][h]/=d;}r++;}return r;}
function span(n,powers){const a=[];for(const [i,p] of powers.entries())if(p)for(let j=0;j<=n-p;j++){const row=Array(n+1).fill(0n);if(i===0)row[p+j]=1n;else if(i===1)row[j]=1n;else for(let k=0;k<=p;k++)row[j+k]=choose(p,k)*(k%2?-1n:1n);a.push(row);}return [rank(a),a.length];}
let checked=0;
for(let n=1;n<=14;n++)for(let a=1;a<=n;a++)for(let b=1;b<=n;b++)for(let c=1;c<=n;c++){
 if(Math.min(a+b,a+c,b+c)<=n)continue;
 for(let mask=1;mask<8;mask++){
  let ps=[a,b,c].map((p,i)=>mask&(1<<i)?p:0),[r,t]=span(n,ps);assert.equal(r,Math.min(n+1,t));checked++;
 }
}
assert.deepEqual(span(3,[2,2,2]),[4,6]);assert.deepEqual(span(3,[3,3,3]),[3,3]);
console.log(JSON.stringify({matching_strands_checked:checked,defect_pair_at_n3:[2,0],rational_certificate:"exact division-free BigInt row elimination"}));
