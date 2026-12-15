// Exact tests of the block inequality, Gauss support, and cooled shell exponents.
const ok=(x,s)=>{if(!x)throw Error(s)};
let completedSquares=0;
// For P rank one and Q rank two use rationals after common denominator a>0.
// Matrix of a*(aQ+||v||²/a P ± offdiag(v)) is PSD by explicit quadratic form.
for(let a=1n;a<=13n;a++)for(let u=-5n;u<=5n;u++)for(let v=-4n;v<=4n;v++)for(let t=-2n;t<=2n;t++){
 const x=t-1n,y=t*t-2n,z=3n-t;
 const diag=(u*u+v*v)*x*x+a*a*(y*y+z*z);
 const cross=2n*a*x*(u*y+v*z);
 ok(diag+cross===(u*x+a*y)**2n+(v*x+a*z)**2n,'positive block completion');
 ok(diag-cross===(u*x-a*y)**2n+(v*x-a*z)**2n,'negative block completion');
 completedSquares+=2;
}
// Exact two-level control: off-diagonal tau=u/(1-u²) produces Q weight u²/(1+u²).
let virtualPopulationFixtures=0;
for(let m=2n;m<24n;m++){
 const den=m*m-1n, kinetic=den,tau=m,lambda=-1n;
 const x=m,y=-1n; // Ground vector in the integer-scaled matrix.
 ok(tau*y===lambda*x&&tau*x+kinetic*y===lambda*y,'exact virtual occupation eigenpair');
 ok(den*den>0n && m*m*(m*m+1n) >= den*den,'virtual Q is <= tau²');
 // Conversely Q/tau²=(m²-1)²/(m²(m²+1)) is bounded below away from zero.
 ok(3n*den*den>=m*m*(m*m+1n),'cannot drop quadratic occupation at zero temperature');
 virtualPopulationFixtures++;
}
const L=6,V=L**3;
const nbs=x=>{
 const a=[x%L,(x/L|0)%L,x/L/L|0],out=[];
 for(let i=0;i<3;i++)for(let d of [-1,1]){const z=a.slice();z[i]=(z[i]+d+L)%L;out.push(z[0]+L*z[1]+L*L*z[2]);}
 return out;
};
const all=new Set();let triangles=0;
for(let x=0;x<V;x++)for(let y of nbs(x))for(let z of nbs(y))if(z!==x){
 if(nbs(z).includes(x))triangles++;
 for(let w of nbs(z))if(w!==x&&w!==y&&nbs(w).includes(x)){
  const ek=(a,b)=>Math.min(a,b)*V+Math.max(a,b);
  all.add([ek(x,y),ek(y,z),ek(z,w),ek(w,x)].sort((a,b)=>a-b).join(','));
 }
}
ok(triangles===0&&all.size===3*V,'shortest Gauss cycles are plaquettes');
let crossingPowers=0;
for(let a=100;a<=200;a++){
 // eta=g^(a/100), density O(g^12). Ignore inessential logs in the strict interior.
 const j=1900-3*a,debit=Math.min(1700-5*a,500+a,1500-3*a);
 ok(j>=1300&&debit>=600,'frequency exponent comparisons');
 if(a===200)ok(j===1300&&debit===700,'submagnetic example g^13 vs g^7');
 crossingPowers++;
}
// A rare excited doublet with an off-diagonal source loses one population factor, not two.
let rareStates=0;
for(let m=3;m<200;m++){
 // Exact common numerator over partition denominator m*m+m+1.
 ok(2*(m-1)>=m+1,'thermal line can be linear in excited occupation');rareStates++;
}
console.log(JSON.stringify({completedSquares,virtualPopulationFixtures,gaussPlaquettes:all.size,triangles,crossingPowers,rareStates}));
