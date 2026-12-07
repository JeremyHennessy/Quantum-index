// Exact rational tests of the signed midpoint coefficient; independent scalar matrix path.
let checks=0;
function ok(x,m){if(!x)throw Error(m);checks++;}
for(let q=2n;q<=80n;q++)for(let p=1n;p<q;p++){
  const u=q-p;
  // All terms use denominator 2*p*q^3 after clearing.
  ok(u*u*(q*q+p*p)-2n*p*q*u*u===u**4n,"signed factor");
  for(let n=0n;n<8n;n++){
    // Factor v*sqrt((n+1)(n+2))/2 omitted. Use eigenvalues on the two side paths
    // and on the sole intermediate state n+1; keep their exact common denominator.
    const left=p**n*q*q, middle=p**(n+1n)*q, right=p**(n+2n);
    ok(u*u*(left+right)-2n*p*q*(left+right-2n*middle)===p**n*u**4n,"Hermite paths");
    ok(u*u*(left+right)+2n*p*q*(left+right-2n*middle)>p**n*u**4n,"plus-sign negative control");
  }
}
const eps=d=>2*Math.asinh(Math.sqrt(d)/2);
let global=[],local=[];
for(const h of [15,31,63,127,255,511,1023]){
 const m=h+1,d=8*Math.sin(Math.PI/(2*m))**2,e=eps(d),r=Math.exp(-e),v=1/(2*Math.sinh(e));
 // k=(1,1,0), unit transverse polarization (1,-1,0)/sqrt(2).
 const vertex=Math.cos(Math.PI*(h/2)/m)*Math.sqrt(2/m);
 const edge=Math.sin(Math.PI*(m/2)/m)*Math.sqrt(2/m);
 const curl2=d*edge**4/m, temporal2=edge**2*vertex**2/m;
 const ksum=v/Math.sqrt(2)*(1-r)**4/(2*r);
 const kloc=v/Math.sqrt(2)*(curl2*(1+r*r)/2-temporal2*(1-r)**2);
 global.push(h**12*(ksum/h**3)**2); local.push(h**8*kloc**2);
 ok(kloc>0,"local positive");
 ok(8<h*2*e&&h*2*e<10,"same selected frequency band");
}
ok(global[6]/global[5]>0.98&&global[6]/global[5]<1.03,"global scale");
ok(local[6]/local[5]>0.98&&local[6]/local[5]<1.03,"local scale");
console.log(JSON.stringify({checks,global_last:global.at(-1),local_last:local.at(-1)}));
