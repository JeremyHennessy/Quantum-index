// Reproduce conditional adjoint, cubic center-parity and strict radial chain controls.
const ok=(x,m)=>{if(!x)throw Error(m)};
const close=(a,b,tol=2e-7)=>Math.abs(a-b)<tol;
const I=[[1,0,0],[0,1,0],[0,0,1]];
const transpose=m=>m[0].map((_,i)=>m.map(r=>r[i]));
const mul=(a,b)=>a.map(r=>b[0].map((_,i)=>r.reduce((s,x,k)=>s+x*b[k][i],0)));
const tr=m=>m.reduce((s,r,i)=>s+r[i],0);
const rz=a=>[[Math.cos(a),-Math.sin(a),0],[Math.sin(a),Math.cos(a),0],[0,0,1]];
const ry=(c,s)=>[[c,0,s],[0,1,0],[-s,0,c]];
const L=k=>k===0?0:1/Math.tanh(k)-1/k;
function averaged(k){
 // Independent left/right SO(2) rotations plus exact Simpson quadrature
 // in the uniform Haar cosine. Only the z-z matrix entry should remain.
 const S=I.map(r=>r.map(()=>0));let den=0;
 const A=8,N=512;
 for(let j=0;j<=N;j++){
  const c=-1+2*j/N,w=Math.exp(k*c)*(j===0||j===N?1:j%2?4:2),s=Math.sqrt(Math.max(0,1-c*c));
  den+=w*A*A;
  for(let u=0;u<A;u++)for(let v=0;v<A;v++){
   const R=mul(rz(u*2*Math.PI/A),mul(ry(c,s),rz(v*2*Math.PI/A)));
   for(let i=0;i<3;i++)for(let l=0;l<3;l++)S[i][l]+=w*R[i][l];
  }
 }
 return S.map(r=>r.map(x=>x/den))
}
const ks=[0,0.03,0.4,2,8], mats=ks.map(averaged);
for(let i=0;i<ks.length;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)
 ok(close(mats[i][j][k],j===2&&k===2?L(ks[i]):0),"adjoint double-axis average");
const frames=[I,rz(0.33),ry(0.6,0.8),mul(rz(0.17),ry(0,1))];
let loops=0;
for(let a=1;a<=4;a++)for(let b=1;b<=4;b++){
 const pars=[a,b,2,3];
 const terms=pars.map((j,i)=>mul(frames[i],mul(mats[j],transpose(frames[(i+1)%4]))));
 const actual=tr(terms.reduce(mul,I)),expected=pars.reduce((v,j)=>v*L(ks[j]),1);
 ok(close(actual,expected),"oriented loop adjoint trace");loops++;
}
let parity=0, far=0;
for(const l of [6,8,10]){
 const add=(x,i)=>x.map((a,k)=>k===i?(a+1)%l:a),edge=(x,i)=>x.join(",")+":"+i;
 const bit=(x,i)=>x.slice(0,i).reduce((a,c)=>a+c,0)%2;
 const faces=[];
 for(let x=0;x<l;x++)for(let y=0;y<l;y++)for(let z=0;z<l;z++)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
  const v=[x,y,z],a=add(v,i),b=add(v,j);
  ok((bit(v,i)+bit(a,j)+bit(b,i)+bit(v,j))%2===1,"simultaneous plaquette flip");
  faces.push([edge(v,i),edge(a,j),edge(b,i),edge(v,j)]);parity++;
 }
 const near=new Set([0]);
 for(let step=1;step<=3;step++){
  const compact=new Set([...near].flatMap(i=>faces[i]));
  for(let i=0;i<faces.length;i++)if(faces[i].some(e=>compact.has(e)))near.add(i);
 }
 far+=faces.length-near.size;ok(faces.length>near.size,"actual separated faces");
}
// Independent separated radial comparison with finite-grid downstream messages.
const grid=Array.from({length:16},(_,i)=>0.25+i*0.26);
const J=(a,b)=>Math.exp(-((a-b)**2)/4)*(-Math.expm1(-a*b))/(a*b);
const K=grid.map(a=>grid.map(b=>J(a,b)));
let minors=0,chains=0;
for(let i=0;i<15;i++)for(let j=0;j<15;j++){
 ok(K[i][j]*K[i+1][j+1]>K[i+1][j]*K[i][j+1],"strict TP2");minors++;
}
const w=grid.map(r=>r*r*J(r,0.9)**4), g=grid.map(r=>L(r*1.4)**2);
let top=w.map(()=>1), bot=g.slice();
for(let d=1;d<=8;d++){
 const push=v=>K.map(row=>row.reduce((s,a,j)=>s+a*v[j]*w[j],0));
 top=push(top);bot=push(bot);
 const out=bot.map((x,i)=>x/top[i]);
 ok(out.every((x,i)=>i===0||x>out[i-1]),"strict separated radial mean");chains++;
}
console.log({adjointEntries:45,loops,parity,far,minors,chains});
