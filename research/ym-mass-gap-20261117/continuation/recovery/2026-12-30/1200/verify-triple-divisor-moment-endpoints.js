let checks=0,cases=0,zero=0,maxdiff=0;function assert(x){if(!x)throw Error("check "+checks);checks++}
for(let q=11;q<=128;q++)for(let h=0;h<=7;h++){
 let n=8*q+h,r=q+1,E=n-3*r,L=n-5*r,s=2*q+1;
 for(let t=Math.max(0,6-h);t<Math.ceil((q+7-h)/2);t++)for(let j=Math.floor((L-r-1)/3)+1;j<=q;j++){
  let a=L-2*j,d=n-j-6*r,f=Math.floor((L-r-j-1)/2)+1,P=2*j+2*r,U=2*(s-t)-a,D=P+(L-U)/2,l=Math.max(0,D-L),b=Math.min(P,D),N=Math.max(0,b-l+1),R=2*j+1,kmin=Math.max(0,(L-U)/2);
  assert(Number.isInteger(D)&&Number.isInteger(kmin));assert(d>=0&&f>=0&&a>=0&&U>=0);
  let z=Math.min(N,Math.max(0,Math.min(N,d-l))+Math.max(0,Math.min(N,b-(P-f)))),bound=Math.max(0,Math.min(R,N)-z-kmin);
  const x=j/q,y=t/q,lim=q*Math.max(0,x<=1-y/2?5.5*x-4:3.5*x-2-y);
  maxdiff=Math.max(maxdiff,Math.abs(bound-lim));assert(Math.abs(bound-lim)<=20);
  if(bound===0)zero++;cases++;
 }
}
console.log(JSON.stringify({checks,cases,zero,maxdiff,integral:229/264-31/66*Math.sqrt(31/11),scope:"actual integer valuation and rank-cap endpoints; bounded offsets analytic"}));
