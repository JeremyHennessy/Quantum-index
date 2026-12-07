// Independent numerical controls; run with node.
let checks=0;
const ok=(a,m)=>{if(!a)throw Error(m);checks++}, C=(x,y,t=1e-12)=>Math.abs(x-y)<t;
function cov(h,g,i,j){let v=0;for(let k=1;k<h;k++){let s=Math.sin(Math.PI*k/(2*h));v+=Math.sqrt(g)*s/Math.sqrt(1+g*s*s)*Math.sin(Math.PI*k*i/h)*Math.sin(Math.PI*k*j/h);}return 2*v/h;}
function detExp(x,y,d,t){return (1+2*t*(x+y)+4*t*t*(x*y-d*d))**(-1.5);}
function direct(x,y,d,t){const ang=.5*Math.atan2(2*d,x-y),a=Math.cos(ang),b=Math.sin(ang);const h=a*a*x+2*a*b*d+b*b*y,l=b*b*x-2*a*b*d+a*a*y;return (1+2*t*h)**(-1.5)*(1+2*t*l)**(-1.5);}
for(const h of [24,48,96,192,384]) for(const g of [1,2,4]) {
 const i=h/6,j=5*h/6,lo=3*h/8,hi=5*h/8,L=hi-lo+1;
 let vv=0,uu=0,ww=0;
 // Work mode by mode, independent of the block-kernel estimate.
 for(let k=1;k<h;k++){const s=Math.sin(Math.PI*k/(2*h)),e=Math.sqrt(g)*s/Math.sqrt(1+g*s*s)*2/h;
 let p=0;for(let m=0;m<L;m++)p+=Math.sin(Math.PI*(m+1)/(L+1))*Math.sin(Math.PI*k*(lo+m)/h);
 vv+=e*p*p;uu+=e*p*Math.sin(Math.PI*k*i/h);ww+=e*p*Math.sin(Math.PI*k*j/h);}
 const v=cov(h,g,i,i),w=cov(h,g,j,j),r=cov(h,g,i,j)/Math.sqrt(v*w),u=uu/Math.sqrt(vv*v),b=ww/Math.sqrt(vv*w),q=r-u*b;
 ok(r<0&&u<0&&b<0&&q<0,'signs');
 ok(h*h*Math.abs(r)>.2&&h*h*Math.abs(r)<.5,'base order');
 ok(h*Math.abs(u)>.3&&h*Math.abs(u)<12&&C(u,b,1e-10),'middle order/reflection');
 for(const tau of [0.1,1,3,h*h]){
 const x=1+u*u*(tau-1),y=1+b*b*(tau-1),d=r+u*b*(tau-1);
 ok(x*y>d*d,'positivity');
 for(const t of [.125,.5,1]){
 const o=detExp(x,y,d,t)-(1+2*t*x)**(-1.5)*(1+2*t*y)**(-1.5);
 ok(C(direct(x,y,d,t),detExp(x,y,d,t)),'rotation vs determinant');
 if(tau===1)ok(C(d,r)&&C(x,1),'neutral tilt');
 if(tau===h*h)ok(o>1e-8,'macroscopic bounded witness');
 }
 }
 const V=[.4,2,7],P=[.15,.65,.2], es=(f)=>V.reduce((s,z,k)=>s+P[k]*f(z),0);
 const x=z=>1+u*u*(z-1),y=z=>1+b*b*(z-1),d=z=>r+u*b*(z-1);
 const wick=es(z=>9*x(z)*y(z)+6*d(z)**2)-9*es(x)*es(y);
 ok(C(wick,6*es(z=>d(z)**2)+9*u*u*b*b*(es(z=>z*z)-es(z=>z)**2),1e-13),'mixture Wick');
}
console.log(checks+' numerical consistency checks passed');
