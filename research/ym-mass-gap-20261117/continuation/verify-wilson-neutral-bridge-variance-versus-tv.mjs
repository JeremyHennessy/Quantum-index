import assert from 'node:assert/strict';
const I=(n,b)=>{let t=1;for(let j=1;j<=n;j++)t*=b/(2*j);let s=t;for(let k=1;k<700;k++){t*=b*b/(4*k*(k+n));s+=t;if(k>b/2&&t<=1e-16*s)break;}return s;};
const J=34,N=J+2, V=Array.from({length:J+1},(_,l)=>Array.from({length:J+1},(_,j)=>Math.sin((j+1)*(l+1)*Math.PI/N)/Math.sin((l+1)*Math.PI/N)));
const W=V.map((_,l)=>2/N*Math.sin((l+1)*Math.PI/N)**2);
let moment=0,endpoints=0,tails=0;
for(const beta of [0.5,1,3,6,14,30,75,120]){
  const e=Array.from({length:J+1},(_,j)=>(I(j+1,beta)/I(1,beta))**4);
  for(let j=1;j<=J;j++){assert.ok(e[j]<=e[1]**j*(1+1e-11));tails++;}
  const m0=Math.ceil(Math.log(1/16)/Math.log(e[1]));
  for(const m of [m0,m0+1,m0+3,m0+8]){
    const a=e.map(x=>x**m),r=a[1];if(r<1e-55)continue;
    const entries=Array.from({length:J+1},(_,i)=>Array.from({length:J+1},(_,j)=>{
      let D=1,B=0;
      for(let n=1;n<=J;n++)D+=a[n]**2*V[i][n]*V[j][n];
      for(let n=0;n<J;n++)B+=a[n]*a[n+1]*(V[i][n]*V[j][n+1]+V[i][n+1]*V[j][n]);
      assert.ok(Math.abs(B/D-r*(V[i][1]+V[j][1]))<=60*r**3+1e-12*r);endpoints++;
      return [D,B];
    }));
    for(const l of [0,1,2,7,25,80]){
      let Z=0,M=0;
      for(let i=0;i<=J;i++)for(let j=0;j<=J;j++){
        if(!l&&i!==j)continue;
        let w=W[i];
        if(l){let q=0;for(let n=0;n<=J;n++)q+=e[n]**l*V[i][n]*V[j][n];w*=W[j]*q;}
        const [D,B]=entries[i][j];Z+=w*D;M+=w*B*B/D;
      }
      assert.ok(Math.abs(M/Z-2*r*r*(1+e[1]**l))<=500*r**4+1e-10*r*r);moment++;
    }
  }
}
console.log({moment,endpoints,tails});
