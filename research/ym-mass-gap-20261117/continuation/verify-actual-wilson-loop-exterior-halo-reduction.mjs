// Exact arithmetic check of anchored whole-layer exchange with unequal ends.
// Finite diagnostic, not a Wilson simulation or a proof of the continuum limit.
let checks=0;
function ck(ok,m){if(!ok)throw Error(m); ++checks;}
const L=5,t=2, bits=n=>Array.from({length:L},(_,i)=>(n>>i)&1);
const w=(i,x,y)=>BigInt(2+((i*5+(x===y?9:0)+2*x+3*y)%13));
const g=(i,x)=>BigInt(1+((3*i+5*x)%7));
const ends=[ [[3n,7n],[11n,13n]], [[2n,5n],[17n,19n]], [[1n,1n],[1n,1n]] ];
const mark=x=>BigInt(2*x-1);
function layer(x,e){return e[0][x[0]]*e[1][x[L-1]]*x.reduce((p,z,i)=>p*g(i,z),1n);}
function mass(x,e){return x.slice(1).reduce((p,z,i)=>p*w(i,x[i],z),layer(x,e));}
for(let a=0;a<ends.length;a++)for(let b=a+1;b<ends.length;b++){
 let diff=0n,conn=0n,disc=0n,za=0n,zb=0n,fa=0n,fb=0n;
 for(let ix=0;ix<32;ix++){
 const x=bits(ix), mx=mass(x,ends[a]), my=mass(x,ends[b]);
 za+=mx;zb+=my;fa+=mx*mark(x[t]);fb+=my*mark(x[t]);
 for(let iy=0;iy<32;iy++){
  const y=bits(iy), h=mark(x[t])-mark(y[t]);
  diff+=h*mx*mass(y,ends[b]);
  for(let m=0;m<16;m++){
    function wt(x,y){
     let z=layer(x,ends[a])*layer(y,ends[b]);
     for(let i=0;i<L-1;i++){
      const p=w(i,x[i],x[i+1])*w(i,y[i],y[i+1]);
      const q=w(i,x[i],y[i+1])*w(i,y[i],x[i+1]);
      const low=p<q?p:q;
      z*=((m>>i)&1)? p-low:low;
     }return z;
    }
    const z=wt(x,y);
    let l=t,r=t;
    while(l>0 && ((m>>(l-1))&1))--l;
    while(r<L-1 && ((m>>r)&1))++r;
    if(l===0||r===L-1){conn+=h*z;continue;}
    disc+=h*z;
    const u=x.slice(),v=y.slice();
    for(let i=l;i<=r;i++){u[i]=y[i];v[i]=x[i];}
    ck(z===wt(u,v),'anchor-free whole-component exchange preserves exact weight');
    ck(mark(u[t])-mark(v[t])===-h,'signed central mark flips');
  }
 }
 }
 ck(diff===fa*zb-za*fb,'unequal-normalization signed difference');
 ck(diff===conn && disc===0n,'only paths touching either boundary remain');
}
// Locality alone cannot bound ambient covariance: markers are +/-1
// with conditional means +/-1/2 on a shared fair latent variable.
let ef=0,eg=0,efg=0;
for(const e of [-1,1])for(const f of [-1,1])for(const g of [-1,1]){
 const w=(2+e*f)*(2+e*g); // denominator 32, with prior 1/2
 ef+=w*f;eg+=w*g;efg+=w*f*g;
}
ck(ef===0 && eg===0 && efg===8,'conditional independence leaves ambient covariance 1/4');
console.log(checks+' exact assertions passed');
