// Verify Haar contractions, tail and covariance transport independently.
const ck=(p,m)=>{if(!p)throw Error(m)};
const E=(a)=>{if(a.some(x=>x%2))return 0;let n=1,d=1,j=0;for(const v of a)for(let i=1;i<=v;i+=2){n*=i;d*=4+2*j++;}return n/d;};
let haar=0,tail=0,cov=0;
for(let a=0;a<=10;a++)for(let b=0;b<=10;b++)for(let c=0;c<=10;c++)for(let d=0;d<=10;d++){
 const k=[a,b,c,d];ck(Math.abs(k.reduce((s,_,i)=>s+E(k.map((z,j)=>z+2*(i===j))),0)-E(k))<1e-12,"sphere contraction");haar++;
}
for(let x=.25;x<=35;x+=.25){
 const K=Math.ceil(2*Math.E*x);
 // Evaluate scaled tail directly to avoid subtraction of nearly equal large numbers.
 let t=Math.exp(-x);for(let j=1;j<=K;j++)t*=x/j;
 let sum=0;for(let j=K+1;j<K+200;j++){t*=x/j;sum+=t;}
 ck(sum<=2**(-K-1),"Poisson bound");tail++;
}
for(let e=1;e<=99;e+=1)for(let u=1;u<=49;u++){
 const a=e/100,b=u/50,p=[a*b,a*(1-b),(1-a)*b,(1-a)*(1-b)],z=p.map((v,i)=>v*(i%3===0?1.1:.9)),Z=z.reduce((s,v)=>s+v,0),q=z.map(v=>v/Z),m=(p,f)=>p.reduce((s,v,i)=>s+v*f(i),0),f=i=>i-2,g=i=>i*i-2;
 const C=p=>m(p,i=>f(i)*g(i))-m(p,f)*m(p,g);
 const sig=p=>Math.sqrt((m(p,i=>f(i)**2)-m(p,f)**2)*(m(p,i=>g(i)**2)-m(p,g)**2));
 const r=Math.max(...q.map((v,i)=>Math.abs(v/p[i]-1)));ck(Math.abs(C(q)-C(p))<=(r+r*r)*sig(p)+1e-12,"centered error");cov++;
}
console.log({haar,tail,cov});
