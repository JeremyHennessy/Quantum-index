// Run: node verify-wilson-closed-seam-literal-energy.mjs
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function invert(M){
 const n=M.length, A=M.map((r,i)=>[...r,...M.map((_,j)=>Number(i===j))]);
 for(let i=0;i<n;i++){
   const p=A[i][i]; if(!(p>0))throw Error("nonpositive pivot");
   A[i]=A[i].map(x=>x/p);
   for(let j=0;j<n;j++) if(j!==i){ const t=A[j][i];A[j]=A[j].map((x,k)=>x-t*A[i][k]); }
 }
 return A.map(r=>r.slice(n));
}
function chk(x,y){if(Math.abs(x-y)>3e-11)throw Error(x+" not "+y);}
let blocks=0, marks=0, edges=0;
for(let m=3;m<=28;m++){
 const n=2*m-1;
 const Z=Array.from({length:m},(_,i)=>Array.from({length:n},(_,j)=>j>=m-1?0:i===m-1?-1:Number(i===j)));
 const Y=Z.map((r,i)=>r.map((x,j)=>j<m-1?x:Number((i+1)%m===j-m+1)-Number(i===j-m+1)));
 const M=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>Number(i===j)+Z[m-1][i]*Z[m-1][j]+Y.reduce((a,r)=>a+r[i]*r[j],0)));
 const B=invert(M), C=i=>B.map(r=>dot(r,i));
 for(let i=0;i<m;i++) for(let j=0;j<m;j++){
   const G=Array.from({length:m},(_,k)=>Math.cos(2*Math.PI*k*(i-j)/m)/(4-2*Math.cos(2*Math.PI*k/m))).reduce((a,b)=>a+b,0)/m;
   const a=dot(Z[i],C(Z[j])),b=dot(Y[i],C(Y[j])),c=dot(Z[i],C(Y[j])),d=dot(Y[i],C(Z[j]));
   const p=1/(2*m);
   chk(a,Number(i===j)-G-p);chk(b,a);chk(c,G-p);chk(d,c);
   blocks+=4;
   if(i!==j){
     chk(1.5*(a*a+b*b+c*c+d*d),6*G*G+1.5/m**2);
     chk(1.5*(a*a+b*b-c*c-d*d),6*G/m);
     marks+=2;edges++;
   }
 }
}
console.log(JSON.stringify({blocks,marks,edges}));
