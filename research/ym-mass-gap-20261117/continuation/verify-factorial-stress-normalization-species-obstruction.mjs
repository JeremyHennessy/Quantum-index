let n=0;
const ck=(b,h)=>{if(!b)throw Error(h);n++;};
// Independent beta integration: average n_1^4=1/5 from a uniform coordinate on S^2,
// and 1=3 average n_1^4+6 average n_1^2 n_2^2.
const angular=(1-3/5)/6;
ck(Math.abs(angular-1/15)<1e-15,"isotropy");
let z=0,N=20000;
for(let i=0;i<N;i++){const t=-1+2*(i+.5)/N;z+=t*t*(1-t*t)/(2*N);}
ck(Math.abs(z-angular)<1e-8,"direct spherical integral");
for(let i=0;i<=128;i++){const s=16+9*i/128;
 for(let j=0;j<=64;j++){const m=j/64, k2=s/4-m*m, phase=Math.sqrt(1-4*m*m/s);
 ck(k2>=3 && phase>=Math.sqrt(3)/2-1e-15,"uniform shell");ck(4*k2*k2*angular*phase>2,"spin two floor");}}
for(let j=3;j<=30;j++){const m=2**-j;
 for(let i=0;i<=64;i++){const k=m*(1+i/64),E=Math.hypot(k,m);
 const H=4*Math.sinh(E/2)**2;
 let den=1;for(let a=1;a<=4;a++)den*=H+4*Math.sin(a*m/2)**2;
 // Multiply original density by angular/radial change and the final m.
 const scaled=m*m**4*m*k*k/den*Math.sinh(E)/E;
 ck(scaled>1e-6 && scaled<1,"direct compact radial lower at resolution m");}}
console.log(n+" checks passed");
