// Independent positive-characteristic finite checks; the proof is uniform.
let nChecks=0;function ok(b){if(!b)throw Error("assertion "+nChecks);nChecks++;}
function choose(n,k){if(k<0||k>n)return 0n;let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n-j+1)/BigInt(j);return r}
function mod(x,p){return Number((x%BigInt(p)+BigInt(p))%BigInt(p))}
function rank(A,p){let r=0;for(let j=0;j<A[0].length;j++){
 let k=r;while(k<A.length&&!A[k][j])k++;if(k===A.length)continue;
 [A[k],A[r]]=[A[r],A[k]];
 let inv=1;while(inv*A[r][j]%p!==1)inv++;
 for(let a=r+1;a<A.length;a++){const d=A[a][j]*inv%p;for(let l=j;l<A[a].length;l++)A[a][l]=(A[a][l]-d*A[r][l]+p*p)%p};
 r++;
}return r}
const cases=[];
for(const p of [2,3,5,7,11,13,17,19,23,29,31])for(let m=p;m<=250;m*=p){
 if(m<7)continue;cases.push([p,m]);
 for(let k=1;k<m;k++)ok(mod(choose(m,k),p)===0);
 const q=Math.floor(m/7),n=m+q;
 ok(Math.floor(n/8)===q&&2*m>n);
 for(let d=0;d<=q;d++)for(let e=0;e<q;e++){
  const P=m+d,u=q+d-e,t=m-q+d+e,s=q+u;
  const j0=Math.max(0,u-q),j1=Math.min(q,u);
  const h=Math.min(j1-j0+1,q-e);
  ok(h===Math.min(q-Math.abs(d-e)+1,q-e));
  if(!h)continue;
  for(let j=j0;j<j0+h;j++){
   ok(t+s===n+2*d&&t+4*q-s===n+2*e);
   ok(j>=0&&j<=q&&u-j>=0&&u-j<=q);
  }
  const A=Array.from({length:h},(_,j)=>Array.from({length:h},(_,k)=>{
   ok(t+k<P&&s-k<P&&s-k>=0);
   return mod((k%2?-1n:1n)*choose(j+j0,k),p);
  }));
  // Independently reduce the coefficient matrix in the target characteristic.
  ok(rank(A,p)===h);
 }
}
console.log(nChecks+" exact assertions over "+cases.length+" prime powers");
