// Independent convolution and exact bounded-link dependency controls.
const ok=(x,s)=>{if(!x)throw Error(s)};
const sq=x=>x*x;
function kin(N){
 const a=3*N, den=Array.from({length:a-1},(_,i)=>Math.log(i+1)).reduce((s,x)=>s+x,0);
 return x=>{const y=a+Math.sqrt(N)*x;return y<=0?0:Math.exp(Math.log(N)/2+(a-1)*Math.log(y)-y-den);};
}
function prior(N,amplitude){
 let w=2**(-N);const s=[];
 for(let i=0;i<=N;i++){s.push([(2*i-N)*amplitude/Math.sqrt(N),w]);w*= (N-i)/(i+1);}
 return s;
}
function run(N,amplitudes){
 const g=kin(N),spec=amplitudes.map(x=>prior(N,x)),k=spec.length,varm=amplitudes.reduce((s,x)=>s+x*x,0)/k,coef=varm/(3+varm);
 let regression=0,mass=0,second=0,dx=.025;
 for(let i=0;i<2240;i++){
  const x=-28+(i+.5)*dx;
  let a=0,b=0;
  for(const z of spec)for(const [y,w] of z){const d=w*g(x-y)/k;a+=d;b+=d*y;}
  if(a>0){mass+=dx*a;regression+=dx*sq(b-coef*x*a)/a;second+=dx*a*x*x;}
 }
 ok(Math.abs(mass-1)<1e-7&&Math.abs(second-(3+varm))<1e-5,"true gamma convolution moments");
 return regression;
}
let series=[];
for(const amp of [.5,1,2]){
 const q=[12,48,192].map(n=>run(n,[amp]));
 ok(q[0]>q[1]&&q[1]>q[2]&&q[2]<q[0]/6,"conditional nonlinear debit decreases at fixed conditional variance");
 series.push({amp,q});
}
const mix=[12,48,192].map(n=>run(n,[.5,2]));
ok(mix[2]>.01,"ambient variance mixture not eliminated by separate conditional linearity");
let torus=0;
for(const L of [6,8,10]){
 const dim=3,ids=(x,y,z,i)=>(((z%L)*L+y%L)*L+x%L)*3+i;
 const split=new Map;
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
  const S=[x,y,z];
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const U=S.slice(),V=S.slice();U[i]++;V[j]++;
   const face=[[...S,i],[...S,j],[...U,j],[...V,i]].map(a=>ids(...a));
   ok(new Set(face).size===4,"nonaliasing face");
   for(const e of face)split.set(e,(split.get(e)||0)+1);
   torus++;
  }
 }
 ok(split.size===3*L**3&&[...split.values()].every(d=>d===4),"original overlap degrees");
}
console.log(JSON.stringify({series,mix,torus,convolutions:12}));

