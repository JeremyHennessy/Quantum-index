// Exact Q8 multilinear word check and double-precision Chebyshev pole checks.
const G=[[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
const mul=([x,y,z,w],[a,b,c,d])=>[x*a-y*b-z*c-w*d,x*b+y*a+z*d-w*c,x*c-y*d+z*a+w*b,x*d+y*c-z*b+w*a];
const cj=([x,y,z,w])=>[x,-y,-z,-w];
const add=(x,y,p=1)=>x.map((q,i)=>q+p*y[i]);
let word=0,pole=0;
for(let seed=0;seed<64;seed++){
 const a=[0,1,2].map(j=>G.map((_,i)=>1+(seed*(i+3)+(i+1)**2+j*3*i)%13));
 const C=[G[seed%8],G[(seed*5+2)%8]];
 const q=(u,v,w)=>[u,C[0],cj(v),C[1],w].reduce(mul);
 let direct=[0,0,0,0];
 for(let i=0;i<8;i++)for(let j=0;j<8;j++)for(let k=0;k<8;k++)direct=add(direct,q(G[i],G[j],G[k]),a[0][i]*a[1][j]*a[2][k]);
 const m=a.map(x=>G.reduce((v,y,i)=>add(v,y,x[i]),[0,0,0,0]));
 const pred=q(...m);
 if(direct.some((v,i)=>v!==pred[i]))throw Error("quaternion noncommuting product");
 word++;
}
for(const l of [14.68197064,49.21845632,103.4994539,200])
 for(const B of [1,12,400,10000,1e6])
 for(const d of [0,1,4,16,64,128])
 for(const x of [-1,-.95,-.5,0,.4,.97,1]){
  const q=(Math.sqrt(l+B)-Math.sqrt(l))/(Math.sqrt(l+B)+Math.sqrt(l));
  let s=1,t0=1,t1=x;
  for(let k=1;k<=d;k++){s+=2*(-q)**k*t1;[t0,t1]=[t1,2*x*t1-t0];}
  s/=Math.sqrt(l*(l+B));
  const f=1/(l+B*(x+1)/2);
  if(Math.abs(f-s)>2*q**(d+1)/((1+q)*l)+2e-13)throw Error("pole tail");
  pole++;
 }
if(mul([0,0,0,0],[0,0,0,0])[0]===mul(G[0],cj(G[0]))[0])throw Error("repeated-link control");
console.log(JSON.stringify({word,pole,repeated_control:1}));
