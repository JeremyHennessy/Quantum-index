import assert from "node:assert/strict";
let exact=0, numeric=0;
const yes=(b,d)=>{assert.ok(b,d);exact++};
const close=(b,d)=>{assert.ok(b,d);numeric++};
for(let z=4n;z<=160n;z++){
 for(let m=2n;m<=z;m++){
  const d=m*m-1n,v=m*m+1n;
  // Upper error relative to the factor 3L/2, bounded below with L=d/(3z).
  // (3/2)(4+v/(4z)) <= 8*(1+d/(3z)).
  yes(3n*(16n*z+v)*3n <=64n*(3n*z+d), "uniform small-spin constant");
  // U_y <= 3y for y>=z and m<=z; only estimate checked here, not Riccati.
  yes(v<=2n*z*z, "integral lower-envelope guard");
 }
 for(let m=z+1n;m<=z+20n;m++){
  const d=m*m-1n;
  yes(8n*d>=3n*m*z,"large-spin lower bound suffices");
 }
}
function bessel(m,z){
 let lf=0;for(let j=2;j<=m;j++)lf+=Math.log(j);
 let log=0, top=0, weights=[[0,0]];
 for(let k=1;k<=3000;k++){
  log+=2*Math.log(z/2)-Math.log(k)-Math.log(m+k);
  weights.push([k,log]);top=Math.max(top,log);
  if(k>z && log<top-70)break;
 }
 let c=0,d=0;
 for(const [k,v] of weights){let w=Math.exp(v-top);c+=w;d+=k*w}
 return {log:m*Math.log(z/2)-lf+top+Math.log(c),u:m+2*d/c}
}
for(const z of [4,4.25,5,6,9,16,24,32,48,64,96,128,192,256]){
 const a=bessel(1,z);
 for(const m of [...new Set([2,3,4,5,6,7,9,13,17,24,33,Math.floor(z),Math.ceil(z)+1,2*Math.ceil(z),50,100,256,512,890])]){
  if(m<2)continue;
  const b=bessel(m,z), S=b.u-a.u,L=a.log-b.log,d=m*m-1,v=m*m+1;
  close(a.u>=z-1-1e-9 && b.u>=z-1-1e-9,"Riccati numerical lower");
  close(a.u<=Math.hypot(z,1)+1e-9 && b.u<=Math.hypot(z,m)+1e-9,"Riccati numerical upper");
  close(S>=d/(2*z)*(1-v/(4*z*z))-1e-9 && S<=d/(2*z)*(1+4/z)+1e-9,"expanded score envelope");
  close(L>=d/(2*z)*(1-v/(12*z*z))-1e-9 && L<=d/(2*z)*(1+2/z)+1e-9,"integrated envelope");
  close(Math.abs(S-L)<=8/z*(L+L*L)+1e-9,"all-spin score versus log bound");
 }
}
console.log(exact+" exact arithmetic checks; "+numeric+" independent floating Bessel checks");
