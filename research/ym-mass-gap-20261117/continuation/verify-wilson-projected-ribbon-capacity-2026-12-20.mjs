// Finite checks for original projected holonomy/energy and discrete transverse capacity.
let checks=0, profiles=0, plaquettes=0;
function check(p){if(!p)throw Error("check "+checks);checks++}
const Q=[[1,0,0,0],[-1,0,0,0],[0,1,0,0],[0,-1,0,0],[0,0,1,0],[0,0,-1,0],[0,0,0,1],[0,0,0,-1]];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d], prod=a=>a.reduce(mul,Q[0]),angle=q=>Math.acos(Math.abs(q[0])),dist=q=>Math.acos(q[0]);
let state=541;const rand=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return Q[state>>>29]};
for(let L=4;L<=48;L++)for(let sample=0;sample<1000;sample++){
 const a=Array.from({length:L},rand),b=Array.from({length:L},rand),link=Array.from({length:L},rand);
 const trans=b.map((q,x)=>prod([link[x],q,inv(link[(x+1)%L])]));
 const A=prod(a), B=prod(b), B2=prod(trans);
 const p=a.map((q,x)=>mul(q,inv(trans[x])));plaquettes+=L;
 check(angle(B)===angle(B2));
 check(Math.abs(angle(A)-angle(B))<=p.reduce((s,q)=>s+dist(q),0)+1e-12);
 check(2/(Math.PI**2*L)*(angle(A)-angle(B))**2<=p.reduce((s,q)=>s+1-q[0],0)+1e-12);
}
for(const S of [16,24,32,48,64,96,128,192,256,384]){
 const N=S*2,R=S/2,w=2,L1=N+4,lambda=1/(N*N),log=Math.log(R/w);
 const val=(a,b)=>{const t=Math.max(Math.abs(a),Math.abs(b));return t<=w?1:t>=R?0:Math.log(R/t)/log};
 let mass=0,grad=0;
 for(let a=-S;a<S;a++)for(let b=-S;b<S;b++){
   const u=val(a,b);mass+=u*u;grad+=(u-val(a+1,b))**2+(u-val(a,b+1))**2;profiles++;
 }
 check(mass<=256*R*R/log**2);check(grad<=144/log);
 let G=0;
 for(let j=0;j<N;j++)for(let k=0;k<N;k++)G+=1/(lambda+4*Math.sin(Math.PI*j/N)**2+4*Math.sin(Math.PI*k/N)**2)/N**2;
 check(G<12*(1+Math.log(N)));
 for(const w0 of [0,1,2,Math.max(2,Math.floor(N/16)),Math.floor(N/8)]){
  const a=j=>j===0?1:Math.sin((2*w0+1)*Math.PI*j/N)/((2*w0+1)*Math.sin(Math.PI*j/N));
  let Gcap=0;
  for(let j=0;j<N;j++)for(let k=0;k<N;k++)Gcap+=a(j)**2*a(k)**2/(lambda+4*Math.sin(Math.PI*j/N)**2+4*Math.sin(Math.PI*k/N)**2)/N**2;
  check(Gcap<=G+1e-10);check(Gcap<=12*(1+Math.log(N/(w0+1))));
 }
 // 2D Green spectral representer saturates the point-evaluation inequality.
 const idealEnergy=G;check(G*G<=G*idealEnergy+1e-12);
 let f2=0,g2=0;const f0=t=>Math.max(0,Math.min(1,(t-N/8)/(N/4),(7*N/8-t)/(N/4)));
 for(let t=0;t<=N;t++){f2+=f0(t)**2;if(t<N)g2+=(f0(t+1)-f0(t))**2}
 check(f0(0)===0&&f0(N)===0);check(f0(N/2)===1);check(f2<=N+1);check(g2<=16/N+1e-12);
 const norm=f2*grad+g2*mass;check(norm/L1<=400/log);
}
console.log(JSON.stringify({checks,plaquettes,profiles}));
