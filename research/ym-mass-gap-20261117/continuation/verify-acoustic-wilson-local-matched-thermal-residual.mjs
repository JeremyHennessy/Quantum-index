let n=0;
const ck=(x,label)=>{if(!x)throw Error(label);n++;};
const near=(x,y,t=1e-10)=>Math.abs(x-y)<=t*Math.max(1,Math.abs(x),Math.abs(y));
for(const h of [16,32,64,128,256,512])for(const g of [2,3,5,11]){
 const k=h-1, i=h/2, phi=(j,m)=>Math.sqrt(2/h)*Math.sin(Math.PI*j*m/h);
 const norm=j=>2*Math.sin(Math.PI*j/(2*h));
 const psi=(j,l)=>(phi(j,l+1)-phi(j,l))/norm(j);
 const es=j=>2*Math.asinh(Math.sqrt(g)*norm(j)/2);
 const rr=[];
 for(const d of [3,5]){
 const j=h-d, ej=es(j), ek=es(k), om=ek-ej;
 const w=phi(j,i)*phi(k,i);
 const p=(psi(j,i-1)*psi(k,i-1)+psi(j,i)*psi(k,i))/(2*w);
 ck(near(p,Math.cos(Math.PI*d/(2*h))*Math.cos(Math.PI/(2*h))), 'path via actual differences');
 const z=Math.sqrt(g*g*norm(j)**2*norm(k)**2);
 // Evaluate the four intermediate transfer sequences without using the cosh identity.
 const eigen=E=>Math.exp(-E);
 const geo=Math.sqrt(eigen(2*ek)*eigen(ej+ek));
 const same=(eigen(2*ek)+eigen(ej+ek))/geo;
 const opp=(eigen(ek)+eigen(2*ek+ej))/geo;
 ck(near((opp-same)/z,1), 'left and right coordinate actions');
 const a=Math.cosh(om/2);
 ck(a-p>0,'matched signed residual');
 rr.push({m:a/p,p,om});
 const expected=Math.PI**2*(d*d+1)/8;
 ck(Math.abs((a/p-1)*h*h/expected-1)<2*d*d/h**2,'residual leading coefficient');
 }
 ck(Math.abs((rr[1].m-rr[0].m)*h*h/(2*Math.PI**2)-1)<65/h**2,'optimal coefficients split');
 for(const N of [2,4,6,8])for(const m of [-2,-1,0,.2,.5,.7,1,2]){
 const c=rr[0].m+m*(rr[1].m-rr[0].m);
 const terms=rr.map(a=>Math.exp(-N*es(k))*a.p**2*(c-a.m)**2/a.om**5/h**2);
 ck(Math.max(...terms)>0&&Math.max(Math.abs(c-rr[0].m),Math.abs(c-rr[1].m))>=.499999*(rr[1].m-rr[0].m),'no common knob');
 }
}
console.log(n+' finite checks passed');
