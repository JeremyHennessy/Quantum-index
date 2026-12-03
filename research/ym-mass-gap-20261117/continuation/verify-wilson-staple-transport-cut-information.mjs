import assert from 'node:assert/strict';
function radial(r){
  let z=0,n=0,n2=0;
  for(let i=0;i<=2000;i++){
    const t=Math.PI*i/2000,x=Math.cos(t);
    const w=Math.sin(t)**2*Math.exp(r*(x-1))*(i===0||i===2000?1:i%2?4:2);
    z+=w;n+=w*x;n2+=w*x*x;
  }
  return [Math.log(z*Math.PI/2000/3*2/Math.PI)+r,n/z,n2/z-(n/z)**2];
}
let checks=0;
const rr=[0,.1,.5,1,2,4,12,50,100],R=rr.map(radial);
for(let i=0;i<rr.length;i++)for(let j=0;j<rr.length;j++){
  const r=rr[i],s=rr[j],[Lr,a,v]=R[i],[Ls]=R[j];
  assert.ok(v>=-1e-12 && v*(1+r)**2<4);
  const base=Ls-Lr-a*(s-r);
  assert.ok(base>=-2e-10);
  assert.ok(base<=3*(s-r)**2/(1+Math.min(r,s))**2+2e-10);
  checks+=3;
  for(const cos of [-1,-.5,0,.8,1]){
    const direct=Ls-Lr-a*(s*cos-r);
    assert.ok(Math.abs(direct-base-s*a*(1-cos))<2e-13);
    assert.ok(direct<=2*Math.hypot(s*cos-r,s*Math.sqrt(1-cos*cos))+2e-10);
    checks+=2;
  }
}
for(const rho of [.1,.3,.6,.9])for(let m=1;m<512;m*=2){
  let sum=0,sumroot=0;
  for(let i=0;i<m;i++){
    const b=rho*rho/(m*(1-rho*rho*i/m));
    sum-=Math.log1p(-b)/2;sumroot+=Math.sqrt(b);
  }
  assert.ok(Math.abs(sum+.5*Math.log1p(-rho*rho))<2e-12);
  assert.ok(sumroot>=rho*Math.sqrt(m)-2e-12);
  assert.ok(sumroot<=rho*Math.sqrt(m/(1-rho*rho))+2e-12);
  checks+=3;
}
console.log(checks+' radial/angular and collective regression checks passed');
