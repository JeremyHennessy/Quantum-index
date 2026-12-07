let n=0;
const ck=x=>{if(!x)throw Error('check failed');n++};
for(let m=1;m<=6;m++){
 for(let k=0;k<4**m;k++){
   const rows=Array.from({length:m},(_,i)=>Array.from({length:4*m},(_,j)=>Math.floor(j/4)===i && j%4!==((k>>(2*i))&3)?((i+j)%2?-1:1):0));
   for(let i=0;i<m;i++)for(let j=0;j<m;j++){
     const inner=rows[i].reduce((s,x,k)=>s+x*rows[j][k],0)+(i===j?1:0);
     ck(inner===(i===j?4:0));
   }
 }
}
const shared1=[1,1,1,0,0], shared2=[-1,0,0,1,1];
ck(shared1.reduce((s,x,k)=>s+x*shared2[k],0)===-1);
const rho=3-2*Math.SQRT2;
const avg=(l)=>{let z=0,m=0;for(let i=0;i<10000;i++){
 const u=Math.PI*(i+.5)/10000, c=Math.cos(2*u), w=Math.sin(u)**2*Math.exp(2*l*(c-1));
 z+=w;m+=w*(1+2*c);
}return m/z;};
ck(Math.abs(avg(0))<1e-12);
let a=0;
for(const l of [.001,.01,.1,.5,1,2,4,8]){
 const b=avg(l);ck(b>a);a=b;
 for(let t=1;t<=4;t++) for(let s=t+1;s<=6;s++)ck(b*(rho**(2*t)-rho**(2*s))>0);
}
console.log(n+' diagnostics');
