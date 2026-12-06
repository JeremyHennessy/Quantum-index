const ok=(x,m)=>{if(!x)throw Error(m)};
const inv=([a,b,c,d])=>[a,-b,-c,-d],Q=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const u=i=>[i%9-4,i%13-6,i%19-9,i%31-15];
let group=0,cov=0,mehler=0,thermal=0;
for(let a=1;a<=130;a++)for(let b=1;b<=41;b++){
 const x=u(a),y=u(b),h=u(a+b+21);
 ok(Q(inv(x),y)[0]===Q(x,inv(y))[0],"adjacent trace inversion");
 const z=Q(h,x), w=Q(h,y), v=Q(x,h),t=Q(y,h);
 // Common left and right transforms have same simultaneous traces
 // after division by the same ||h||²; unnormalized integer identity suffices.
 ok(Q(inv(z),w)[0]===Q(inv(v),t)[0],"common left/right invariant");
 group++;
}
for(let r=1;r<=64;r++)for(let g=2;g<=9;g++){
 for(let i=0;i<r;i++)for(let j=0;j<r;j++){
  const a=[-(i===j), +(i===j), -(i===j-1), +(i===j+1)];
  let x=0;for(let e=Math.max(0,i-1);e<=i+1;e++)x+=g*((e===i+1?1:0)-(e===i?1:0))*((e===j+1?1:0)-(e===j?1:0));
  ok(x===g*(i===j?2:Math.abs(i-j)===1?-1:0),"adjacent Gram");
  cov++;
 }
 for(let k=1;k<=r;k++){
  const z=2*g*(1-Math.cos(Math.PI*k/(r+1)));
  const r0=2/(2+z+Math.sqrt(z*(z+4)));
  ok(z>0&&r0>0&&r0<1&&Math.abs(r0+1/r0-2-z)<1e-12,"unit polynomial");
  mehler++;
 }
}
for(let a=1;a<38;a++)for(let b=1;b<43;b++)for(let N=2;N<=24;N+=2){
 const hi=Math.max(a,b)/44,lo=Math.min(a,b)/44;
 ok(((a/44)*(b/44))**((N-2)/2)<=hi**(N-2)+1e-15,"true period power");thermal++;
}
console.log({relativeTraceFixtures:group,exactAdjacentGramFixtures:cov,mehlerUnitFixtures:mehler,thermalPowerFixtures:thermal});
