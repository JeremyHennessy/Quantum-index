// Arithmetic and independent conditional-projection fixtures for the hot intermediate band.
const ok=(x,m)=>{if(!x)throw Error(m)};
let n=0;
for(let k=1;k<=128;k++){
 const M=Array.from({length:4},(_,i)=>k%7+i*i-i*(k%11));
 const w=Array.from({length:4},(_,i)=>Array.from({length:6},(_,j)=>1+((k+i*7+j*13)*(i+2)*(j+7))%31));
 const marg=w.map(r=>r.reduce((a,b)=>a+b,0)),rMarg=w[0].map((_,j)=>w.reduce((a,b)=>a+b[j],0));
 const G=rMarg.map((s,j)=>M.reduce((acc,mi,i)=>acc+w[i][j]*mi,0)/s);
 const R=marg.map((s,i)=>G.reduce((acc,gj,j)=>acc+w[i][j]*gj,0)/s);
 let a=0,b=0,c=0;
 for(let i=0;i<4;i++)for(let j=0;j<6;j++){a+=w[i][j]*(M[i]-G[j])**2;b+=w[i][j]*(R[i]-G[j])**2;c+=w[i][j]*(M[i]-R[i])**2;}
 ok(Math.abs(a-b-c)<1e-8,"posterior orthogonality"); n++;
 ok(b<=a+1e-9,"posterior variance contraction"); n++;
}
for(let i=0;i<=120;i++){
 const a=.5+i/240, t=(1-a)*2/9, target=(1-a)/9;
 const powers=[t/2,.5-t/2,1-1.5*t,.5+1-2*t,1-t,1-3*t,1-4*t,1-4*t-a];
 ok(powers.every(p=>p+1e-12>=target),"all eight costs"); n++;
 ok(Math.abs(powers[0]-target)<1e-12&&Math.abs(powers[7]-target)<1e-12,"balanced two costs");n++;
}
for(const z of [1e-4,1e-8,1e-16,1e-32])for(const rate of [0.55,.69,.93,.99]){
 const eta=z**rate,T=(eta/z)**(2/9),ell=1/T,m=(z/eta)**(1/9);
 const costs=[T**(-.5),ell*Math.sqrt(T),z*T**1.5,ell*z*T**2,z*T,z*T**3,z*T**4,z*T**4/eta];
 ok(costs.every(v=>v<=m*(1+1e-12)),"numerical band inputs");n++;
}
console.log(n+" arithmetic checks passed");
