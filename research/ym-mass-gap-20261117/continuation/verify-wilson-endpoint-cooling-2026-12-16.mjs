let n=0;
for(let B=8;B<=100;B++)for(let a of [0.03,0.09,0.2]){
 const d=6*(1-a),u=1/B;
 if(Math.abs(-6*(1-a-u)*B+d*B-6)>4e-13)throw Error("pressure rate");
 n++;
}
for(let V=3;V<24;V++){
 const f=Array.from({length:V},(_,j)=>[Math.sin(2*j),Math.cos(3*j)]);
 let S=0;
 for(let k=0;k<V;k++){
  let a=0,b=0;for(let j=0;j<V;j++){
   const t=2*Math.PI*k*j/V, c=Math.cos(t),s=Math.sin(t);
   a+=f[j][0]*c-f[j][1]*s;b+=f[j][0]*s+f[j][1]*c;
  } S+=(a*a+b*b)/(V*V);
 }
 const e=f.reduce((s,[a,b])=>s+(a*a+b*b)/V,0);
 if(Math.abs(S-e)>1e-12)throw Error("Parseval");
 n++;
}
for(let B of [8,20,200])for(let w of [.001,.01,.1,1]) {
 const ub=Math.min(1,B*w);
 if(1-Math.exp(-B*w)>ub+1e-13)throw Error("balance");
 n++;
}
for(let b of [1,5,12,28])for(let v of [0,2,12,100]){
 const R=Math.ceil((2+b)**2),rho=Math.exp(-b);
 let S=0;
 for(let j=0;j<=v+R+25000;j++)S+=(j+1)**2*Math.min(rho,Math.exp(-Math.sqrt(Math.max(0,j-v))));
 if(S>rho*(1+v+R)**3)throw Error("summation envelope");
 n++;
}
console.log(n+" pressure, Fourier, balance and spatial-envelope fixtures");
