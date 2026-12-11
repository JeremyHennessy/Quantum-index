import assert from "node:assert/strict";
export function verify(assert) {
 const ch=[[1n],[0n,1n]],H=[1n];
 for(let k=1;k<24;k++){let s=0n;for(let j=0;j<k;j++)s+=H[j]*H[k-1-j];H.push(s);}
 for(let n=2;n<14;n++){
  const p=Array(n+1).fill(0n);ch[n-1].forEach((u,i)=>p[i+1]+=u);ch[n-2].forEach((u,i)=>p[i]-=u);ch.push(p);
 }
 const mul=(p,q)=>{const s=Array(p.length+q.length-1).fill(0n);p.forEach((a,i)=>q.forEach((b,j)=>s[i+j]+=a*b));return s;};
 const Haar=(...ns)=>ns.map(n=>ch[n]).reduce(mul,[1n]).reduce((s,a,i)=>s+(i%2?0n:a*H[i/2]),0n);
 const f=(a,b,c)=>Number(c>=Math.abs(a-b)&&c<=a+b&&(a+b+c)%2===0);
 let triple=0,quad=0;
 for(let a=0;a<8;a++)for(let b=0;b<8;b++)for(let c=0;c<8;c++){
  assert.equal(Haar(a,b,c),BigInt(f(a,b,c)));triple++;
  for(let d=0;d<8;d++){let q=0;for(let k=0;k<=14;k++)q+=f(a,b,k)*f(c,d,k);
   assert.equal(Haar(a,b,c,d),BigInt(q));quad++;
  }
 }
 assert.equal(Haar(2,2,2,2),3n);assert.equal(Haar(1,1,0,0),1n);
 const cache=new Map();
 function ratios(x){
  if(cache.has(x))return cache.get(x);
  const M=Math.ceil(8*x)+400,r=new Float64Array(M+2);
  for(let m=M;m>=0;m--)r[m]=x/(2*(m+1)+x*r[m+1]);
  cache.set(x,r);return r;
 }
 const g=(x,n)=>{let a=0;const r=ratios(x);for(let m=1;m<=n;m++)a+=x*x*(1/r[m]-r[m]-(2*m+1)/x);return a;};
 const degree=18;
 const page=(groups,marks)=>{
  const m=n=>marks.reduce((s,[x,u])=>s+u*g(x,n),0);
  const d=[1],h=[0];let w=1;
  for(let n=1;n<=degree;n++){w*=Math.exp(groups.reduce((s,[x,k])=>s+k*Math.log(ratios(x)[n]),0));d.push((n+1)*w);h.push(d[n]*m(n));}
  return {d,h,w:d[1]/2,m:m(1)};
 };
 function compare(a,b,B) {
  const rows=[];let z=0,sa=0,sb=0,sab=0,p0=0,xx=0;
  for(let i=0;i<8192;i++){
   const t=Math.PI*(i+.5)/8192,x=2*Math.cos(t),m=2/8192*Math.sin(t)**2*Math.exp(B*(x/2-1));
   const C=[1,x];for(let n=2;n<=degree;n++)C.push(x*C.at(-1)-C.at(-2));
   const p=h=>h.reduce((s,g,i)=>s+g*C[i],0);
   const D=p(a.d),E=p(b.d),N=p(a.h),M=p(b.h),v=m*D*E;
   assert(D>0&&E>0);
   z+=v;sa+=m*N*E;sb+=m*D*M;sab+=m*N*M;p0+=m;xx+=m*x;
   rows.push([v,N/D,M/E,m,x]);
  }
  const aa=sa/z,bb=sb/z,mx=xx/p0;
  let cov=0,varx=0;
  for(const [v,h,k,m,x] of rows){cov+=v/z*(h-aa)*(k-bb);varx+=m/p0*(x-mx)**2;}
  const direct=sab/z-aa*bb,pred=4*a.w*b.w*a.m*b.m*varx;
  assert(Math.abs(cov-direct)<=3e-13*Math.max(1e-30,Math.abs(pred)+Math.abs(aa*bb)));
  return {cov,varx,relativeError:pred?Math.abs(cov/pred-1):0};
 }
 const a=page([[4,34],[5,20]],[[4,1]]),b=page([[5,30],[7,20]],[[5,1]]);
 const controls=[0,5,25,125,625].map(k=>({k,...compare(a,b,k)}));
 assert(Math.abs(controls[0].varx-1)<1e-12);
 assert(Math.abs(controls.at(-1).varx*625**2-6)<0.03);
 assert(controls.every(r=>r.cov>0&&r.relativeError<2e-5));
 for(let i=1;i<controls.length;i++)assert(controls[i].cov<controls[i-1].cov);
 assert.equal(compare(page([[4,34],[5,20]],[[4,1],[4,-1]]),b,125).cov,0);
 const compensation=[16,64,256,1024].map(k=>{
  const group=[[k,8*k],[2*k,8*k]],d=page(group,[[k,1],[2*k,-1]]),full=page(group,[[k,1]]);
  const z=compare(d,d,25),y=compare(full,full,25);
  return {k,ratio:z.cov/y.cov,relativeError:z.relativeError};
 });
 assert(compensation[0].ratio/compensation.at(-1).ratio>1000);
 return {triple,quad,controls,compensation};
}
console.log(JSON.stringify(verify(assert),null,2));
