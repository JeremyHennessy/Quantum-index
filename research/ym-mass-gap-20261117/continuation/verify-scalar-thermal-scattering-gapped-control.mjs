const pi=Math.PI;
const n=x=>1/Math.expm1(x);
const check=(a,b)=>{if(Math.abs(a-b)>2e-7*Math.max(1e-12,Math.abs(b))) throw Error(a+" != "+b);};
function quad(f,a,b,N=64000){let s=f(a)+f(b);for(let i=1;i<N;i++)s+=(i%2?4:2)*f(a+(b-a)*i/N);return (b-a)*s/(3*N);}
let count=0;
for(const B of [.5,1,3,7]) for(const p of [.4,1,4]) for(const frac of [.1,.4,.8]){
const w=frac*p, u=(p-w)/2, d=p*p-w*w;
const direct=quad(e=>n(B*e)*(1+n(B*(e+w))),u,u+55/B);
const exact=Math.log((-Math.expm1(-B*(u+w)))/(-Math.expm1(-B*u)))/(B*(-Math.expm1(-B*w)));
check(direct,exact);
const original=quad(e=>{let z=1-d/(2*e*(e+w));return (e*(e+w))**2*(1-z)**2*n(B*e)*(1+n(B*(e+w)))/(8*pi*pi*p);},u,u+55/B);
check(original,d*d*exact/(32*pi*pi*p));
const mirror=quad(e=>n(B*(e+w))*(1+n(B*e)),u,u+55/B);
check(mirror,Math.exp(-B*w)*exact); count+=3;
}
for(const B of [.5,1,3,7]) for(const p of [.4,1,4]) for(const m of [.3,1,2]){
const u=Math.hypot(m,p/2);
check(quad(e=>n(B*e)*(1+n(B*e)),u,u+55/B), n(B*u)/B);count++;
}
for(const B of [.5,1,3]){
const p=1e-5;
check(p*n(B*p/2)*B/2,1-B*p/4);
const leading=quad(x=>x**4*n(x)*(1+n(x)),1e-8,55);
check(leading,24*pi**4/90); count+=2;
}
console.log(count+" cross-checks passed");
