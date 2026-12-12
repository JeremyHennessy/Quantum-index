// No external data or dependencies: exact incidence, compact quaternion and original thermal weights.
const ck=(v,s)=>{if(!v)throw Error(s)};
const eq=(a,b,t,s)=>ck(Math.abs(a-b)<=t*(1+Math.max(Math.abs(a),Math.abs(b))),s+" "+a+" != "+b);
const qm=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const ic=a=>[a[0],-a[1],-a[2],-a[3]],I=[1,0,0,0];
const norm=a=>Math.hypot(...a), dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
let rng=478681;
const R=()=>((rng=(Math.imul(rng,1103515245)+12345)>>>0)/4294967296);
const qr=()=>{const a=Array.from({length:4},()=>2*R()-1),d=norm(a);return a.map(x=>x/d)};
function w(q,inv){return q.reduce((a,b,i)=>qm(a,inv[i]?ic(b):b),I)[0]}
function rotate(q,i,theta){const a=[Math.cos(theta),0,0,0];a[i+1]=Math.sin(theta);return qm(a,q);}
function grads(q,iv,e){
 let a=[];
 for(let i=0;i<3;i++){const x=q.slice();x[e]=rotate(q[e],i,Math.PI/2);a.push(-w(x,iv));}
 return a;
}
let quat=0,tangent=0,witness=0;
for(let j=0;j<144;j++){
 const q=Array.from({length:4},qr),iv=[false,false,true,true].map((x,i)=>j>>i&1?!x:x),val=w(q,iv);
 const g=q.map((_,i)=>grads(q,iv,i));
 for(let e=0;e<4;e++){
   eq(dot(g[e],g[e]),1-val*val,2e-14,"same norm for actual oriented quaternion link");
   let lap=0;
   for(let i=0;i<3;i++){
     const x=q.slice(),y=q.slice(),d=.002;
     x[e]=rotate(q[e],i,d);y[e]=rotate(q[e],i,-d);
     const hi=1-w(x,iv),lo=1-w(y,iv);
     eq((hi-lo)/(2*Math.sin(d)),g[e][i],5e-13,"actual oriented first derivative");quat++;
     lap+=(hi+lo-2*(1-val))/(2*(1-Math.cos(d)));
   }
   eq(lap,3*val,1e-9,"exact elementary Haar Laplacian contact");quat+=2;
 }
 eq(dot(g[0],g[0])-dot(g[2],g[2]),0,2e-14,"opposite-pair current annihilates plaquette trace");
 eq(dot(g[1],g[1])-dot(g[3],g[3]),0,2e-14,"other opposite-pair trace tangency");tangent+=2;
}
for(let i=1;i<=20;i++){
 const t=i*.12,p=[[Math.cos(t),Math.sin(t),0,0],I,I,I],q=[I,p[0],I,I];
 eq(dot(grads(p,[0,0,1,1],0),grads(q,[0,1,1,0],1)),Math.sin(t)**2,1e-14,"perpendicular face shared derivative independent of orientation");witness++;
}
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]], sub=(a,b)=>[a[0]-b[0],a[1]-b[1]], scl=(a,b)=>[a[0]*b,a[1]*b];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],pow2=a=>a[0]*a[0]+a[1]*a[1];
const exp=t=>[Math.cos(t),Math.sin(t)], unit=[1,0], orientations=[[0,1],[0,2],[1,2]];
const lengths=[3,4,5],pts=[];for(let i=0;i<lengths[0];i++)for(let j=0;j<lengths[1];j++)for(let k=0;k<lengths[2];k++)pts.push([i,j,k]);
const N=pts.length,mp=pts.map(x=>x.map((l,i)=>2*Math.PI*l/lengths[i])), Q=mp.map(k=>Math.sqrt(k.map(x=>pow2(sub(unit,exp(x)))).reduce((a,b)=>a+b)));
const coeff=mp.map(k=>orientations.flatMap(([j,l])=>[[j,l],[l,j]].map(([a,b])=>scl(mul(add(unit,exp(k[a])),sub(unit,exp(k[b]))),-.25))));
let fourier=0;
for(let i=0;i<N;i++){
 const p=mp[i], z=p.map(exp), x=pts[(i*17)%N], f=exp(dot(p,x));
 for(const [ci,[j,l]] of orientations.entries()){
   const corner=mul(f,scl(mul(add(unit,z[j]),add(unit,z[l])),.25));
   for(const [s,[a,b]] of [[0,[j,l]],[1,[l,j]]]){
    const lower=mul(f,scl(add(unit,z[a]),.5)), upper=mul(lower,z[b]), g=coeff[i][2*ci+s];
    eq(pow2(sub(sub(corner,lower),mul(g,f))),0,1e-27,"lower edge sign");
    eq(pow2(sub(sub(corner,upper),mul(scl(g,-1),f))),0,1e-27,"upper edge sign");fourier+=2;
   }
 }
 ck(coeff[i].map(pow2).reduce((a,b)=>a+b)<=Q[i]**2/2+1e-13,"opposite-pair frame constant");fourier++;
}
const E=[0,.00031,.00031,.011,2.4,4.1],d=E.length,t=1.17,P=(k,w)=>[true,w>0,w>0&&w<.001,Q[k]/(t*Math.abs(w))<.66,k===0];
const base=Array.from({length:6},()=>pts.map(()=>Array.from({length:d},()=>Array.from({length:d},()=>2*R()-1))));
for(const g of base)for(const a of g)for(let m=0;m<d;m++)for(let n=0;n<=m;n++){
 if(E[n]===E[m])a[n][m]=a[m][n]=0;else a[m][n]=-a[n][m];
}
const ph=mp.map(k=>pts.map(x=>scl(exp(dot(k,x)),1/Math.sqrt(N))));
const currents=ph.map(p=>base.map(g=>Array.from({length:d},(_,m)=>Array.from({length:d},(_,n)=>g.reduce((v,a,i)=>add(v,scl(p[i],a[m][n])),[0,0])))));
let spectral=0;
for(const B of [.04,.35,1.29,8,71])for(const gamma of [0,.5,1]){
 let hp=0,cap=0,fs=[0,0,0,0,0],eps=[0,0,0,0,0],ss=[0,0,0,0,0],vs=[0,0,0,0,0],mix=[0,0,0,0,0],r=[0,0,0,0,0];
 const z=E.reduce((s,e)=>s+Math.exp(-B*e),0);
 for(let m=0;m<d;m++)for(let n=0;n<d;n++){
   const w=E[m]-E[n],x=Math.exp(-B*(gamma*E[m]+(1-gamma)*E[n]))/(N*z);
   for(const g of base)for(const a of g)cap+=x*a[m][n]**2;
   for(let k=0;k<N;k++){
     const js=currents[k].map(x=>x[m][n]);hp+=x*js.map(pow2).reduce((a,b)=>a+b);
     if(w===0)continue;
     const h=scl(js.reduce((a,j,i)=>add(a,mul(coeff[k][i],j)),[0,0]),t/w),
        v=[.3*Math.sin(k+2*m+3*n),.1*Math.cos(k+m+n)],s=sub(h,scl(v,2)),elec=sub(h,v);
     for(const [b,on] of P(k,w).entries())if(on){
       r[b]=Math.max(r[b],Q[k]/(t*Math.abs(w)));
       fs[b]+=x*pow2(h);ss[b]+=x*pow2(s);vs[b]+=x*pow2(v);mix[b]+=x*dot(elec,v);
       const lim=Q[k] ? x*pow2(h)*(t*w/Q[k])**2 :0;
       eps[b]+=lim;
       if(k===0){eq(pow2(h),0,1e-23,"rest off-diagonal energy zero");eq(pow2(s),4*pow2(v),1e-13,"rest signed weight four times magnetic");}
     }
   }
 }
 eq(hp,cap,9e-13,"Parseval before any selective energy window");
 const C=cap*t**4/2;
 for(let j=0;j<5;j++){
  ck(eps[j]<=C+1e-11,"weighted positive transfer current bound");
  ck(fs[j]<=C*r[j]**2+1e-11,"actual window bound");
  ck(Math.abs(Math.sqrt(ss[j])-2*Math.sqrt(vs[j]))<=Math.sqrt(fs[j])+1e-10,"signed positive norm comparison");
  ck(mix[j]<=-vs[j]+Math.sqrt(fs[j]*vs[j])+1e-10,"mixed sign comparison");spectral+=4;
 }
 spectral++;
}
let osc=0;const oscLim=[];
for(const B of [.3,1.2,7])for(const y of [.6,.16,.037,.009,.002]){
 const m=y/B,z=Math.exp(-y),one=-Math.expm1(-y),lim=1/(2*B**2);
 for(const balanced of [false,true]){
  let direct=0,zn=balanced?z:1;
  for(let n=0;n<Math.ceil(45/y);n++){direct+=one*zn*m*m*(n+1)*(n+2)/4; zn*=z;}
  const exact=m*m*(balanced?z:1)/(2*one*one);
  eq(direct,exact,1e-11,"soft oscillator independent occupation sum");
  if(y===.002){eq(exact,lim,0.002,"soft line persists at finite original period");oscLim.push([B,balanced,exact]);}
  osc++;
 }
}
console.log({quaternion:quat,traceTangency:tangent,touchingWitness:witness,fourier,spectral,oscillator:osc,oscLim});
