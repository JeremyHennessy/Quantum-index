let exact=0,numeric=0;
function ok(x,m){if(!x)throw Error(m);}
for(let q=2n;q<=12n;q++)for(let p=1n;p<q;p++)for(let l=4;l<=16;l++){
 // With r=p/q and v=1, use independent Markov-bridge inverse: (1-r²) tridiagonal^{-1}.
 // To verify inverse at interior coordinates use numerator over common q^(2*l).
 const P=n=>p**BigInt(n)*q**BigInt(2*l-n);
 const n=(i,j)=>P(Math.abs(i-j))-P(i+j)-P(2*l-i-j)+P(2*l-Math.abs(i-j));
 const z=q**BigInt(2*l)-p**BigInt(2*l);
 for(let i=1;i<l;i++)for(let j=1;j<l;j++){
   ok((q*q+p*p)*n(i,j)-p*q*(n(i-1,j)+n(i+1,j))===(i===j?(q*q-p*p)*z:0n),"bridge inverse");exact++;
 }
}
for(const h of [31,63,127,255])for(const f of [1,2,4]){
 const b=Math.ceil(f*h), l=2*b+h+1;
 const r=Math.exp(-2*Math.asinh(Math.sqrt(8*Math.sin(Math.PI/(2*(h+1)))**2)/2));
 const C=(i,j)=>(r**(i+j)+r**(2*l-i-j)-r**(2*l+i-j)-r**(2*l+j-i))/(1-r**(2*l));
 const a=b,v=b+h;
 const dd=C(a+1,v+1)-C(a+1,v)-C(a,v+1)+C(a,v);
 const ac=C(a,v);
 ok(ac<6*r**(2*b),"boundary decay");numeric++;
 ok(Math.abs(dd)<12*(1-r)**2*r**(2*b),"two derivatives retained");numeric++;
}
console.log(JSON.stringify({exact,numeric}));
