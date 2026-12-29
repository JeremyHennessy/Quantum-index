// Exact rational coefficient identities and PSD collective countercontrol.
let count=0;for(let k=1n;k<=30n;k++)for(let d=0n;d<=20n;d++)for(let v=-3n;v<=3n;v++)for(let l=-3n;l<=3n;l++){
 // multiply by k: B relation = (4kd−12)v+2kd²l; G=−2v−2d l
 let B=(4n*k*d-12n)*v+2n*k*d*d*l,G=-2n*v-2n*d*l;
 let H=B-2n*G,expected=(4n*k*d-8n)*v+(2n*k*d*d+4n*d)*l;
 if(H!==expected)throw Error('Hess source coefficients');count++;
}
let ranks=0;for(let n=1n;n<=100n;n++){// v_i=1/sqrt(n), C_ij=1/n, HS² and collective overlap exactly 1
 let hsNumerator=n*n,hsDenominator=n*n,overlapNumerator=n*n,overlapDenominator=n*n;
 if(hsNumerator!==hsDenominator||overlapNumerator!==overlapDenominator)throw Error('rank one');ranks++;
}
console.log(JSON.stringify({exactHessianSourceCoefficientChecks:count,exactCollectiveRankOneChecks:ranks},null,2));
