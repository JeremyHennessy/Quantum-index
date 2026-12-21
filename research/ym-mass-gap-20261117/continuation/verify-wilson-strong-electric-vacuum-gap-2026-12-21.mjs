import assert from 'node:assert/strict';
let n=0;
const ck=(yes,label)=>{n++;assert.ok(yes,label);};
const shifts=[[0,0,0],[1,0,0],[0,1,0],[0,0,1]];
for(let L=3;L<=12;L++){
 const sites=Array.from({length:L**3},(_,i)=>[i%L,Math.floor(i/L)%L,Math.floor(i/L**2)]);
 const id=a=>(a[0]%L)+L*(a[1]%L)+L*L*(a[2]%L),a=(u,v)=>u.map((x,i)=>x+v[i]);
 const owned=new Uint16Array(sites.length),inc=new Uint16Array(3*sites.length),fc=new Set();
 for(const x of sites){
  const S=new Set(shifts.map(y=>id(a(x,y))));ck(S.size===4,'block aliases');
  for(const j of S)owned[j]++;
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
   const E=[3*id(x)+i,3*id(a(x,shifts[i+1]))+j,3*id(a(x,shifts[j+1]))+i,3*id(x)+j];
   ck(E.every(k=>S.has(Math.floor(k/3))),'plaq outside anchored block');
   const k=E.slice().sort((p,q)=>p-q).join(',');
   ck(!fc.has(k),'duplicate plaquette');fc.add(k);
   for(const e of E)inc[e]++;
  }
 }
 ck(fc.size===3*sites.length,'plaquette number');
 ck(owned.every(x=>x===4),'unperturbed multiplicity');ck(inc.every(x=>x===4),'link incidence');
}
for(let k=1;k<=200;k++){
 const gap=k/37,omegas=[gap,2*gap,3*gap,2,10,55].filter(w=>w>=gap);
 const weights=omegas.map((_,i)=>(i+1)/(1+k*k/13));
 const f5=weights.reduce((a,w,j)=>a+w/omegas[j]**5,0);
 const m1=weights.reduce((a,w,j)=>a+w*omegas[j],0);
 ck(f5<=m1/gap**6+1e-10,'moment conversion');
}

console.log(n+' finite structural checks passed');
