import assert from 'node:assert/strict';
let checks=0,twoFails=0;
function eq(a,b){assert.equal(a,b);checks++}
function ok(v){assert.ok(v);checks++}
for(let den=1;den<=31;den++)for(let num=den+1;num<=9*den;num++){
 const l=Math.floor((5*num+den-1)/den)+1;
 const f=[(l+4)*den-5*num, (2*l+4)*den-7*num,(2*l+2)*den-5*num,3*den];
 const d=[(l+3)*den-4*num, (2*l+3)*den-6*num,(2*l+1)*den-4*num,3*den];
 for(const n of [...f,...d])ok(n>0);
 for(let j=1;j<4;j++){
  eq((2+2*j-5)*den, (2*j-3)*den);eq((2+2*j-4)*den,(2*j-2)*den);
 }
 if(num>=2*den){ok(2*den-num<=0);twoFails++}
}
// A dyadic soft tail with mass x^4 at each x: finite total/first moment,
// but contributes x^-1 to the inverse fifth. q can be beyond the deepest tested band.
for(let q=8n;q<=96n;q+=8n){
 for(let n=q;n<q+20n;n++){
  const invx=2n**n;
  eq(invx**5n/(invx**4n),invx);
  ok(invx>=(2n**q));
 }
}
console.log({checks,twoFails});
