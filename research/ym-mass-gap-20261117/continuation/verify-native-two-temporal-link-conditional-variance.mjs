// Algebra controls only, not simulations of the physical lattice.
let checks=0; const assert=(x)=>{if(!x)throw Error("check "+checks);checks++};
let seed=1126921;const pick=(n)=>{seed=(1664525*seed+1013904223)>>>0;return seed%n};
const quad=(A,v)=>v.reduce((s,x,i)=>s+x*v.reduce((t,y,j)=>t+A[i][j]*y,0),0);
for(let d=2;d<20;d++)for(let r=0;r<30;r++){
 const A=Array.from({length:d},()=>Array(d).fill(0));for(let i=0;i<d;i++)for(let j=0;j<=i;j++)A[i][j]=A[j][i]=pick(21)-10;
 const h=Array.from({length:d},()=>pick(7)-3);
 if(quad(A,h)===0)continue;
 let found=false;for(let i=0;i<d;i++)for(let j=i;j<d;j++){
 const v=Array.from({length:d},(_,k)=>+(k===i||k===j));found ||= quad(A,v)!==0;
 }assert(found);
}
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const unit=v=>{const m=Math.hypot(...v);return m?v.map(x=>x/m):[1,0,0,0]};
for(let k=0;k<2000;k++){
 const [x,y,z,t]=Array.from({length:4},()=>unit(Array.from({length:4},()=>pick(257)-128)));
 const H=unit([0,1+(k%5),2-(k%3),3]).map(x=>x*(1+k%3));
 const P=mul(mul(mul(x,y),z),t);const dP=mul(mul(mul(x,H),y),mul(z,t));
 assert(Math.abs(dP[0])<=Math.hypot(...H)*Math.sqrt(2*(1-P[0]))+1e-12);
}
for(let h=0;h<30;h++)for(let m=2;m<8;m++){
 // Conditional centered independent signs. Their means share h, so the ambient
 // parts are correlated; the residuals score only their own centered sign.
 let gf=0, gg=0, gg0=0, vv=0;
 const u=Array.from({length:m},()=>pick(17)-8),v=Array.from({length:m},()=>pick(17)-8),w=Array.from({length:m},()=>pick(17)-8);
 for(let b=0;b<(1<<m);b++){
 let S=0,F=0,G=0,MF=0,MG=0;
 for(let i=0;i<m;i++){const x=2*((b>>i)&1)-1;S+=w[i]*x;F+=w[i]*(v[i]*x+h*u[i]);G+=v[i]*x+h*u[i];MF+=w[i]*h*u[i];MG+=h*u[i];}
 gf+=S*F; vv+=(F-MF)**2;gg+=((v[0]*(2*(b&1)-1)+h*u[0])*(v[1]*(2*((b>>1)&1)-1)+h*u[1]));
 gg0+=(h*u[0])*(h*u[1]);
 }
 assert(gf===(1<<m)*v.reduce((s,x,i)=>s+x*w[i]**2,0));assert(vv===(1<<m)*v.reduce((s,x,i)=>s+x*x*w[i]**2,0));assert(gg===gg0);
}
console.log(checks+" controls passed");
