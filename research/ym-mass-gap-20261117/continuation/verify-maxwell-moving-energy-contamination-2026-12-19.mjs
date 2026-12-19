// node verify-maxwell-moving-energy-contamination-2026-12-19.mjs
const f=(a,b=1n)=>[a,b], add=([a,b],[c,d])=>f(a*d+c*b,b*d), mul=([a,b],[c,d])=>f(a*c,b*d), div=(a,[b,c])=>mul(a,f(c,b)),pow=([a,b],i)=>f(a**BigInt(i),b**BigInt(i));
const sub=(a,[n,d])=>add(a,f(-n,d)),eq=([a,b],[c,d])=>a*d===b*c,le=([a,b],[c,d])=>a*d<=b*c;
const ok=(r,c)=>{if(!r)throw Error(c)};
const dot=(a,b)=>a.reduce((s,c,i)=>s+c*b[i],0n);
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
let tensors=0,shells=0;
for(let i=-18n;i<=18n;i++)for(let j=1n;j<=18n;j++){
 const D=i*i+j*j,c=j*j-i*i,s=2n*i*j,p=[0n,0n,D],q=[s,0n,c],e=[0n,D,0n];
 const basis=k=>[e,cross(k,e).map(n=>n/D)],A=basis(p),B=basis(q);
 let U=[],S=[];
 for(const a of A)for(const b of B){
  const x=dot(a,b),y=dot(cross(p,a),cross(q,b))/(D*D);U.push(x+y);S.push(x-y);
 }
 ok(dot(U,S)===0n,"full polarization cross");tensors++;
 ok(dot(U,U)===2n*D*D*(D+c)**2n,"energy square");tensors++;
 ok(dot(S,S)===2n*D*D*(D-c)**2n,"scalar square");tensors++;
}
function boole(lo,hi,fn){
 const w=[7n,32n,12n,32n,7n],span=sub(hi,lo),h=mul(span,f(1n,4n));
 return mul(mul(span,f(1n,90n)),w.reduce((s,b,k)=>add(s,mul(f(b),fn(add(lo,mul(h,f(BigInt(k))))))),f(0n)));
}
for(let e=1n;e<=20n;e++)for(let k=1n;k<96n;k++){
 const eta=f(e), P=f(k*e,48n), hi=f(2n*e), lo=le(P,eta)?eta:P, delta=sub(hi,lo);
 const fs=boole(lo,hi,s=>pow(sub(pow(s,2),pow(P,2)),2));
 const ud=boole(mul(f(-1n),P),P,d=>pow(sub(pow(P,2),pow(d,2)),2));
 const fu=div(mul(delta,ud),mul(f(2n),P));
 ok(eq(fu,mul(f(8n,15n),mul(pow(P,4),delta))),"energy quartic after phase-space integral");shells++;
 if(le(eta,P)){
  const closed=add(add(mul(f(4n,3n),mul(pow(P,2),pow(delta,3))),mul(P,pow(delta,4))),mul(f(1n,5n),pow(delta,5)));
  ok(eq(fs,closed),"signed edge suppression");shells++;
  const pred=pow(div(P,delta),2),ratio=div(fu,fs);
  ok(le(mul(f(4n,19n),pred),ratio)&&le(ratio,mul(f(2n,5n),pred)),"two-sided relative edge rate");shells++;
 }else if(le(mul(f(2n),P),eta)){
  const ratio=div(fu,fs),pred=pow(div(P,eta),4);
  ok(le(mul(f(8n,93n),pred),ratio)&&le(ratio,mul(f(128n,837n),pred)),"two-sided subcone rate");shells++;
 }
}
console.log({tensors,shells});
