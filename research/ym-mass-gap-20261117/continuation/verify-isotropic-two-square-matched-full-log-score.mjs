const ok=(x,m)=>{if(!x)throw Error(m)};
let n=0,s=0,k=0,t=0;
// Two differences of 7 increments. The normalized projection has denominator 15.
const u=[1,1,1,1,0,0,0],v=[1,0,0,0,1,1,1];
const P=u.map((ui,i)=>u.map((uj,j)=>4*(ui*uj+v[i]*v[j])-ui*v[j]-v[i]*uj));
for(let i=0;i<7;i++)for(let j=0;j<7;j++){
 let x=0;for(let l=0;l<7;l++)x+=P[i][l]*P[l][j];ok(x===15*P[i][j],"projection square");n++;
}
ok(P.reduce((a,row,i)=>a+row[i],0)===30,"rank exactly two");
for(let a=-16;a<=16;a++)for(let b=-16;b<=16;b++){
 const z=u.map((ui,i)=>ui*(4*a-b)+v[i]*(4*b-a));
 ok(z.reduce((s,x)=>s+x*x,0)===15*(4*a*a+4*b*b-2*a*b),"conditional mean norm");n++;
}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const cross=([x,y,z],[r,s,t])=>[y*t-z*s,z*r-x*t,x*s-y*r];
const vec=i=>[i%7-3,(i*11)%13-6,(i*7)%17-8];
for(let i=0;i<125;i++)for(let j=0;j<15;j++){
 const vv=[vec(i),vec(j),vec(i+j),vec(i-j+18)],sg=vv.map(v=>v.map(x=>-x));
 const c=X=>{let L=[0,0,0],Q=[0,0,0];for(let i=0;i<X.length;i++){L=L.map((y,k)=>y+X[i][k]);for(let j=i+1;j<X.length;j++){const c=cross(X[i],X[j]);Q=Q.map((q,k)=>q+c[k]);}}return dot(L,Q);};
 ok(c(vv)===-c(sg),"first BCH scalar odd");s++;
}
for(let j=0;j<300;j++){
 const x=vec(j).map(z=>z/12), y=vec(j+108).map(z=>z/13);
 const Q=(dot(x,x)+dot(y,y))/4+dot(x.map((v,i)=>v-y[i]),x.map((v,i)=>v-y[i]))/8;
 const h=1e-5, f=b=>b**3*Math.exp(-b*Q);
 const exact=(3-Q)*Math.exp(-Q);
 ok(Math.abs((f(1+h)-f(1-h))/(2*h)-exact)<2e-8,"actual derivative convention");k++;
}
for(let i=1;i<=25;i++)for(let j=1;j<=25;j++)for(let N=2;N<=40;N+=2){
 const hi=i/30,lo=j/30,H=Math.max(hi,lo);
 ok((hi*lo)**((N-2)/2)<=H**(N-2)+1e-15,"period powers retained");t++;
}
console.log({conditionalGaussianChecks:n,bchParityChecks:s,dilationChecks:k,originalPeriodChecks:t});
