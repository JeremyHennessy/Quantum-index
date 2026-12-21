import assert from 'node:assert/strict';
let n=0;
const y=(x,m)=>{n++;assert.ok(x,JSON.stringify(m));};
const near=(a,b)=>y(Math.abs(a-b)<=2e-10*Math.max(1,Math.abs(a),Math.abs(b)),[a,b]);
for(let N=5;N<=11;N++) for(const T of [[[3,1],[1,4]],[[2,1],[1,2]],[[7,3],[3,2]]]) {
 const groups=new Map();let Z=0,FG=0,retained=0;
 for(let k=0;k<2**N;k++){
  const x=Array.from({length:N},(_,i)=>(k>>i)&1);
  const w=x.reduce((p,a,i)=>p*T[a][x[(i+1)%N]],1),f=2*x[1]-1,g=3*x[3]-2;
  const j=k&~10,a=groups.get(j)||[0,0,0,0];
  a[0]+=w;a[1]+=w*f;a[2]+=w*g;a[3]+=w*f*g;groups.set(j,a);Z+=w;FG+=w*f*g;
 }
 for(const [w,f,g,fg] of groups.values()){y(BigInt(fg)*BigInt(w)===BigInt(f)*BigInt(g));retained+=f*g/w;}
 near(FG/Z,retained/Z);
}
for(const B of [.25,1,3,16])for(const gap of [.0001,.04,.2,1,4,99])for(let j=1;j<=45;j++){
 const d=B*j/180,C=t=>Math.exp(-t*gap)+Math.exp(-(B-t)*gap);
 const e=1.5*C(0)-2*C(d)+.5*C(2*d);
 y(e>=-1e-13,[B,gap,d,e]);y(e<=d*gap*(-Math.expm1(-B*gap))+1e-13);
 const c=t=>C(t)/(2*gap*(-Math.expm1(-B*gap)));
 const v=Math.tanh(gap*d)/(2*gap),cv=c(0),cp=c(d),cq=c(2*d);
 near((2*cp*cp/(cv+cq)+v)/cv,1);
 const frac=v/cv;near((4*(cv-v)*v+2*v*v)/(2*cv*cv),2*frac-frac*frac);
 y(frac>0&&frac<=1+1e-15);y(frac<=B*d*gap**2/2+1e-15);
}
console.log(n+' finite arithmetic checks passed');
