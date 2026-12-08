// Outward-rounded dyadic matrix powers for the three-state positive-transfer control.
const S=1n<<300n;
const ok=(x,m)=>{if(!x)throw Error(m);};
const mat=f=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>f(i,j)));
const eye=mat((i,j)=>i===j?S:0n);
const ceil=(x,d)=>(x+d-1n)/d;
function times(A,B,u){return mat((i,j)=>{let n=0n;for(let k=0;k<3;k++)n+=A[i][k]*B[k][j];return u?ceil(n,S):n/S;});}
function power(a,n,u){let R=eye;while(n){if(n&1n)R=times(R,a,u);a=times(a,a,u);n>>=1n;}return R;}
const tr=A=>A[0][0]+A[1][1]+A[2][2];
let chain=0, powers=0, event=0;const examples=[];
for(let L=8;L<=34;L++){
 const l=BigInt(L), a=1n<<l,e2=a*a,e4=e2*e2,e6=e4*e2;
 const a0=S/a,x=S/(a*e2), z=S/(a*e6);
 const P=[[S-a0-x,a0,x],[x,S-l*a0-x,l*a0],[z,l*x,S-z-l*x]];
 const w=[1n,e2,e4];
 for(let i=0;i<3;i++){
  ok(P[i].reduce((u,v)=>u+v,0n)===S,"row");
  for(let j=0;j<3;j++){ok(P[i][j]>0n,"strict positive");ok(w[i]*P[i][j]===w[j]*P[j][i],"detailed balance");chain+=2;}
 }
 ok((l+1n)*8n<a,"Gershgorin small symmetric error");chain+=4;
 for(const tau of new Set([1n,2n,3n,BigInt(Math.floor(Math.sqrt(L)))])){
  const m=tau*a,N=2n*m;
  const lo=power(P,m,false),hi=power(P,m,true),Tlo=times(lo,lo,false),Thi=times(hi,hi,true);
  const Zlo=tr(Tlo),Zhi=tr(Thi);
  ok(Zhi>=S && Zlo<=3n*S,"thermal trace");
  ok(Zhi-Zlo < (S>>180n),"tight interval");
  ok(Thi[1][1]*e2<=4n*tau*l*Zlo,"original local tail");
  const hybridB=lo[0][1]*Tlo[0][0];
  ok(hybridB*l*(1n<<(16n*tau+8n))>=S*Zhi,"conductance pulse");
  ok(4n*Thi[1][1]<=Zlo,"original core probability at least one half");
  powers+=5;
  // Exact dyadic ratios for the union event in the joint original period / hybrid.
  const nuE=hybridB;
  const momentLowerNumerator=nuE*nuE*Zlo, momentLowerDenominator=2n*Thi[1][1]*S*S*Zhi*Zhi;
  ok(momentLowerNumerator>0n&&momentLowerDenominator>0n,"visible rare cell");event++;
  if(tau===1n&&[8,16,24,32].includes(L)){
   const scale=1_000_000_000_000n;
   examples.push({L,thermalUpper:Number(Thi[1][1])/Number(Zlo),
    hybridLower:Number(nuE)/Number(S*Zhi),
    projectedL2SquaredLower:Number(momentLowerNumerator*scale/momentLowerDenominator)/Number(scale)});
  }
 }
}
console.log(JSON.stringify({chainChecks:chain,dyadicOrbitChecks:powers,rareEventChecks:event,examples}));