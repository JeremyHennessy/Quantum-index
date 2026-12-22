let checks=0;
const ok=(x)=>{if(!x) throw Error('failed at '+checks);checks++;};
const E=['Xa','Xb','Xc','Xd','Ya','Yb','Yc','Yd','ab','ac','XY'];
const hit=(x,y)=>[...x].some(v=>y.includes(v));
const valid=[];
for(let mask=0;mask<2048;mask++){
  const F=E.filter((_,j)=>mask>>j&1);
  const explicit=F.includes('Xb')&&F.includes('Xc')&&F.every(e=>e.includes('X'));
  const test=F.includes('Xb')&&F.includes('Xc')&&F.every(e=>hit(e,'Xb')&&hit(e,'Xc'));
  ok(explicit===test); if(test)valid.push(F.length);
}
ok(valid.length===8&&Math.max(...valid)===5);
for(let n=12;n<=4096;n++){
  const q=n>>3, D=(Math.floor(n/256)+1)*(Math.floor(n/2)-Math.ceil(n/3)+1);
  ok(3072*D>=n*n);
  for(const raise of [0,q]){
    const power=n-q; ok(2*power>n); ok(power+raise>0);
  }
}
for(let a=2n;a<=300n;a++){
  const d=a*a+1n, c=a*a-1n, s=2n*a;
  ok(c*c+s*s===d*d);
  // In the plane u=(1,0), v=(c,s)/d, the eigenvalue of P_u+P_v
  // on u-v is (d-c)/d; adding the full plane raises it by one.
  const x=d-c,y=-s, D=d*d;
  const X=(D+c*c)*x+c*s*y, Y=c*s*x+s*s*y;
  ok(X===d*(d-c)*x&&Y===d*(d-c)*y);
  ok(X+D*x===d*(2n*d-c)*x&&Y+D*y===d*(2n*d-c)*y);
}
console.log(checks+' exact incidence, multiplicity and rational spectral checks');
