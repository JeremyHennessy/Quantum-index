// Sine-mode covariance, independent elimination/Cholesky, dense tilt and nonlinear quadrature.
let n=0;const ok=(x,m)=>{if(!x)throw Error(m);n++};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function white(A,b) {const L=A.map(r=>r.map(()=>0)),f=[];for(let i=0;i<A.length;i++){for(let j=0;j<=i;j++){let u=A[i][j];for(let k=0;k<j;k++)u-=L[i][k]*L[j][k];L[i][j]=i===j?Math.sqrt(u):u/L[j][j];}f[i]=(b[i]-dot(L[i].slice(0,i),f))/L[i][i];}return f;}
function solve(A,b) {const M=A.map((r,i)=>[...r,b[i]]),n=b.length;for(let k=0;k<n;k++)for(let i=k+1;i<n;i++){const q=M[i][k]/M[k][k];for(let j=k;j<=n;j++)M[i][j]-=q*M[k][j];}const x=Array(n).fill(0);for(let i=n-1;i>=0;i--)x[i]=(M[i][n]-dot(M[i].slice(i+1,n),x.slice(i+1)))/M[i][i];return x;}
for(const h of [24,48,96,192,384])for(const g of [1,2,4]){
 function cv(i,j){let x=0;for(let k=1;k<h;k++){const s=Math.sin(Math.PI*k/(2*h));x+=Math.sqrt(g)*s/Math.sqrt(1+g*s*s)*Math.sin(Math.PI*k*i/h)*Math.sin(Math.PI*k*j/h);}return 2*x/h;}
 const a=h/6,b=5*h/6,I=Array(h/4+1).fill(0).map((_,i)=>3*h/8+i),U=I.map(i=>I.map(j=>cv(i,j))),x=I.map(i=>cv(a,i)/Math.sqrt(cv(a,a))),y=I.map(i=>cv(b,i)/Math.sqrt(cv(b,b)));
 const xr=white(U,x),yr=white(U,y),aa=dot(xr,xr),bb=dot(yr,yr),c=dot(xr,yr),r=cv(a,b)/Math.sqrt(cv(a,a)*cv(b,b));
 ok(Math.abs(c-dot(x,solve(U,y)))<1e-11,'cross solve');ok(Math.abs(aa-dot(x,solve(U,x)))<1e-11,'variance solve');ok(Math.abs(bb-dot(y,solve(U,y)))<1e-11,'reflected solve');
 ok(aa*h*h>0.1&&aa*h*h<4&&bb*h*h>0.1&&bb*h*h<4,'full block regression order');
 const tau=1/1.001,d=r+(tau-1)*c,X=1+(tau-1)*aa,Y=1+(tau-1)*bb;
 ok(Math.abs(d)>Math.abs(r)/2&&X*Y>d*d,'dense tilt lower');
 const v=4*d*d/((1+2*X)*(1+2*Y)),s=(1+2*X)*(1+2*Y);
 const exact=s**(-1.5)*Math.expm1(-1.5*Math.log1p(-v));
 ok(exact*h**4>0.001&&exact*h**4<0.1,'positive sharp rate');
}
function norm(t,u,c){let sum=0,z=0,z4=0,step=.0625;for(let x=-6;x<=6;x+=step)for(let y=-6;y<=6;y+=step){const p=Math.exp(-(x*x+y*y)/2-c*((x+t+2*(y+u))**4+(2*(x+t)-(y+u))**4));sum+=p;const L=(x+y)/Math.SQRT2;z+=p*L*L;z4+=p*L**4;}return [sum,z/sum,z4/sum];}
for(const c of [.001,.02,.2,.8]){const [base,m2,m4]=norm(0,0,c);ok(m2<1&&m4<3,'moments');for(const a of [.5,1,2])for(const b of [-2,-1,0,1,2])ok(norm(a,b,c)[0]<base,'gaussian convolution maximum');}
console.log(n+' numerical consistency checks passed');
