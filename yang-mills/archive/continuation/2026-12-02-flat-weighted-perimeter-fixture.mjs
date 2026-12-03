// Verifies the one-dimensional factors for the pinned product weight.
// Not a simulation of the interacting fine field or a nonlinear fit.
const conv=(a,b)=>{const out=Array(a.length+b.length-1).fill(0);
 for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)out[i+j]+=a[i]*b[j];return out;};
const norm2=a=>a.reduce((s,x)=>s+x*x,0);
function current(L,J){
 const uniform=Array(L).fill(1/L);let w=[1];for(let j=0;j<J;j++)w=conv(w,uniform);
 const long=conv(w,Array(L).fill(1));
 const transverse=Array.from({length:w.length+L},(_,i)=>(w[i]??0)-(w[i-L]??0));
 return 2*norm2(long)*norm2(transverse)*norm2(w)**2;
}
let out=[];
for(let L of [3,5,9,17,33])for(let J of [4,8,16,32,64]){
 const value=current(L,J),scaled=L*L*J**3*value;
 if(!(scaled>0.02&&scaled<100))throw Error("scaling diagnostic");
 out.push({L,J,value,scaled});
}
// Check product-form current against explicit 4D perimeter deposition.
{
 const L=3,J=4, P=conv(conv([1/3,1/3,1/3],[1/3,1/3,1/3]),conv([1/3,1/3,1/3],[1/3,1/3,1/3]));
 const D=new Map();
 const deposit=(a,x,s)=>{let k=[a,...x].join(",");D.set(k,(D.get(k)??0)+s);};
 for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++)for(let k=0;k<P.length;k++)for(let l=0;l<P.length;l++){
   const s=P[i]*P[j]*P[k]*P[l];
   for(let t=0;t<L;t++){deposit(0,[i+t,j,k,l],s);deposit(0,[i+t,j+L,k,l],-s);
                       deposit(1,[i+L,j+t,k,l],s);deposit(1,[i,j+t,k,l],-s);}
 }
 const exact=norm2([...D.values()]);
 if(Math.abs(exact-current(L,J))>1e-13)throw Error("explicit perimeter");
}
console.log({n:out.length,min:Math.min(...out.map(x=>x.scaled)),max:Math.max(...out.map(x=>x.scaled))});
