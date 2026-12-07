let n=0;const ck=x=>{if(!x)throw Error('control');n++};
for(let h=2;h<=9;h++){
 const rows=[];
 for(let i=0;i<h;i++)for(let j=0;j<h;j++){
  rows.push(new Map([['x'+i+':'+j,1],['y'+(i+1)+':'+j,1],['x'+i+':'+(j+1),-1],['y'+i+':'+j,-1]]));
 }
 for(let i=0;i<h*h;i++)for(let j=0;j<h*h;j++){
  let dot=0;for(const [e,s] of rows[i])dot+=s*(rows[j].get(e)||0);
  const dist=Math.abs(Math.floor(i/h)-Math.floor(j/h))+Math.abs(i%h-j%h);
  ck(dot===(dist===0?4:dist===1?-1:0));
 }
}
let pmax=0,mmax=0;
for(const h of [8,16,32,64,128,256]){
 const N=3*h,t=h/2;let z=0,m=0,w11=0,e11=0;
 for(let k=1;k<=h;k++)for(let l=1;l<=h;l++){
  const d=4*(Math.sin(Math.PI*k/(2*(h+1)))**2+Math.sin(Math.PI*l/(2*(h+1)))**2);
  const e=Math.acosh(1+d/2),v=d/(2*Math.sinh(e)),w=4*v/(h+1)**2*Math.sin(Math.PI*k*.39)**2*Math.sin(Math.PI*l*.57)**2;
  z-=3*Math.log1p(-Math.exp(-N*e));
  m+=w*(Math.exp(-t*e)+Math.exp(-(N-2*t)*e))/(1-Math.exp(-N*e));
  if(k===1&&l===1){w11=w;e11=e;}
 }
 ck(z<.01);pmax=Math.max(pmax,z);
 ck(m*h**3<40);mmax=Math.max(mmax,m*h**3);
 ck(w11*h**3>2 && w11*h**3<10);
 ck(2*e11*h>7 && 2*e11*h<10);
 for(const z of [1e-7,1e-6,.005,.15,1,5,10]){
  const K=Math.exp(-.5*z)*(-Math.expm1(-.5*z))*(-Math.expm1(-1.5*z));
  ck(K>=1e-5*z*z);
 }
}
console.log(n+' checks',pmax,mmax);
