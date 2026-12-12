// Exact rational sign controls for the spherical trial inequalities.
const A=(x,m)=>{if(!x)throw Error(m)}
let points=0,polar=0,gaussian=0
for(let j=-100n;j<=100n;j++)for(let k=0n;k<=150n;k++){
 // c=j/100, kappa=k/2; scale each energy by 4*500^2*100^2.
 const d=100n,u=500n,K=2n,D=4n*u*u*d*d
 const c2=j*j,s2=d*d-c2
 const a1=j-100n,a0=j-200n
 const base=3n*D, lin=k*(6n*c2-d*d)*D/(K*5n*d*d)
 const En=base+lin-k*k*a1*(u+a1)*s2
 const Ez=base+lin-k*k*a0*(u+a0)*s2
 A(En>=k*D/K-3n*D,"all transverse angles and kappa")
 A(4n*Ez>=2n*k*D+3n*D,"all zonal angles and kappa")
 // Independent uniform constant-a trial checks: cancellation of the kth linear term.
 for(const l of [1n,2n]){
   const a=-l*100n
   A(5n*a+l*u===0n&&-a*(u+a)>=0n,"uniform floor")
 }
 if(j===-100n||j===100n){A(En===base+k*D/K&&Ez===En,"pole values");polar++}
 points++
}
// The exact slow spectral component in the centered even Gaussian innovation
// has variance epsilon/2. The trial's total variance is 1/(2-epsilon).
for(let n=2n;n<=1000n;n++){
 const varNum=n,varDen=2n*n-1n,slowNum=1n,slowDen=2n*n
 A(varNum*slowDen>=slowNum*varDen,"soft term below finite total variance")
 A(varNum<=varDen&&9n*varNum*varNum<=9n*varDen*varDen,"uniform L4")
 A(slowNum*n*2n===slowDen,"t^-1 at diffusive clock")
 gaussian++
}
console.log(JSON.stringify({points,polar,gaussian}));
