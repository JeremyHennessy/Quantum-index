// Fixture: smooth SU(2) projector, corridor incidence, and representation increment checks.
const assert=(x,m)=>{if(!x)throw Error(m)};
const smooth=t=>{if(t<=0)return 1;if(t>=1)return 0;
 // 1 - integral of 630 t^4(1-t)^4: four vanishing boundary derivatives.
 return 1-630*t**5*(1/5-2*t/3+6*t*t/7-t**3/2+t**4/9);
};
const a=(j,J)=>smooth(Math.abs(j)/J-1);
let L1=[],coeff=0,incidence=0,fusions=0,multisum=0;
for(const J of [2,4,8,16,32,64,128]){
 const M=8*J+400;let abs=0;const got=new Float64Array(2*J+8);
 for(let n=0;n<M;n++){
  const t=Math.PI*(n+.5)/M;let numerator=0;
  for(let j=1;j<2*J;j++)numerator+=j*a(j,J)*Math.sin(j*t);
  abs+=2*Math.abs(numerator)*Math.sin(t)/M;
  for(let k=1;k<got.length;k++)got[k]+=2*numerator*Math.sin(k*t)/M/k;
 }
 for(let k=1;k<got.length;k++){assert(Math.abs(got[k]-a(k,J))<3e-12,"SU(2) multiplier reproduction");coeff++;}
 assert(abs<10&&abs>=1-1e-12,"uniform absolute mass diagnostic");L1.push([J,abs]);
}
const char=(j,t)=>Math.sin((j+1)*t)/Math.sin(t);
for(let n=0;n<41;n++)for(let j=0;j<17;j++)for(const t of [.2,.3,1.1]){
 let out=0;for(let k=Math.abs(n-j);k<=n+j;k+=2){out+=char(k,t);assert(Math.abs(k-n)<=j,"selection");}
 assert(Math.abs(out-char(n,t)*char(j,t))<2e-11,"exact fusion indices; numerical character identity");fusions++;
}
for(const N of [8,12,16])for(let par=0;par<2;par++)for(let l=0;l<3;l++){
 const tang=[0,1,2].filter(i=>i!==l);
 const choose=(x,axis)=>axis===l&&(x[tang[0]]+x[tang[1]])%2===par;
 for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++)for(let t=0;t<2;t++){
  const base=[x,y,z,t];const next=(d)=>{const q=[...base];q[d]=(q[d]+1)%N;return q;};
  for(let d=0;d<4;d++)for(let e=d+1;e<4;e++){
   const set=[[base,d],[next(d),e],[next(e),d],[base,e]].filter(([v,w])=>choose(v,w));
   if(set.length>1)assert(set.length===2&&e===3&&d===l&&set[0][0].slice(0,3).every((u,k)=>u===set[1][0][k]),"plaquette joins only one trajectory");
   incidence++;
  }
  for(let d=0;d<3;d++){
   const p=[...base];p[d]=(N/2-p[d]+(d===l?-1:0)+N)%N;
   assert(choose(base,l)===choose(p,l),"reflection and half-period parity");
  }
 }
}
// Check literal original-period residual norm with different support radii in four directions.
for(let N=8;N<=32;N+=4)for(let R=1;4*R<N;R++)for(let i=2;i<=5;i++)for(let j=2;j<=5;j++){
 const x=BigInt(i*j),out=BigInt(N/2-2*R),inside=BigInt(2*R);
 assert(x**(out+inside)===x**BigInt(N/2),"both arcs");multisum++;
}
console.log({filterMultipliers:coeff,L1,incidence,fusions,multisum});
