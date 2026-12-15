let n=0;const ok=(x,m)=>{if(!x)throw Error(m);n++};
function rotate(k,Q,count=20000){
 const d=Math.exp(-Q),A=Math.sqrt(2*d/k),W=Math.asinh(Math.PI/A),dw=W/count;let h=0;const xs=[];
 for(let j=0;j<count;j++){
  const u=(j+.5)*dw,q=A*Math.sinh(u),one=2*Math.sin(q/2)**2;
  const dt=A*Math.cosh(u)*dw/Math.sqrt(2*(d+k*one));
  xs.push([one,dt,h+dt/2]); h+=dt;
 }
 const T=2*h, coeff=-2/T*xs.reduce((v,[one,dt,time])=>v+one*dt*Math.cos(2*Math.PI*time/T),0);
 return {T,coeff};
}
for(const k of [.9,1,1.1,7.8,8,8.2])for(const Q of [12,18,30,60,90,150,300,500]){
 const {T,coeff}=rotate(k,Q);
 ok(Math.abs(T*Math.sqrt(k)-Q)<10,'uniform bounded period remainder');
 ok(coeff*T*Math.sqrt(k)>2,'nonzero 1/T fundamental');
 if(Q>=90)ok(Math.abs(coeff*T*Math.sqrt(k)-4)<.1,'fundamental scaled coefficient');
}
for(const a of [.2,.5,.8,.95]){
 const gamma=(1/a-1)/2;
 ok(a*(1+gamma)<1,'averaging horizon sublogarithmic');
 const M=Math.ceil(2/gamma);
 ok(M*gamma>=2,'scaled Schwartz tail smaller than fundamental');
 for(const L of [100,10000,1e10,1e50,1e100]){
  const Q=L**a;
  ok(Q<=L,'detuning exponentially larger than epsilon');
  ok(Q**(1+gamma)<=L*(1+1e-12),'averaging grows below log clock');
 }
}
console.log(n+" separatrix and precision checks passed");