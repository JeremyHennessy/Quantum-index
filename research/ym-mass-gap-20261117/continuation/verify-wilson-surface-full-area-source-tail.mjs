
let count=0;
function ok(x,msg){if(!x)throw Error(msg);count++}
function geom(beta,B=96){const d=16*beta+256,t=new Float64Array(d+2);for(let k=d;k>=1;k--)t[k]=1/(2*(k+1)/beta+t[k+1]);let ln=0;
 return [t,Array.from({length:B+1},(_,n)=>{if(n)ln+=Math.log(t[n]);return [ln,beta**2*(t[n+1]-t[1]+n/beta),n*(n+2)/2];})];
}
for(const beta of [8,12,24,48,96,192,384,768,1536,3072]){
 const [t,c]=geom(beta);
 for(let n=0;n<c.length;n++){
    const m=n+1.5, M=1.5;
    ok(Math.abs(c[n][1])<=m*m+M*M+1e-6,'uniform derivative');
    const e=beta**2*(t[n+1]-1+m/beta);
    ok(e>=-1e-6&&e<=m*m+1e-6,'direct bound');
    ok(Math.abs(c[n][1]-c[n][2])<=4*(m+1)**3/beta+1e-6,'uniform coefficient error');
 }
 for(const T of [.5,1,2,4,8])for(const g of [0,1,3,8]){
    const F=Math.round(beta*T),tau=F/beta;
    function variance(exact){const w=c.map(([l,b,j],n)=>(n+1)**(2-2*g)*Math.exp(exact?F*l:-tau*j)),Z=w.reduce((s,x)=>s+x,0);
      const v=c.map(x=>x[exact?1:2]),m=v.reduce((s,x,i)=>s+x*w[i],0)/Z;
      return v.reduce((s,x,i)=>s+w[i]*(x-m)**2,0)/Z}
    const u=variance(true), v=variance(false);
    if(beta>=384)ok(Math.abs(u/v-1)<0.024,'full variance limit');
    if(T===8)ok(Math.abs(v/((2**(2-2*g))*2.25*Math.exp(-1.5*tau))-1)<0.001,'large-area leading term');
    if(beta===3072&&g<=1)console.log({g,T,finite:u,predicted:v,beta_error:beta*(u-v)});
 }
 if(beta>192)continue;
 for(let k=1;k<=12;k++){
    const m=k+0.5,J=40000,Y=Math.min(2*beta,150),du=Math.sqrt(Y)/J,A=[0,0,0,0,0];
    for(let i=1;i<J;i++){const w=i*du,y=w*w, fac=2*w*Math.exp((m-1)*(Math.log(y)+Math.log1p(-y/(2*beta)))-y)*(i%2?4:2);let z=fac;
      for(let j=0;j<A.length;j++){A[j]+=z;z*=y;}
    }
    const E=A.map(x=>x/A[0]);
    ok(Math.abs(t[k]-1+E[1]/beta)<2e-8,'independent integral');
    for(let j=1;j<=3;j++){
     const err=2*beta*(m+j-1)*E[j-1]-(2*m+j-1+2*beta)*E[j]+E[j+1];
     ok(Math.abs(err)/(1+2*beta*(m+j-1)*E[j-1])<5e-7,'integrated identity');
    }
 }
}
console.log('PASS '+count+' moment, all-label bound, and complete variance checks');
