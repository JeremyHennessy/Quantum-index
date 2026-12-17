// Independent floating-point Hessian replay of the analytic torus argument.
// Quaternion triples are Taylor coefficients, so twice their quadratic coefficient is W''.
const Q=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const aq=(a,b)=>a.map((v,i)=>v+b[i]),q0=[0,0,0,0];
const inv=q=>q.map(([w,x,y,z])=>[w,-x,-y,-z]);
const prod=(a,b)=>a.map((_,k)=>a.slice(0,k+1).map((x,j)=>Q(x,b[k-j])).reduce(aq,q0));
const hz=t=>[Math.cos(t/2),0,0,Math.sin(t/2)];
const B=4*Math.PI;let count=0;
function h(x,y){let re=0,im=0;for(let j=-10;j<=10;j+=2){const w=Math.exp(-B/2*(x+j/2)**2),a=2*Math.PI*j*y;re+=Math.cos(a)*w;im+=Math.sin(a)*w;}return [re,im];}
const mk=(link,x,y)=>{const v=[0,x/2,y/2,0];return [link,Q(v,link),Q([-(x*x+y*y)/8,0,0,0],link)];};
let prev=Infinity;
for(const N of [12,18,24,36,48]){
 const ell=1/N, get=(i,j)=>links[((i+N)%N)*N+((j+N)%N)],links=[];
 let norm=0;
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
  const x=i/N,y=j/N,p=h(x+ell/2,y).map(v=>Math.SQRT2*ell*v),u=h(x,y+ell/2).map(v=>Math.SQRT2*ell*v);
  const ang=B*x*ell/2, a=Math.cos(ang)*u[1]+Math.sin(ang)*u[0],b=Math.sin(ang)*u[1]-Math.cos(ang)*u[0];
  norm+=p[0]**2+p[1]**2+a*a+b*b;
  links.push([mk(hz(i===N-1?-B*y:0),p[0],p[1]),mk(hz(B*x*ell),a,b)]);
 }
 let curv=0,lin=0,e0=0;
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){
  const [x,y]=get(i,j), w=prod(prod(prod(x,get(i+1,j)[1]),inv(get(i,j+1)[0])),inv(y));
  e0+=1-w[0][0];lin-=w[1][0];curv-=2*w[2][0];
 }
 const scaled=curv/(ell**2*norm),err=Math.abs(scaled+B/4);
 if(!(Math.abs(lin)<1e-10&&Math.abs(e0-N*N*(1-Math.cos(B*ell*ell/2)))<1e-9&&scaled<0&&err<prev))throw Error("flux fixture N="+N+" ratio="+scaled);
 ++count;prev=err;console.log({N,scaled,err});
}
if(!(prev<.035))throw Error("refinement check");
console.log("PASS "+count+" flux mesh cross-checks");
