import assert from 'node:assert/strict';
function gegen(k,a,x){
  if(k===0)return 1;
  let b=1,c=2*a*x;
  for(let j=1;j<k;j++){const u=(2*(j+a)*x*c-(j+2*a-1)*b)/(j+1);b=c;c=u;}
  return c;
}
function tiltedMean(n,l,r){
  const k=n-l,a=l+1;
  let den=0,mom=0;
  for(let i=0;i<=2500;i++){
    const th=Math.PI*i/2500,t=Math.cos(th),y=r*(1-t),q=gegen(k,a,t);
    const w=(i===0||i===2500?1:i%2?4:2)*Math.exp(-y)*Math.sin(th)**(2*l+2)*q*q;
    den+=w;mom+=y*w;
  }
  return mom/den;
}
let checks=0;
for(let n=0;n<=12;n++)for(let l=0;l<=n;l++)for(const r of [.1,1,4,15,60,150]){
  const y=tiltedMean(n,l,r);
  assert.ok(y>=0 && y<=4*(n-l)+2*l+4);
  checks++;
}
function logI(m,b){
  let term=1,acc=1,g=0;
  for(let i=1;i<=m;i++) g+=Math.log(i);
  for(let k=1;k<=250;k++){
    term*=b*b/(4*k*(m+k));acc+=term;
  }
  return m*Math.log(b/2)-g+Math.log(acc);
}
for(const b of [1,2,4,9,20,60,130])for(let n=0;n<=32;n++){
  const a=logI(n+1,b)-logI(1,b);
  assert.ok(a<=2e-12);
  assert.ok(a>=-n*(n+3)/b-2e-12);
  checks+=2;
}
console.log(checks+' finite weighted-harmonic and Bessel checks passed');
