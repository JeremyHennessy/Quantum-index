// Numerical inequality and exact normalization fixtures for the full signed source proof.
let count=0;
const A=(x)=>{if(!x)throw Error('assertion '+count);count++;};
for(const B of [1,1.25,2,4,9,13,25,64,127,256]){
 for(const g of [0.00001,.001,.02,.15,.5,1]){
  const x=4*B*g;for(let n=Math.ceil(32*B);n<Math.ceil(32*B)+300;n++){
   const m=Math.floor(n/2),R=2*(n-m+1);
   A(m>=n/3&&R>=n&&x<=n/8);
   A(x+R*(1+Math.log(x/R))<=-n/2);
   A(x-B*n*n/40<=-n/2);
  }
  A(Math.ceil(64*(1+B))/4>=6*B);
 }
}
for(let V=2;V<=80;V++)for(let i=0;i<V;i++)for(let j=0;j<V;j++){
 let re=0,im=0;for(let k=0;k<V;k++){
  const a=2*Math.PI*k*(i-j)/V;re+=Math.cos(a)/V;im+=Math.sin(a)/V;
 }
 A(Math.hypot(re-Number(i===j),im)<1e-12);
}
for(let B=1;B<=60;B++)for(let j=1;j<=100;j++){
 const w=j/(100*B);A(1-Math.exp(-B*w)<=Math.min(1,B*w));
}
console.log(count+' checked inequalities/identities; finite Fourier check uses 1e-12 tolerance.');
