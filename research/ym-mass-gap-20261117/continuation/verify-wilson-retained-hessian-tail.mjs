// Independent arithmetic: normalized derivative identities, cyclic splits, actual signed staple layout.
const A=(x,m)=>{if(!x)throw Error(m)};
let derivatives=0,triangles=0;
for(let seed=1;seed<=128;seed++){
 const b=BigInt(seed%7+1),rows=Array.from({length:5},(_,i)=>{
  const v=j=>BigInt((seed*(j+3)+(i+2)*(j*j+13)+i*seed*j)%31-15);
  return [BigInt((seed+3*i)%17+1),...Array.from({length:7},(_,j)=>v(j))];
 });
 const S=fn=>rows.reduce((z,r)=>z+r[0]*fn(...r.slice(1)),0n);
 const Z=S(()=>1n),sx=S((f,x)=>x),sy=S((f,x,y)=>y),sxy=S((f,x,y,xy)=>xy),n=S(f=>f);
 const X=-b*sx,Y=-b*sy,XY=S((f,x,y,xy)=>b*b*x*y-b*xy);
 const Nx=S((f,x,y,h,g)=>g-b*x*f),Ny=S((f,x,y,h,g,k)=>k-b*y*f);
 const Nxy=S((f,x,y,h,g,k,l)=>l-b*x*k-b*y*g+(b*b*x*y-b*h)*f);
 const lhs=Nxy*Z*Z-(Nx*Y+Ny*X+n*XY)*Z+2n*n*X*Y;
 const cv=(f,g)=>S((...r)=>f(...r)*g(...r))*Z-S(f)*S(g);
 const [f,x,y,xy,fx,fy,fxy]=Array.from({length:7},(_,k)=>(...r)=>r[k]);
 const cum=S((f,x,y)=>f*x*y)*Z*Z-(S(f)*S((f,x,y)=>x*y)+S(x)*S((f,x,y)=>f*y)+S(y)*S((f,x)=>f*x))*Z+2n*S(f)*S(x)*S(y);
 const rhs=S(fxy)*Z*Z-b*Z*(cv(fx,y)+cv(fy,x)+cv(f,xy))+b*b*cum;
 A(lhs===rhs,"joint quotient derivative disagrees with cumulant formula");
 A(-XY*Z+X*Y===b*(sxy*Z-b*cv(x,y)),"effective mixed action derivative");
 derivatives+=2;
}
for(let n=4;n<=24;n++){
 const d=(a,b)=>Math.min((a-b+n)%n,(b-a+n)%n);
 for(let a=0;a<n;a++)for(let b=0;b<n;b++)for(let c=0;c<n;c++){
  const z=[d(a,b),d(a,c),d(b,c)],D=Math.max(...z);
  A(2*Math.max(Math.min(z[0],z[1]),Math.min(z[0],z[2]),Math.min(z[1],z[2]))>=D,"cyclic largest-gap split");
  triangles++;
 }
}
const box=[4,4,4,8],q=[1,1,1,0];
const point=(x,k,h)=>x.map((a,i)=>i===k?(a+h+box[k])%box[k]:a),key=(x,k)=>x.join(":")+"/"+k;
const active=(x,k)=>k===0&&x.slice(0,3).every((a,i)=>a===q[i]);
const negative=new Set();
for(let t=0;t<box[3];t++)for(const s of [-1,1])negative.add(key(point([1,1,1,t],1,s),0));
const sign=(x,k)=>negative.has(key(x,k))?-1:1;
const face=(x,i,j)=>[[x,i],[point(x,i,1),j],[point(x,j,1),i],[x,j]];
const around=(x,i)=>[0,1,2,3].filter(j=>j!==i).flatMap(j=>[face(x,i,j),face(point(x,j,-1),i,j)]);
let checked=0;
for(let t=0;t<box[3];t++){
 const x=[1,1,1,t],st=around(x,0).slice(0,4);
 A(st.map(f=>f.filter(([y,k])=>!active(y,k)).reduce((z,[y,k])=>z*sign(y,k),1)).reduce((a,b)=>a+b,0)===0,"four side staples cancel");
 A(around(x,0).slice(4).every(f=>f.filter(([y,k])=>active(y,k)).length===2),"all temporal connectors remain");
 const e=point(x,0,1), f=around(e,1).filter(f=>f.some(([y,k])=>active(y,k)));
 A(f.length===1&&f[0].filter(([y,k])=>active(y,k)).length===1,"retained score touches exactly one selected variable");
 checked+=3;
}
const coeffs=[];
for(const beta of [4,8,16,32,64,128]){
 const n=8192,I=Array(12).fill(0);
 for(let j=0;j<n;j++){const t=Math.PI*(j+.5)/n,d=Math.exp(beta*(Math.cos(t)-1));for(let k=0;k<I.length;k++)I[k]+=d*Math.cos(k*t);}
 const r=I[2]/I[1],N=4*beta,Zupper=(x=>(1+x)/(1-x)**3)(Math.exp(-N/(8*beta)));
 A(Math.abs(r-(1-1.5/beta))<2/(beta*beta),"compact chain first mode");
 const lo=Math.pow(r,beta)/(4*Zupper);
 A(lo>.0005,"positive finite-period band lower coefficient");
 coeffs.push({beta,first:r,conditionalHessianLower:beta*lo});
}
console.log(JSON.stringify({derivatives,triangles,checked,coeffs}));
