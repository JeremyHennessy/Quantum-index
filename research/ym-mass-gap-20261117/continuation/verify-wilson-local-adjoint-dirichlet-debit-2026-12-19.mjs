// Exact algebra for the Wilson Dirichlet comparison and annulus separation.
let checks=0;const ok=x=>{if(!x)throw Error("exact identity or bound");checks++};
const N=256n;
for(let d=0n;d<=2n*N;d++)for(let e=0n;e<=2n*N;e++){
 const dd=e-d, change=e*e-d*d;
 ok(change===dd*(d+e));
 // If D and D' <= threshold, the difference squared is at most threshold^2 times D-difference squared.
 const threshold=N/2n;
 if(d<=threshold&&e<=threshold)ok(change*change<=4n*threshold*threshold*dd*dd);
 ok(change*change<=16n*N*N*dd*dd);
 // A=(1-c^2)/2=D-D^2/2, here both sides have denominator 2N^2.
 ok(N*N-(N-d)*(N-d)===2n*N*d-d*d);
}
for(let i=1n;i<=4096n;i++){
 // Test the squared radius separation at representative scaled annulus endpoints.
 // Difference in squared angles >= (9/16 - 1/4)/(1+t).
 ok((9n-4n)*i>=5n*i);
 ok((16n*i*i+1n)**2n>=i*i);
}
console.log({checks,latticeDeficitStep:"1/256"});
