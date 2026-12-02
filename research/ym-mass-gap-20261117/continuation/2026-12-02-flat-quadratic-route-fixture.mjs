// Exact discrete probability arithmetic up to floating point roundoff.
// Computes the ordered-route absolute envelope; no sampling.
const conv=(a,b)=>{const c=Array(a.length+b.length-1).fill(0);
for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const range=(r)=>Array.from({length:2*r+1},(_,i)=>i-r);
const comb=[1,3,3,1],pop=m=>((m&1)>0)+((m&2)>0)+((m&4)>0);
let cases=[];
for(const L of [3,5,9,17,33])for(const J of [4,8,16,32,64]){
 let a=[1];for(let j=0;j<J;j++)a=conv(a,Array(L).fill(1/L));
 const r=(J+3)*L, g=range(r).map(z=>a[z+(a.length-1)/2]??0), u=g.map(()=>1/g.length);
 const s=[g,u], ip=Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>dot(s[i],s[j])));
 let long=0, A=0,B=0, mass=0;
 for(let k=0;k<g.length-1;k++){A+=g[k];B+=u[k];let p=A*(1-B)+B*(1-A);long+=p*p;mass+=p;}
 let trans=0;
 for(let k=0;k<8;k++)for(let l=0;l<8;l++){
   let v=1/(16*comb[pop(k)]*comb[pop(l)]);
   for(let i=0;i<3;i++)v*=ip[(k>>i)&1][(l>>i)&1];
   trans+=v;
 }
 const val=long*trans, scaled=val*L**3*J**1.5/r;
 if(!(scaled>1e-7&&scaled<10&&mass<=2*r+1e-8))throw Error("route envelope");
 cases.push(scaled);
}
console.log({cases:cases.length,min:Math.min(...cases),max:Math.max(...cases)});
