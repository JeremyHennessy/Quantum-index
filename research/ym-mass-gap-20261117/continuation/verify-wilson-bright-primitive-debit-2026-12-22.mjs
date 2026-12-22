let n=0;const ok=x=>{if(!x)throw Error('failed '+n);n++};
for(let g=2n;g<=80n;g++)for(let w=2n;w<=13n;w++)for(let a=0n;a<=20n;a++){
 // g denotes the reciprocal coupling; scaled forward amplitudes on a rational line.
 const s=10n, r=s-w*w*a;
 ok(s<=(r<0n?-r:r)+w*w*a);
 // Three primitive costs an additional factor g/w at each fixed positive forward weight.
 const x=a*g,y=w*a;ok(x*w===y*g);
 // At least half signal implies squared norm lower bound for an arbitrary residual phase.
 if(r*r<=s*s/4n)ok(4n*a*a*w**4n>=s*s);
}
for(let x=0;x<=1024;x++){const u=x/1024;
 ok(Math.abs(Math.exp(-u)-1)<=u+1e-12);
 const w=u?(1-Math.exp(-u))/u:1;
 ok(w>=.5&&w<=1+1e-12);
}
console.log(n+' rational line and detailed-balance checks');
