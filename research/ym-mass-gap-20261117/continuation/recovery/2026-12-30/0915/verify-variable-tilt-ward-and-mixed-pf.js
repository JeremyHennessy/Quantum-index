// 09:15 independent exact raw mixed-jet checks, plus structural finite inequalities.
const fact=[1n];for(let j=1;j<=256;j++)fact.push(fact[j-1]*BigInt(j));
const choose=(n,k)=>k<0||k>n?0n:fact[n]/fact[k]/fact[n-k];function ck(x){if(!x)throw Error("check")}
function raw(q,h,L,i,u,A,t){let n=8*q+h,r=q+1,m=n-q,E=n-3*r,j=L-2*u-i,B=m+L-2*r-2*t-A,s=t-u;
 if(j<0||j>q||A<0||A>E||B<0||B>E)return 0n;let z=0n;for(let p=Math.max(0,s-r);p<=Math.min(r,s);p++){let a=A+r+2*p,b=B+r+2*(s-p);if(a<0||a>n||b<0||b>n)continue;z+=choose(r,p)*choose(r,s-p)*fact[a]*fact[n-a]*fact[b]*fact[n-b]*choose(m,a-i)}return z}
const cols=[[4,39],[6,39],[4,40]],rows=[[24,43],[26,43],[24,44]],M=rows.map(([A,t])=>cols.map(([i,u])=>raw(16,0,96,i,u,A,t)));ck(M.every(r=>r.every(x=>x>0n)));
const sign=x=>x>0n?1:x<0n?-1:0;let pairSigns=[];for(let rr of [1,2])pairSigns.push([[0,1],[0,2],[1,2]].map(([i,j])=>sign(M[0][i]*M[rr][j]-M[0][j]*M[rr][i])));ck(JSON.stringify(pairSigns)===JSON.stringify([[1,1,-1],[1,1,1]]));
const P=1009n;const mod=x=>(x%P+P)%P;function pow(x,e){let a=1n;for(;e;e>>=1n,x=mod(x*x))if(e&1n)a=mod(a*x);return a}
function detmod(M){let A=M.map(r=>r.map(mod)),d=1n;for(let i=0;i<A.length;i++){let j=i;while(j<A.length&&!A[j][i])j++;if(j===A.length)return 0n;if(i!==j){[A[i],A[j]]=[A[j],A[i]];d=-d}let p=A[i][i];d=mod(d*p);let pi=pow(p,P-2n);for(let r=i+1;r<A.length;r++){let f=mod(A[r][i]*pi);for(let c=i;c<A.length;c++)A[r][c]=mod(A[r][c]-f*A[i][c])}}return mod(d)}
let u=Array.from({length:9},(_,i)=>i+38);const F=u.map(t=>u.map(v=>raw(16,0,96,4,v,24,t+4)));let det=detmod(F);ck(det===787n);
let factorChecks=0;for(let q of [4,8,16])for(let h of [0,7]){let n=8*q+h,r=q+1,m=n-q,E=n-3*r;for(let i=0;i<=q;i++)for(let A=0;A<=E-q+i;A+=3)for(let p=0;p<=r;p++){let a=A+r+2*p;
 let lhs=choose(r,p)*fact[a]*fact[n-a]*choose(m,a-i);
 let rhs=fact[m]*choose(r,p)*fact[a]/fact[a-i]*fact[n-a]/fact[m-a+i];
 ck(lhs===rhs&&lhs>0n);factorChecks++}}
// Compact variable metric tilt coefficient constraints with W≤8κ (scaled integer W/κ).
let tilt=0;for(let W=0;W<=8;W++)for(let t=-32;t<=32;t++){// |t/1024|≤t0=1/32
 ck(4096-t*W>=2048);ck(8192+t*W>=4096);tilt++}
// Exact difference-kernel identity for periodic scalar finite stencil row-sum zero.
let ward=0;for(let n=5;n<=50;n++){let q=Array.from({length:n},(_,i)=>(i*i+7*i+1)%19-9);let p=Array.from({length:n},(_,i)=>(3*i*i+5)%23-11);let direct=0,diff=0;for(let i=0;i<n;i++){for(let [k,w] of [[0,6],[1,-2],[-1,-2],[2,-1],[-2,-1]]){let j=(i+k+n)%n;direct+=w*q[i]*p[j];diff-=w*(q[i]-q[j])*(p[i]-p[j])}}ck(2*direct===diff);ward++}
const results={pairSigns,mixedSliceDeterminantMod1009:String(det),factorChecks,tilt,ward};if(typeof text==="function")text(results);else console.log(JSON.stringify(results,null,2));
