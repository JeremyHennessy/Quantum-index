// Independent arithmetic checks for the deterministic local pinning and min-max payment.
const check=(b,m)=>{if(!b) throw Error(m)};
let n=0;
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const conj=([a,b,c,d])=>[a,-b,-c,-d];
const norm2=v=>v.reduce((a,b)=>a+b*b,0);
const rot=(q,v)=>mul(mul(q,[0,...v]),conj(q)).slice(1);
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const quats=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[.5,.5,.5,.5],[.5,-.5,.5,-.5]];
for(let k=0;k<1296;k++){
 const q=Array.from({length:4},(_,j)=>quats[Math.floor(k/6**j)%6]);
 const v=Array.from({length:4},(_,j)=>[1+(j+k)%4,(j+2*k)%5-2,(k-j)%3]);
 const a=norm2(sub(v[0],rot(q.reduce(mul),v[0])));
 const b=q.reduce((s,qi,i)=>s+norm2(sub(v[i],rot(qi,v[(i+1)%4]))),0);
 check(a<=4*b+1e-10,"loop telescoping"); n++;
}
for(const L of [8,16,32]) for(const d of [L**-2,L**-2/2,L**-2/9,0.1,0.2,0.4]){
 const vals=[];
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
   vals.push(4*[x,y,z].reduce((a,k)=>a+Math.sin(Math.PI*k/L)**2,0));
 }
 const below=vals.filter(v=>v<=d).length;
 const ret=vals.reduce((a,v)=>a+Math.exp(-v/d),0);
 check(below<=Math.E*ret,"trace count");
 check(below<=8*(L**3*d**1.5+1),"finite volume floor"); n++;
}
// Constructed CDF F(u)=a*u^(9/2)+b*u^3: check direct density integral vs integration by parts.
for(const L of [8,16,32,64])for(const d of [L**-2,0.02,0.07]){
 const b=L**-3, K=2048;
 const sum=Array.from({length:K},(_,j)=>d*(j+.5)/K)
   .reduce((s,u)=>s+4.5*u**2.5+3*b*u,0)*d/K;
 const exact=(1+2/7)*d**3.5+1.5*b*d*d;
 check(Math.abs(sum-exact)<1e-6*exact,"Stieltjes signs and exponents");n++;
}
console.log(n+" arithmetic checks passed");
