// Numerical endpoint Laplace calibration, after factoring the dominant exponential.
const lap=(fn,n=40000)=>{let z=0,h=42/n;for(let i=0;i<n;i++){const y=(i+.5)*h;z+=h*Math.exp(-y)*fn(y);}return z;};
const gamma=Math.sqrt(Math.PI)/2, out=[];
for(const u of [.08,.25,.55,1.1,1.75]) {
 const x=u*u/2, theo=Math.sqrt(x*(2-x))/(Math.sqrt(2)*gamma);
 const ff=l=>lap(y=>{const v=x+y/l;return v<2?Math.sqrt(v*(2-v)):0;})/
             lap(y=>y<2*l?Math.sqrt(y*(2-y/l)):0);
 const a=ff(1e4),b=ff(1e6);
 if(Math.abs(b/theo-1)>2e-4||Math.abs(b-theo)>Math.abs(a-theo))throw Error("endpoint calibration");
 out.push({u,rel:b/theo-1});
}
console.log(out);
