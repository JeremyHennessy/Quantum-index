// Independent exact graph and local binary-power checks. Run with node.
let checks=0;
const ok=x=>{if(!x)throw Error("assertion "+checks);++checks};
const E=[[0,1],[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4]];
function comps(s){const seen=new Set();let c=0;for(let v=0;v<6;v++){if((s>>v&1)||seen.has(v))continue;c++;const q=[v];seen.add(v);while(q.length){const x=q.pop();for(const e of E)if(e.includes(x)){const y=e.find(z=>z!==x);if(!(s>>y&1)&&!seen.has(y)){seen.add(y);q.push(y);}}}}return c}
const bits=s=>s.toString(2).replaceAll("0","").length;
const cuts=[];for(let s=0;s<64;s++){const c=comps(s);const strict=[0,1,2,3,4,5].every(v=>!(s>>v&1)||comps(s^(1<<v))<c);if(strict)cuts.push([s,6+bits(s)-c]);ok(6+bits(s)-c>=5);}
ok(JSON.stringify(cuts)===JSON.stringify([[0,5],[3,6],[7,6]]));
const modulus=10007;
const mod=x=>(x%modulus+modulus)%modulus;
function inv(x){let r=1,k=modulus-2;while(k){if(k&1)r=mod(r*x);x=mod(x*x);k>>=1;}return r;}
function rank(A){if(!A.length)return 0;let r=0;for(let j=0;j<A[0].length&&r<A.length;j++){let k=r;while(k<A.length&&!A[k][j])++k;if(k===A.length)continue;[A[k],A[r]]=[A[r],A[k]];const v=inv(A[r][j]);for(let z=r+1;z<A.length;z++){const t=mod(A[z][j]*v);for(let l=j;l<A[z].length;l++)A[z][l]=mod(A[z][l]-t*A[r][l]);}r++;}return r}
function binom(n,k){if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=mod(v*(n-i+1)*inv(i));return v}
for(let m=7;m<=40;m++)for(let d=0;d<=Math.floor(m/7);d++){
 const P=m+d;let image=0;
 for(let k=0;k<=m-2;k++){
  const A=[];for(let j=k+1;j<=m-1;j++){const row=[];for(let i=0;i<=k;i++)row.push(binom(P,j-i));A.push(row);}
  const r=rank(A);ok(r===Math.min(k+1,m-1-k));image+=r;
 }
 ok(image===Math.floor(m*m/4));ok(P*m-image<=P*m);
}
for(let q=1;q<=24;q++)for(let o=0;o<8;o++)for(let d=0;d<=q;d++)for(let eps=0;eps<=q;eps++){
 const m=7*q+o,P=m+d,D=m+eps;
 const lower=(m+4)*(m+3)*(m+2)*(m+1)*m/120;
 const upper=(P*m-Math.floor(m*m/4))*(m*m-Math.floor(m*m/4))*D;
 ok(lower<=upper&&upper<m**3*P*D);
}
console.log(checks+" exact checks");
