import assert from 'node:assert/strict';
const ok=(x,m)=>assert.ok(x,m);let sd=60721;const rand=()=>((sd=Math.imul(sd,1664525)+1013904223|0)>>>0)/4294967296;
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const scale=(a,s)=>a.map(x=>x*s), add=(a,b)=>a.map((x,i)=>x+b[i]), norm=a=>Math.sqrt(dot(a,a)), unit=a=>scale(a,1/norm(a));
const u=()=>unit(Array.from({length:4},()=>rand()*2-1)), conj=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const I=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
function pair(x,y,s){return scale(add(x,scale(y,s)),.5)}
let fourPoint=0,tangent=0,choices=0,heat=0,geometry=0,river=0;
for(let i=0;i<16000;i++){
 let ex=u(),fv=u(),ey=u(),fy=u(),h=u(),j=u(),hy=u(),jy=u();
 if(i%4===0){hy=h;jy=scale(j,-1);}
 if(i%4===1){hy=scale(h,-1);jy=scale(j,-1);}
 if(i%4===2){hy=h;jy=j;}
 if(i%5===0){ey=scale(ex,-1);fy=fv;}
 let hb=norm(pair(h,hy,-1))>=norm(pair(h,hy,1)), jb=norm(pair(j,jy,-1))>=norm(pair(j,jy,1));
 const eh=hb===jb; // in the crossed coefficient the number of B factors on the inside must be odd
 const fx=y=>i&1?conj(y):y, ff=y=>i&2?conj(y):y;
 const H=pair(h,hy,hb?-1:1),J=pair(j,jy,jb?-1:1);ok(norm(H)*norm(J)>=.5-1e-13&&((+hb+ +jb+ +eh)%2===1),'legal binary row');choices++;
 const bil=(x,y)=>mul(mul(mul(x,H),y),J)[0];
 let max=0,aa,bb,ss=0;
 for(const a of I)for(const b of I){let q=bil(fx(mul(a,ex)),ff(mul(b,fv)));ss+=q*q;if(Math.abs(q)>max){max=Math.abs(q);aa=a;bb=b;}}
 ok(ss>=2*(norm(H)*norm(J))**2-2e-12&&max>=Math.sqrt(2)/6-2e-12,'tangent intersection');tangent++;
 const beta=1+Math.pow(10,7*rand()),e=1/Math.sqrt(beta);
 let v=[];
 for(const a of [1,-1])for(const b of [1,-1]){
  const x=mul(add([Math.cos(e),0,0,0],scale(aa,a*Math.sin(e))),ex);
  const y=mul(add([Math.cos(e),0,0,0],scale(bb,b*Math.sin(e))),fv);
  v.push(2*beta*bil(fx(pair(x,ey,eh?-1:1)),ff(pair(y,fy,-1))));
 }
 ok(Math.max(...v.map(Math.abs))>=1/32-1e-9,'fixed finite rotation witness');
 const centered=(v[0]-v[1]-v[2]+v[3])/(2*beta*Math.sin(e)**2);
 ok(Math.abs(Math.abs(centered)-max)<3e-8,'exact four-point mixed difference');fourPoint++;
}
// Numerical cross-check of the exact spherical integration-by-parts identity, using u=angle.
for(const k of [0,.001,.1,1,3,5,6,10,20,31,100,1000,10000,100000]){
 let a=0,b=0,c=0;const N=40000;
 for(let j=0;j<N;j++){const t=Math.PI*(j+.5)/N,s=Math.sin(t),x=Math.cos(t),w=s*s*Math.exp(-k*(1-x));a+=w*k*k*s*s;b+=w*3*k*x;c+=w;}
 ok(Math.abs(a-b)/c<2e-6*Math.max(1,k),'spherical score balance');heat++;
}
// Actual plaquette link identities across one seam on periodic boxes, with no overlap of transverse witness variables.
for(const l of [[3,3,4,3],[4,3,3,5],[5,4,5,3],[6,5,5,5]]){
 const sites=[];for(let x=0;x<l[0];x++)for(let y=0;y<l[1];y++)for(let z=0;z<l[2];z++)for(let t=0;t<l[3];t++)sites.push([x,y,z,t]);
 const step=(x,b)=>x.map((a,i)=>i===b?(a+1)%l[b]:a), link=(x,d)=>x.join(',')+'|'+d;
 for(let mu=0;mu<3;mu++)for(let nu=0;nu<4;nu++)if(mu!==nu)for(let s=0;s<l[mu];s++){
  const all=sites.filter(x=>x[mu]===s).map(x=>[link(x,nu),link(step(x,mu),nu),link(x,mu),link(step(x,nu),mu)]);
  const w=new Set(all.flatMap(a=>a.slice(0,2)));ok(w.size===2*all.length,'unique witnesses');
  for(const a of all){ok(!w.has(a[2])&&!w.has(a[3])&&new Set(a).size===4,'unshared witness condition');geometry++;}
 }
}
for(const M of [10,30,100,1000])for(const N of [5,10,20,90]){
 const k=.063*M,H=(2*Math.tanh(k)**N)/(1+Math.tanh(k)**(2*N));
 ok(H>=1-2*N*Math.exp(-2*k)-1e-13,'whole-cut saturation');river++;
}
console.log(JSON.stringify({fourPoint,tangent,choices,heat,geometry,river}));
