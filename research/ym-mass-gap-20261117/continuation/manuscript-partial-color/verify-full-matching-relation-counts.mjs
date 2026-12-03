// Exact supporting counts for the full matching relation candidate. No asymptotic proof by computation.
import assert from 'node:assert/strict';
let cases=0, triangles=0;
for(let n=2;n<=56;n++)for(let q=0;6*q+2<=n;q++)for(const K of [2*q,2*q+1]){
 if(K>=n)continue;
 let D=0,R=0,J=0,F=0,Z=0,W=0,R3=0;
 for(let i=0;i<=n;i++)for(let j=0;j<=n;j++)for(let k=Math.abs(i-j);k<=Math.min(n,i+j);k++){
 D++;if(i<=q)R++;if(i<=q&&j<=q){J++;assert(k<=2*q);triangles++}if(i<=q&&j<=q&&k<=q)F++;if(i<=q&&(j<=q||k<=q))Z++;if(i<=q||j<=q||k<=q)W++;
 }
 for(let j=n%2;j<=K;j+=2)R3+=(j+1)**2;
 assert.equal(D,((n+1)**3+n+1)/2);assert.equal(R,(q+1)**2*(n+1)-q*(q+1)*(q+2)/2);
 assert.equal(J,(q+1)**2+q*(q+1)*(2*q+1)/3);assert.equal(F,((q+1)**3+q+1)/2);
 assert.equal(Z,2*J-F);assert.equal(3*R-W,3*J-F);
 assert(D-15*R+45*J-15*F-10*R3>=D-15*R+30*F-10*R3);cases++;
}
console.log(JSON.stringify({cases,triangles,asymptoticLower:229/384}));
