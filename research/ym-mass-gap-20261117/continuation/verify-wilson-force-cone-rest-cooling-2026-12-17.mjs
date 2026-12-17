// Exact coefficient, graph and cutoff checks; node this file.
let n=0; function check(b){if(!b)throw Error("failed "+n);n++}
for(let k=1n;k<70n;k++)for(let d=2n;d<30n;d++){
 const a=d-1n; const A=5n*k*d*d-8n*k*a*d+3n*k*a*a;
 check(A===k*(d-a)*(5n*d-3n*a));
 check(A>=0n&&A<=5n*k*d*d);
}
function fac(n){let a=1n;for(let i=1n;i<=n;i++)a*=i;return a;}
for(let j=0n;j<=32n;j++){
 // a kappa Duhamel maps A^j t^(2j+1)/(2j+1)! to
 // a kappa A^j t^(2j+2)/(2j+2)! before the next link response.
 check(fac(2n*j+2n)===(2n*j+2n)*fac(2n*j+1n));
}
for(let L=7;L<=33;L++){
 const N=L**3, rows=Array(3*L).fill(0);
 for(let z=0;z<N;z++){
  const x=z%L,y=(z/L|0)%L,w=z/L**2|0;
  rows[Math.min(x,L-x)+Math.min(y,L-y)+Math.min(w,L-w)]++;
 }
 check(rows.reduce((a,b)=>a+b,0)===N);
 rows.forEach((v,r)=>check(v<=6*(1+r)**2));
}
for(let j=1n;j<=80n;j++){
 // Exact rational subharmonic control: w=1/j, mu=j delta_(1/j).
 // m1=1; m3=1/j^2; inverse fifth=j^6. With b=1,
 // regulated readout is bounded by 1/36, even though inverse fifth diverges.
 const j2=j*j;
 check(36n*j**6n<=(1n+j2)*(1n+4n*j2)*(1n+9n*j2));
 check(j**6n>=j);
}
console.log(n+" exact assertions");
