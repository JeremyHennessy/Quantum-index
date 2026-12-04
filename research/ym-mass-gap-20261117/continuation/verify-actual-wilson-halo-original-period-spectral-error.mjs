// Exact padding and spectral-window fixture. Raw transfer and integer weights;
 // the common partition function is intentionally left in the denominator.
let n=0;
const ck=(x)=>{if(!x)throw Error("packet assertion "+n);n++;};
for(let R=1;R<=4;R++)for(let m=1;m<=8;m++)for(let k=1;k<=7;k++){
 const l=[1n+BigInt(k),3n+BigInt(2*k),7n+BigInt(k)];
 const eig=l.map(x=>x*x);
 const B=l.map((_,i)=>l.map((_,j)=>BigInt((i+j+3)*(k+i*j+1)%13-5)));
 const C=l.map((_,i)=>l.map((_,j)=>BigInt((i+j+7)*(k+i*j+3)%19-7)));
 const power=p=>eig.map((x,i)=>eig.map((_,j)=>i===j?x**BigInt(p):0n));
 const mult=(M,N)=>M.map(row=>row.map((_,j)=>row.reduce((z,v,i)=>z+v*N[i][j],0n)));
 const trace=M=>M.reduce((s,row,i)=>s+row[i],0n);
 const H=mult(mult(power(R),B),power(R));
 const D=H.map((row,i)=>row.map((v,j)=>v-C[i][j]));
 const left=trace(mult(mult(mult(D,power(m)),D),power(m)));
 let right=0n, lower=0n, oddBalanced=0n;
 for(let i=0;i<l.length;i++)for(let j=0;j<l.length;j++){
 const q=(eig[i]*eig[j])**BigInt(m);
 right+=q*D[i][j]**2n; oddBalanced+=q*l[i]*l[j]*D[i][j]**2n;
 if(i===j||((i+j+k)%2)) lower+=q*D[i][j]**2n;
 ck(q*H[i][j]**2n===(eig[i]*eig[j])**BigInt(m+2*R)*B[i][j]**2n);
 }
 ck(left===right);
 ck(right>=0n&&lower<=right);
 ck(trace(mult(mult(mult(D,power(m)),D),power(m+1)))>=oddBalanced);
}
console.log(n+" exact checks");
