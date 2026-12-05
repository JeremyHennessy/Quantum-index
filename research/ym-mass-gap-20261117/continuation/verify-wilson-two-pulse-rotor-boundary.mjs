// Diagnostic for the analytic two-pulse covariance and Dirichlet perimeter limit.
import assert from 'node:assert/strict';
let modes=0, boxes=0;
for (let i=1;i<=100;i++) for(let j=0;j<=100;j++){
  const l=i*0.08, theta=Math.PI*j/100, t=1-Math.cos(theta);
  const d=l+2, C=1+Math.cos(theta), S=Math.sin(theta);
  // Real four-dimensional two-slice block; solve by independent elimination.
  const M=[[d,0,-C,S],[0,d,-S,-C],[-C,-S,d,0],[S,-C,0,d]];
  const v=[-1,0,1,0], A=M.map((row,k)=>[...row,v[k]]);
  for(let k=0;k<4;k++){
    const p=A[k][k]; for(let q=k;q<5;q++) A[k][q]/=p;
    for(let r=0;r<4;r++) if(r!==k){const f=A[r][k];for(let q=k;q<5;q++) A[r][q]-=f*A[k][q];}
  }
  const val=l*(A[2][4]-A[0][4]);
  const formula=2*l*(l+t)/(l*(l+4)+2*t);
  assert(Math.abs(val-formula)<1e-11);
  assert(val+1e-11>=2*l/(l+4) && val<=2*l/(l+2)+1e-11);
  assert(val-2*l/(l+4)<=t+1e-11);
  modes++;
}
const q=3-2*Math.sqrt(2);
for(const w of [1,2,5,10,30,50,80])for(const h of [1,2,5,10,30,50,80]){
  const m=2*(w+h);let u=new Float64Array(w*h);
  for(let it=0;it<100;it++){
    let next=new Float64Array(w*h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const k=x+w*y;
      next[k]=((x?u[k-1]:1)+(x+1<w?u[k+1]:1)+(y?u[k-w]:1)+(y+1<h?u[k+w]:1))/8;
    }
    u=next;
  }
  let err=0,sum=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const s=q**(x+1)+q**(w-x)+q**(y+1)+q**(h-y);
    assert(s>=u[x+w*y]-1e-12);
    err+=s-u[x+w*y];sum+=u[x+w*y];
  }
  assert(err<=10*(1+m*q**Math.min(w,h)));
  if(Math.min(w,h)>=50)assert(Math.abs(2*sum/m-(Math.sqrt(2)-1))<.01);
  boxes++;
}
console.log({modes,boxes});
