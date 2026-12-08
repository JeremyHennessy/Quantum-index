const I=[1,0,0,0],zero=[0,0,0,0];
const add=(p,q)=>p.map((x,i)=>x+q[i]),sc=(x,q)=>q.map(y=>x*y),con=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
function exp(t,w){const n=Math.hypot(...w.slice(1));return n?add(sc(Math.cos(n*t),I),sc(Math.sin(n*t)/n,w)):I;}
function qpow(w,k){let p=I;while(k--)p=mul(p,w);return p;}
const fact=[1,1,2,6,24];
function conv(P,Q){return fact.map((_,k)=>P.slice(0,k+1).reduce((p,v,i)=>add(p,mul(v,Q[k-i])),zero));}
let count=0,signs=0;
for(let i=1;i<=2048;i++){
 const d=Array.from({length:4},(_,j)=>[0,Math.sin(i+5*j),Math.cos(2*i+j),Math.sin(3*j-i*2)]);
 const base=Array.from({length:4},(_,j)=>exp(2,d[(j+1)%4]));
 for(const a of [1/5,1/8,1/16,1/37]){
 let jet=[I,zero,zero,zero,zero],exact=I;
 const t=.45, B=d.reduce((s,p)=>s+Math.hypot(...p),0)*a*t;
 for(let j=0;j<4;j++){
   let v=mul(exp(a*t,d[j]),base[j]);
   let w=fact.map((f,k)=>sc((a*t)**k/f,mul(qpow(d[j],k),base[j])));
   if(j>=2){v=con(v);w=w.map(con);}
   exact=mul(exact,v);jet=conv(jet,w);
 }
 const val=jet.reduce((p,v)=>add(p,v),zero)[0];
 if(Math.abs(val-exact[0])>B**5/120+1e-13)throw Error('Taylor remainder');
 count++;
 }
}
for(let N=2;N<=24;N+=2){
 const step=(x,i)=>x.map((u,j)=>i===j?(u+1)%N:u);
 const s=(x,i)=>x.slice(0,i).reduce((n,v)=>n+v,0)&1;
 for(let j=0;j<N;j++)for(let k=0;k<N;k++)for(let u=0;u<4;u++)for(let v=u+1;v<4;v++){
  const x=[j,k,N-1,j];if((s(x,u)+s(step(x,u),v)+s(step(x,v),u)+s(x,v))%2!==1)throw Error("center seam");
  signs++;
 }
}
console.log({quaternionTaylorChecks:count,centerPlaquetteChecks:signs});
