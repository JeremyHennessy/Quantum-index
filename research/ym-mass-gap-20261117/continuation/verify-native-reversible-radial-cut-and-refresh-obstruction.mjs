// Exact rational radial group/Jacobian checks and lazy noncommutative path bound.
const ck=(b,m)=>{if(!b)throw Error(m);};
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const R=(a,b=1n)=>{if(b<0n){a=-a;b=-b} const g=gcd(a,b);return [a/g,b/g];};
const add=(x,y)=>R(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const sub=(x,y)=>add(x,[-y[0],y[1]]);
const mul=(x,y)=>R(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>mul(x,R(y[1],y[0]));
const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const less=(x,y)=>x[0]*y[1]<y[0]*x[1];
const min=(x,y)=>less(x,y)?x:y;
const pow=(x,n)=>{let y=R(1n);for(let i=0;i<n;i++)y=mul(y,x);return y;};
const neg=x=>[-x[0],x[1]];
const one=R(1n),two=R(2n);
function radial(x,r){
 const z=pow(r,2), cos=div(add(one,z),sub(one,z)), sin=div(mul(two,r),sub(one,z));
 const d=sub(cos,mul(x,sin)),y=div(sub(mul(x,cos),sin),d);
 return {y,j:div(one,pow(d,3))};
}
let inverse=0,flux=0,velocity=0;
for(let i=-13;i<=13;i++)for(let j=-9;j<=9;j++)for(let k=1;k<=6;k++){
 const x=R(BigInt(i),13n),r=R(BigInt(j),11n);
 const a=radial(x,r),b=radial(a.y,neg(r));
 ck(eq(x,b.y)&&eq(mul(a.j,b.j),one),"exact radial inverse and Haar Jacobian cocycle");inverse++;
 const p=R(BigInt(1+k+i*i),3n),q=R(BigInt(2+k+j*j),5n);
 const f=min(p,mul(a.j,q)), rev=mul(a.j,min(q,mul(b.j,p)));
 ck(eq(f,rev),"non-Haar Hastings flux with actual Jacobian");flux++;
 if(i!==-13&&i!==13&&j!==0){ck(!eq(a.y,x),"radial coordinate and spatial action genuinely move");velocity++;}
}
const N=7,base=16n;
const dot=(a,b)=>a.reduce((z,x,i)=>z+x*b[i],0n);
const mat=k=>{
 // A lazy heat bath on the specified edge, rational denominator 16.
 const u=k%N,v=(u+1+(k%3))%N, w=BigInt(1+(k%6));
 return Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>{
  if(i!==u&&i!==v)return i===j?base:0n;
  if((i===u&&j===v)||(i===v&&j===u))return w;
  return i===j?base-w:0n;
 }));
};
const act=(A,x)=>A.map(a=>dot(a,x));
let suites=0,noncommute=0;
for(let z=0;z<600;z++){
 const f=Array.from({length:N},(_,i)=>BigInt((i*i+z*i*17+z*z)%67-33));
 const m=2+z%12, seq=Array.from({length:m},(_,j)=>mat(4+z*13+j*j+z*j*3));
 let v=f,sum=0n;
 for(const A of seq){
   sum+=base*dot(f,f)-dot(f,act(A,f));
   v=act(A,v);
 }
 const den=base**BigInt(m), loss=den*dot(f,f)-dot(f,v);
 ck(loss>=0n && base*loss<=2n*den*sum,"exact noncommuting lazy path energy bound");suites++;
 if(act(seq[1],act(seq[0],f)).some((v,i)=>v!==act(seq[0],act(seq[1],f))[i]))noncommute++;
}
let numericalTaylor=0;
for(let i=1;i<=40;i++)for(let j=-15;j<=15;j++)for(const B of [1,10,100,1000,10000]){
 const th=i/67, w=th/2+j/70, v=Math.sin(th),x=Math.cos(th);
 const s=(j-3)/120, be=(i%11+1)/7;
 const hsp=4*(1-x),ht=1-Math.cos(th+w);
 const u=s*be,c=Math.cosh(u),sn=Math.sinh(u),d=c-x*sn;
 const xn=(x*c-sn)/d,vn=v/d;
 const delta=B*( (4+Math.cos(w))*(xn-x)-Math.sin(w)*(vn-v))-1.5*Math.log(d);
 const der=B*((4+Math.cos(w))*(-be*(1-x*x))-Math.sin(w)*be*x*v)+1.5*be*x;
 const Z=be*be*(1+B*(hsp+ht));
 ck(Math.abs(delta-s*der)<=30*s*s*Z+1e-9,"thermal Hessian controls exact active radial Taylor residual");
 numericalTaylor++;
}
console.log({inverse,flux,active_radial_changes:velocity,exact_paths:suites,noncommuting_path_samples:noncommute,numericalTaylor});

