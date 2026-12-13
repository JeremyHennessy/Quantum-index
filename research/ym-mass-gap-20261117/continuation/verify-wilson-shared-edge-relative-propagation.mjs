// Independent Haar radial convolution, plus integer Clebsch and relative source checks.
const ck=(x,m)=>{if(!x)throw Error(m);};
const app=(x,y,t=1e-10)=>Math.abs(x-y)<=t*(1+Math.abs(x)+Math.abs(y));
function h(beta,n){
 let term=1,sum=1;
 for(let k=1;k<250;k++){term*=(beta/2)**2/(k*(n+k));sum+=term;if(k>beta&&term<sum*1e-18)break;}
 return sum;
}
const phi=t=>h(t,1);
function ratios(beta,hmax){
 const v=[1],b=h(beta,1);let term=1;
 for(let l=1;l<=hmax;l++){term*=beta/(2*(l+1));v.push(term*h(beta,l+1)/b);}
 return v;
}
function sums(k,j,m){
 let a=0,b=0,s=0;
 for(let l=Math.abs(j-m);l<=j+m;l+=2){s+=l+1;a+=(l+1)*k[l];b+=(l+1)*k[l]**2;}
 return [a,b,s];
}
let dim=0,radial=0,plateau=0,tail=0,mag=0;
for(let j=0;j<=100;j++)for(let k=0;k<=100;k++){
 let d=0;for(let l=Math.abs(j-k);l<=j+k;l+=2)d+=l+1;
 ck(d===(j+1)*(k+1),"Haar Clebsch dimensions");dim++;
}
const points=4096;const theta=Float64Array.from({length:points},(_,i)=>Math.PI*(i+0.5)/points);
for(const beta of [0.4,1.1,2.75,6,12,26,45]){
 const k=ratios(beta,260);const z=phi(beta);
 const d1=Float64Array.from(theta,t=>Math.exp(beta*Math.cos(t))/z);
 // q*q at group angle t is the original positive convolution, not the diagonal spectrum sum.
 const d2=Float64Array.from(theta,t=>phi(2*beta*Math.cos(t/2))/(z*z));
 ck(app(k[0],1),"vacuum");
 for(const [j,m] of [[1,1],[0,8],[2,5],[3,3],[7,7],[9,10],[15,11],[33,32],[48,48],[62,65],[71,71]]){
   const [a,b,D]=sums(k,j,m);
   let x=0,y=0;
   for(let i=0;i<points;i++){
    const t=theta[i],u=Math.sin((j+1)*t)*Math.sin((m+1)*t);
    x+=u*d1[i];y+=u*d2[i];
   }
   ck(app(2*x/points,a,5e-10)&&app(2*y/points,b,5e-10),"independent Haar q and q*q trace");
   ck(a*a<=D*b*(1+1e-10)+1e-240,"positive shared projector contraction");
   radial+=2;
 }
 const L=sums(k,130,130);
 for(const n of [12,24,48,96,128]){
  const [a,b,D]=sums(k,n,n),u=a/Math.sqrt(D*b);
  ck(u>0&&u<=1&&app((n+1)*u,a/Math.sqrt(b)),"correct relative class amplitude");
  if(n>=48)ck(app((n+1)*u,L[0]/Math.sqrt(L[1]),1e-8),"exact limiting class ratio");
  plateau++;
  for(const h of [0,1,2,5,8,12,20]){
   let mass=0,t=0,major=0;
   for(let l=0;l<=2*n;l+=2){if(l<=h)mass+=l+1;else t+=(l+1)*k[l]**2;}
   for(let l=h+1;l<k.length;l++)major+=(l+1)*k[l]**2;
   ck(mass/D<=(h+1)*(h+2)/(2*D)+1e-12&&t/b<=major+1e-14,"actual incoming rarity and outgoing tail");
   tail++;
  }
 }
 for(const gamma of [0,0.25,0.9,2.8,5]){
  let u=0,v=0;
  for(const t of theta){const x=Math.cos(t),s=Math.sin(t),w=Math.exp(gamma*x)*s*s;u+=w*x*x;v+=w*(1-x*x);}
  const a=1+3*k[2],b=1-k[2];const trueRatio=a*u/Math.hypot(a*u,b*v/Math.sqrt(3));
  const bare=a/Math.hypot(a,Math.sqrt(3)*b);
  ck(trueRatio>0&&trueRatio<=1&&trueRatio<=Math.exp(2*gamma)*bare+1e-12&&trueRatio>=Math.exp(-2*gamma)*bare-1e-12,"actual magnetic rank-one angular projection");
  if(gamma===0)ck(app(bare,trueRatio)&&app(bare,sums(k,1,1)[0]/Math.sqrt(4*sums(k,1,1)[1])),"direct angular formula agrees with general channel calculation");
  mag++;
 }
}
console.log({dim,radial,plateau,tail,mag});
