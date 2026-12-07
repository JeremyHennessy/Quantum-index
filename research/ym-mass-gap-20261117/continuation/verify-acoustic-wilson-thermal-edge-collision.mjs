let checks=0;
const assert=(condition,label)=>{if(!condition)throw Error(label);checks++;};
const close=(a,b,t=1e-10)=>Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b));
const u=new Map(),w=new Map();
for(let a=0;a<3;a++){let k=Array(6).fill(0),j=k.slice();k[3+a]=2;j[3+a]=j[a]=1;u.set(k.join(),1/Math.sqrt(3));w.set(j.join(),1/Math.sqrt(3));}
let hop=0;
for(const [sig,coeff] of u){const z=sig.split(',').map(Number);for(let a=0;a<3;a++)if(z[3+a]){const q=z.slice();q[3+a]--;q[a]++;hop+=coeff*(w.get(q.join())||0)*Math.sqrt(z[3+a]*q[a]);}}
assert(close(hop,Math.sqrt(2)), 'Fock hop');
for(const h of [8,16,32,64,128,256,512,1024]) {
 let sum=0;for(let i=1;i<h;i++)sum+=2/h*Math.sin((h-3)*i*Math.PI/h)*Math.sin((h-1)*i*Math.PI/h);
 assert(close(sum,0),'orthogonality');
 for(const g of [2,3,5,11]) {
 const e=r=>2*Math.asinh(Math.sqrt(g)*Math.cos(Math.PI*r/(2*h)));
 const [ej,ek]=[e(3),e(1)],om=ek-ej;
 const target=2*Math.PI**2*Math.sqrt(g/(1+g));
 assert(om>0&&Math.abs(h*h*om/target-1)<13/h**2, 'edge Taylor');
 const sq=hop**2*4/h**2*Math.tanh(ej/2)*Math.tanh(ek/2);
 assert(close(sq*h*h,8*Math.tanh(ej/2)*Math.tanh(ek/2)),'weight');
 for(const N of [4,6,8]) {
 const b=Math.exp(-N*ej),c=Math.exp(-N*ek);
 const fn=(b,t)=>1/((1-b)*(1-2*b*Math.cos(t)+b*b));
 for(let x=0;x<=64;x++){
 const t=Math.PI*x/64, a=fn(b,t)*fn(c,t);
 assert(a>0&&a<=fn(b,0)*fn(c,0)*(1+1e-15),'twist positivity ratio');
 }
 const a=sq*Math.exp(-N*(3*ek+ej)/2)*(1-b)**3*(1-c)**3;
 assert(Number.isFinite(a/om**5/h**8)&&a/om**5/h**8>0, 'scaled lower bound');
 }
 }
}
console.log(checks+' independent finite checks passed');
