// Exact scales in the two-band signed split and dyadic cutoff. Run with Node.
let checks=0;
const check=(x,y)=>{if(x!==y)throw Error(x+' != '+y);checks++};
const a=23n,b=43n,J=3n,d=2n,den=32n;
if(a<=9n*d||b<=3n*J+9n*d)throw Error('parameter admission');
for(let R=-96n;R<=96n;R++){
 const Ec=(a+b)*den,w=2n*J*(R<0n?-R:R),split=2n*d*R*R;
 const Ep=Ec+J*R,Em=Ec-J*R;
 if(Ep<(a+b-3n*J)*den||Em<(a+b-3n*J)*den)throw Error('vacuum floor');
 check((Ep-Em)**2n,w*w);
 check(split*split*(4n*J**4n),d*d*w**4n);
 check(a*den**2n+d*R*R+b*den**2n-d*R*R,(a+b)*den**2n);
 check((R===0n&&split===0n)?1n:0n,R===0n?1n:0n);
}
for(let i=-1;i<=1;i+=2)for(let j=-1;j<=1;j+=2)for(let k=-1;k<=1;k+=2)if((i+j+k)%2===0)throw Error('zero level singular');
for(let i=1n;i<=30n;i++){
 const d=2n**i, p=(k)=>2n**k-1n, fw=p(5n)*d**5n, comm=p(6n)*d**5n;
 // Lower/upper commutator shell cost is proportional to eta; forward is constant.
 check(fw/d**5n,p(5n));
 check(comm*d/d**6n,p(6n));
 if(i>1n)check((p(6n)*d**5n)*(d/2n)**6n*2n,(p(6n)*(d/2n)**5n)*d**6n);
 // Exact accumulation of weights after paying eta^-5, common denominator.
 const commSum=Array.from({length:Number(i)},(_,j)=>d/(2n**BigInt(j+1))).reduce((u,v)=>u+v,0n);
 check(commSum,d-1n);
}
console.log(checks+' exact finite-scale identities');