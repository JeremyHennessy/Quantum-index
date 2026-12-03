// Positivity and normalization-free delay ratio for vacuum mixtures (finite fixture).
let checked=0;
for(let j=1;j<=256;j++){
 const E=[0,.1+(j%31)/17,.4+(j%23)/13,2+(j%11)/12],w=[.15,.22,.33,.30],D=.35;
 const C=t=>w.reduce((v,q,i)=>v+q*Math.exp(-t*E[i]),0);
 const M=t=>w.reduce((v,q,i)=>v+q*(1-Math.exp(-D*E[i]))**2*Math.exp(-t*E[i]),0);
 const m=M(0),d=C(0)-C(D),K=M(-.2)/m;
 if(!(m>0&&m>=d*d/C(0)-1e-13&&K>=1))throw Error("calibration");
 for(const s of [.1,.2,1,2]){if(M(s)/m<K**(-s/.2)-1e-12)throw Error("retention");checked++;}
}
console.log(JSON.stringify({checked}));
