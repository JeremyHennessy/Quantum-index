// Reproduce the two-seam and original-period temporal-column spectral compressions.
// Numeric checks support the exact projection and moment argument; Node >=18.
import assert from "node:assert/strict";
const close=(x,y,t=1e-10)=>assert(Math.abs(x-y)<=t,[x,y,t].join(" "));
const idx=(i,L)=>Array.from({length:L},(_,k)=>i===0?2-2*Math.cos(2*Math.PI*k/L):2*Math.PI*k/L);
function momentsCheck(L){
 const a=idx(0,L), V=L**4;
 let q0=0,qt=0,qtr=0,D=0,N=0,E=0,M2=0,M4=0;
 for(const t of a)for(const x of a)for(const y of a)for(const z of a){
  const s=t+x+y+z;if(s===0)continue;
  const q=(t+x)/s;q0+=q;qt+=(1-t/2)*q;qtr+=(1-y/2)*q;
  const dd=(t-y)**2;D+=dd/s; N+=dd; E+=dd*s;
 }
 let lambda=0;
 for(const x of a)for(const y of a)for(const z of a){const s=x+y+z;lambda+=(4+x)/(4+s);M2+=(s-6)**2;M4+=(s-6)**4;}
 lambda/=L**3;M2/=L**3;M4/=L**3;
 close(q0/V,(1-1/V)/2);close((qt+qtr)/V,-1/V);close((qt-qtr)/V,-D/(4*V));close(N/V,4);close(E/V,32);
 close(q0/V-qt/V,0.5+D/(8*V));
 assert(q0/V-qt/V>9/16);close(M2,6);close(M4,90);assert(lambda>773/1250);
 return {L,two:q0/V-qt/V,column:lambda};
}
function compactReplay(L){
 const coords=[];for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)coords.push([x,y,z]);
 const q=idx(1,L), a=idx(0,L);
 const mode=[[],[]];
 for(const [x,y,z] of coords){
  let a0=0,a1=0;
  for(const [k,l,m] of coords){
   const phase=q[k]*x+q[l]*y+q[m]*z, den=4+a[k]+a[l]+a[m];
   a0+=(Math.cos(phase)-Math.cos(phase-q[k]))/den;
   a1+=(-2*Math.cos(phase))/den;
  }
  mode[0].push(a0/L**3);mode[1].push(a1/L**3);
 }
 const w=x=>(x+L)%L;
 const aedge=(u,i)=>i>1?0:(u[0]%2?-1:1)*mode[i][(u[1]*L+u[2])*L+u[3]];
 const shift=(u,d)=>u.map((v,i)=>i===d?w(v+1):v);
 let ref=[],edit=[],originalNorm=0,targetNorm=0,active=0;
 for(let t=0;t<L;t++)for(const [x,y,z] of coords)for(let u=0;u<4;u++)for(let v=u+1;v<4;v++){
  const w=[t,x,y,z], curl=aedge(shift(w,u),v)-aedge(w,v)-aedge(shift(w,v),u)+aedge(w,u);
  const marked=u===0&&v===1&&x+y+z===0;
  if(marked){close(curl,(t%2?-1:1)*momentsCheck(L).column,1e-10);active++;targetNorm+=curl**2;}
  originalNorm+=curl**2;
  ref.push(curl);edit.push(marked?0:curl);
 }
 assert.equal(active,L);
 close(originalNorm,L*momentsCheck(L).column);
 close(targetNorm,L*(momentsCheck(L).column)**2);
 const v=x=>2*Math.sin(x/2)**2, vals=[];
 for(const t of [0.03,0.07,0.15,0.3,0.6]){
  const S0=ref.reduce((s,x)=>s+v(t*x),0),Sh=edit.reduce((s,x)=>s+v(t*x),0);
  assert(S0/2>Sh);if(t<=0.15)assert(S0/(1250/477)>Sh);if(t===0.6)assert(S0/(1250/477)<Sh);vals.push([t,S0/2-Sh,S0/(1250/477)-Sh]);
 }
 return {active,checkedPlaquettes:ref.length,vals};
}
console.log(JSON.stringify({reference:[8,16,24].map(momentsCheck),compact:compactReplay(8)}));
