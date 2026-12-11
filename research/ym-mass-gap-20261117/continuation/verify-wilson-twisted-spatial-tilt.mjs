// Exact Fourier identities are proved separately; these are numerical falsification checks.
"use strict";
const tau=2*Math.PI;
function check(a,msg){if(!a)throw Error(msg)}
function near(a,b,e,msg){check(Math.abs(a-b)<=e,msg+": "+a+" vs "+b)}
function momenta(L,phi){
  return Array.from({length:L},(_,k)=>[0,1].map(i=>{
    const q=(tau*k+i*phi)/L;
    return [Math.cos(q)-1,Math.sin(q),4*Math.sin(q/2)**2]
  }))
}
function walk(L,f){for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let k=0;k<L;k++)for(let l=0;l<L;l++)f([i,j,k,l])}
function leverage(L,phi){
  const w=momenta(L,phi),V=L**4;
  let a=0,b=0;
  walk(L,k=>{
    const s=k.map((i,j)=>w[i][j===0?1:0][2]),S=s.reduce((x,y)=>x+y,0);
    if(S){a+=s[0]/S;b+=(s[0]+s[1])/S}
  });
  return [a/V,b/V]
}
function predictedA(L,phi){
  const V=L**4, w=momenta(L,0);let increment=1;
  for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let k=0;k<L;k++){
    const A=w[i][0][2]+w[j][0][2]+w[k][0][2];if(!A)continue;
    const kap=2*Math.asinh(Math.sqrt(A)/2), e=Math.exp(-L*kap);
    const num=(1-e*e)*2*e*(1-Math.cos(phi));
    const den=(1-e)**2*(1-2*e*Math.cos(phi)+e*e);
    increment+=L*Math.sqrt(A/(A+4))*num/den
  }
  return (V-1)/(4*V)+increment/V
}
function dot(a){return a.reduce((s,x)=>s+x*x,0)}
function field(L,phi){
  const V=L**4,w=momenta(L,phi),ks=[];
  walk(L,k=>{
    const z=k.map((i,j)=>w[i][j===0?1:0]);
    const S=z.reduce((s,x)=>s+x[2],0);check(S>0,"twisted null");
    ks.push([k,[[-z[1][0]/S,z[1][1]/S],[z[0][0]/S,-z[0][1]/S],[0,0],[0,0]]])
  });
  const a=[];
  walk(L,x=>{
    const v=[[0,0],[0,0],[0,0],[0,0]];
    for(const [k,z] of ks){
      const p=tau*k.reduce((s,ki,d)=>s+ki*x[d],0)/L,c=Math.cos(p),s=Math.sin(p);
      for(let j=0;j<2;j++){v[j][0]+=(c*z[j][0]-s*z[j][1])/V;v[j][1]+=(s*z[j][0]+c*z[j][1])/V}
    }
    a.push(v)
  });
  return a
}
function qmul(a,b){
 return [a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]]
}
const qinv=a=>[a[0],-a[1],-a[2],-a[3]];
function rotate(z,t){return [Math.cos(t)*z[0]-Math.sin(t)*z[1],Math.sin(t)*z[0]+Math.cos(t)*z[1]]}
function chart(L,phi,a){
  const index=x=>x.reduce((a,j)=>L*a+j,0);
  const step=(x,j)=>x.map((i,k)=>k===j?(i+1)%L:i);
  const twist=j=>j===0?phi/L:0;
  let curl2=0,local=[];
  walk(L,x=>{
    for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
      const r=rotate(a[index(step(x,i))][j],twist(i)),s=rotate(a[index(step(x,j))][i],twist(j));
      const o=a[index(x)],v=r.map((z,k)=>z-o[j][k]-s[k]+o[i][k]);
      curl2+=dot(v);if(index(x)===0&&i===0&&j===1)local=v
    }
  });
  const action=t=>{
    const u=a.map(v=>v.map((z,j)=>{
      const ang=t*Math.hypot(...z),sc=ang===0?t:t*Math.sin(ang)/ang;
      return qmul([Math.cos(ang),0,sc*z[0],sc*z[1]],[Math.cos(twist(j)/2),Math.sin(twist(j)/2),0,0])
    }));
    let total=0,d=0;
    walk(L,x=>{
      for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
        const p=qmul(qmul(qmul(u[index(x)][i],u[index(step(x,i))][j]),qinv(u[index(step(x,j))][i])),qinv(u[index(x)][j]));
        // D=|p-1|^2/2; lower cancellation than 1-Re(p).
        const D=dot([p[0]-1,...p.slice(1)])/2;
        total+=D;if(index(x)===0&&i===0&&j===1)d=D
      }
    });
    return [2*d-total,total,d]
  };
  return {curl2,local,action}
}
let Fourier=0,quaternion=0,finiteVolume=0,maxScaledExcess=0;
for(let L=3;L<=17;L++){
  const V=L**4;
  near(leverage(L,0)[1],(V-1)/(2*V),8e-13,"untwisted Fourier leverage");
  for(const phi of [.13,.7,Math.PI/2,Math.PI,5]){
    const [a,l]=leverage(L,phi), predicted=predictedA(L,phi);
    near(a,predicted,8e-13,"geometric resolvent vs four-dimensional Fourier");
    near(l,(1+2*a)/3,8e-13,"residual three-axis symmetry");
    const delta=V*(l-.5);check(delta>=.5-1e-7&&delta<20,"volume scale in tested range");
    maxScaledExcess=Math.max(maxScaledExcess,delta);finiteVolume++;
  }
}
const chartCases=[];
for(const L of [3,4,5])for(const phi of [1.1,Math.PI]){
  const a=field(L,phi), o=chart(L,phi,a),l=leverage(L,phi)[1];
  near(o.curl2,l,1e-12,"direct covariant curl norm");
  near(o.local[0],l,1e-12,"target charged curvature");
  near(o.local[1],0,1e-12,"orthogonal target component");
  const q=l*(2*l-1)/2;
  const rows=[];
  for(const s of [1,.5,.25]){
    const t=s*.08/Math.sqrt(L**4);
    const [delta,S,d]=o.action(t), [deltaNeg,Sneg,dneg]=o.action(-t);
    check(delta>0&&d>0,"actual compact Wilson action tilt");
    near(delta,deltaNeg,1e-13,"charged half-turn tilt");
    near(S,Sneg,1e-13,"charged half-turn Wilson action");
    near(d,dneg,1e-13,"charged half-turn plaquette");
    near(delta/t**2,q,.01*q,"quadratic coefficient");
    rows.push(delta);quaternion++;
  }
  Fourier+=3;chartCases.push({L,phi,actualTiltAtLargestStep:rows[0]})
}
// At L=3, phi=pi all symbols squared are integers. Test the exact rational value.
const gcd=(a,b)=>b===0n?a:gcd(b,a%b);
let n=0n, d=1n;
for(const a of [1n,4n,1n])for(const b of [0n,3n,3n])for(const c of [0n,3n,3n])for(const e of [0n,3n,3n]){
  n=n*(a+b+c+e)+d*(a+b);d*=a+b+c+e;
  const g=gcd(n,d);n/=g;d/=g
}
d*=81n;check(455n*n===233n*d,"exact L=3 target leverage");
const results={finiteVolume,Fourier,quaternion,maxScaledExcess,exactL3:"233/455",chartCases};
if(typeof console!=="undefined")console.log(JSON.stringify(results,null,2));
